# Runs inside browser-harness (which provides cdp, js, new_tab, ...). Started by ../agent-walk.mjs.
# Acts like a browser agent: finds things by role and name, tries the keyboard, fills fields,
# and stops before anything is submitted. Prints one line of JSON after the marker.
import json, os, re, time

CONFIG = json.loads(os.environ["SEO_AGENT_WALK"])
FIELDS = {"Date", "DateTime", "InputTime", "ColorWell", "textbox", "searchbox", "combobox", "listbox", "checkbox", "radio", "switch", "slider", "spinbutton"}
CONTROLS = FIELDS | {"button", "link", "menuitem", "tab"}
# Words on a control that commits to something, in a few languages. The walk never presses these.
COMMITS = re.compile(r"""\b(buy|pay|purchase|order|check[ -]?out|book|reserve|submit|send|confirm|delete|remove|erase|cancel|(?:un)?subscribe|unfollow
  |sign[ -]?up|register|join|sign[ -]?(?:out|off)|log[ -]?(?:out|off)|donate|transfer|withdraw|apply|accept|agree|allow|save|update|publish|post|share|invite|deactivate|disable|terminate|close (?:my |your )?account
  |payment|refund|approve|revoke|unpublish|ban|place (?:my |your )?order|add to (?:my |your )?(?:cart|basket|bag)|(?:empty|clear) (?:my |your |the )?(?:cart|basket|bag)|reset (?:my |your |the )?(?:password|account)
  |kaufen|bestellen|zahlen|bezahlen|buchen|reservieren|absenden|senden|l(?:ö|oe)schen|k(?:ü|ue)ndigen|abmelden|abbestellen|anmelden|speichern|best(?:ä|ae)tigen|zustimmen|zahlung|zur kasse|in den (?:warenkorb|einkaufswagen)
  |acheter|commander|payer|r(?:é|e)server|envoyer|supprimer|r(?:é|e)silier|annuler|valider|confirmer|accepter|enregistrer|paiement|commande|ajouter au panier|s['’]abonner|s['’]inscrire
  |comprar|pagar|reservar|enviar|eliminar|borrar|cancelar|confirmar|aceptar|guardar|suscribirse|finalizar|apagar|aceitar|salvar|pago|pagamento|realizar pedido|(?:añadir|agregar) al carrito|adicionar ao carrinho
  |acquista|ordina|paga|prenota|invia|elimina|annulla|conferma|accetta|salva|ordine|aggiungi al carrello
  |kopen|betalen|boeken|verzenden|verwijderen|opzeggen|bevestigen|opslaan|afrekenen|in (?:de )?winkelwagen
  |sat(?:ı|i)n al\w*|(?:ö|o)de(?:me\w*|yin|yiniz)?|sipari(?:ş|s)\w*|sepete ekle|sepeti (?:onayla|bo(?:ş|s)alt)|g(?:ö|o)nder\w*|sil|iptal|onayl\w*|kaydet|kald(?:ı|i)r|rezervasyon\w*|randevu al|(?:kay(?:ı|i)t|(?:ü|u)ye|abone) ol)\b""".replace("\n  ", ""), re.I)
MAX_CONTROLS, MAX_TABS = 80, 100

# Goes into every document before the page's own scripts, so that a page can't keep an unguarded
# copy of these functions. It lets everything through until the first step.
GUARD = """(() => { if (window.__seoWalk) return; const w = { active: false, stopped: [] };
  Object.defineProperty(window, '__seoWalk', { value: w });
  const note = (s) => { if (w.stopped.length < 20) w.stopped.push(String(s).slice(0, 160)); };
  const reads = (m) => /^(GET|HEAD|OPTIONS)$/i.test(m || 'GET');
  addEventListener('submit', (e) => { if (!w.active) return; e.preventDefault(); e.stopImmediatePropagation(); note('form submit'); }, true);
  for (const name of ['submit', 'requestSubmit']) { const real = HTMLFormElement.prototype[name]; HTMLFormElement.prototype[name] = function () { if (!w.active) return real.apply(this, arguments); note('form.' + name + '()'); }; }
  const f = window.fetch; window.fetch = function (i, o) { const m = (o && o.method) || (i && i.method); if (!w.active || reads(m)) return f.apply(this, arguments); note(m + ' ' + ((i && i.url) || i)); return Promise.reject(new TypeError('stopped by site check')); };
  const open = XMLHttpRequest.prototype.open, send = XMLHttpRequest.prototype.send; const seen = new WeakMap();
  XMLHttpRequest.prototype.open = function (m, u) { seen.set(this, [m, u]); return open.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function () { const [m, u] = seen.get(this) || []; if (!w.active || reads(m)) return send.apply(this, arguments); note(m + ' ' + u); this.abort(); };
  const beacon = navigator.sendBeacon; Navigator.prototype.sendBeacon = function (u) { if (!w.active) return beacon.apply(this, arguments); note('beacon ' + u); return true; };
  const ws = WebSocket.prototype.send; WebSocket.prototype.send = function () { if (!w.active) return ws.apply(this, arguments); note('websocket ' + this.url); };
})()"""
# Switches the guard on, also in frames of the same site, and in every page that a step opens.
ARM = """(() => { const arm = (w) => { try { w.__seoWalk.active = true; for (let i = 0; i < w.frames.length; i++) arm(w.frames[i]); } catch { /* a frame of another site */ } }; arm(window); })()"""


def snapshot():
    out = []
    for n in cdp("Accessibility.getFullAXTree")["nodes"]:
        role = (n.get("role") or {}).get("value")
        if n.get("ignored") or role not in CONTROLS or not n.get("backendDOMNodeId"):
            continue
        props = {p["name"]: p["value"].get("value") for p in n.get("properties", [])}
        out.append({"role": role, "name": " ".join(((n.get("name") or {}).get("value") or "").split()), "id": n["backendDOMNodeId"], "disabled": bool(props.get("disabled")), "value": (n.get("value") or {}).get("value")})
    return out


def call(node_id, body, *args):
    """Run a function with `this` set to the element."""
    obj = cdp("DOM.resolveNode", backendNodeId=node_id)["object"]["objectId"]
    res = cdp("Runtime.callFunctionOn", objectId=obj, functionDeclaration=body, arguments=[{"value": a} for a in args], returnByValue=True, awaitPromise=True)
    return (res.get("result") or {}).get("value")


GEOMETRY = """function (scroll) { if (scroll) this.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  const lab = this.labels && this.labels[0]; let r = this.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2; const hit = document.elementFromPoint(x, y);
  const root = this.getRootNode(), inShadow = root !== document;
  const builtIn = !!(root.host && /^(INPUT|SELECT|TEXTAREA|VIDEO|AUDIO)$/.test(root.host.tagName));
  const ok = !hit && !scroll ? false : !hit || inShadow || this === hit || this.contains(hit) || hit.contains(this) || (lab && (lab === hit || lab.contains(hit)));
  return { builtIn, w: Math.round(r.width), h: Math.round(r.height), x, y, covered: ok ? null : (hit.outerHTML || '').slice(0, 120), html: this.outerHTML.slice(0, 120),
    submit: !!(this.form && (this.type === 'submit' || this.type === 'image')), inline: getComputedStyle(this).display === 'inline', tag: this.tagName }; }"""


def focused_id():
    """The focused element's id, and whether it is a frame, inside which the focus moves unseen."""
    r = cdp("Runtime.evaluate", expression="(() => { let a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a === document.body ? null : a; })()")
    obj = r.get("result", {}).get("objectId")
    if not obj:
        return None, False
    node = cdp("DOM.describeNode", objectId=obj)["node"]
    return node["backendNodeId"], node["nodeName"] in ("IFRAME", "FRAME")


def keyboard_reach(limit):
    js("document.activeElement && document.activeElement.blur(); getSelection().removeAllRanges(); scrollTo(0, 0)")
    seen, order, stuck, frames = set(), [], None, 0
    last, repeats = None, 0
    for _ in range(limit):
        press_key("Tab")
        now, frame = focused_id()
        if now is None:
            break  # focus left the page: the end was reached
        if now == last and frame:
            frames += 1  # moving inside the frame is not a trap
            continue
        if now == last:
            # A date field keeps focus while Tab moves through day, month, and year. A real trap never lets go.
            repeats += 1
            if repeats >= 10:
                stuck = now
                break
            continue
        repeats = 0
        if now in seen:
            break  # wrapped around
        seen.add(now)
        order.append(now)
        last = now
    return seen, order, stuck, frames


def find(controls, name, roles):
    pool = [c for c in controls if c["role"] in roles]
    want = " ".join(name.split()).lower()
    exact = [c for c in pool if c["name"].lower() == want]
    loose = exact or [c for c in pool if want in c["name"].lower()]
    if len(loose) == 1:
        return loose[0], None
    names = sorted({c["name"] or "(no name)" for c in pool})[:15]
    return None, (f"{len(loose)} controls match" if loose else "no control has that name") + f"; available: {', '.join(names) or 'none'}"


def do_step(kind, name, value):
    controls = snapshot()
    if kind == "fill":
        c, why = find(controls, name, FIELDS)
        if not c:
            return {"ok": False, "why": why}
        if c["role"] in ("checkbox", "radio", "switch"):
            return {"ok": False, "why": "this is a checkbox or radio button; use press"}
        got = call(c["id"], """function (v) { if (this.tagName !== 'SELECT') { this.focus(); if (this.select) this.select(); return null; }
          const o = [...this.options].find((o) => o.text.trim().toLowerCase() === v.toLowerCase() || o.value.toLowerCase() === v.toLowerCase());
          if (!o) return 'no such option; available: ' + [...this.options].slice(0, 12).map((o) => o.text.trim()).join(', ');
          this.value = o.value; this.dispatchEvent(new Event('input', { bubbles: true })); this.dispatchEvent(new Event('change', { bubbles: true })); return 'set'; }""", value)
        if got and got != "set":
            return {"ok": False, "why": got}
        if got is None:
            if call(c["id"], "function () { return this.type }") in ("date", "time", "month", "week", "datetime-local", "color", "range"):
                call(c["id"], "function (v) { const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); d.set.call(this, v); this.dispatchEvent(new Event('input', { bubbles: true })); this.dispatchEvent(new Event('change', { bubbles: true })); }", value)
            else:
                type_text(value)
        time.sleep(0.4)
        now = call(c["id"], "function () { return this.tagName === 'SELECT' ? this.selectedOptions[0]?.text.trim() : (this.value ?? this.textContent) }")
        return {"ok": bool(now), "why": None if now else "the field stayed empty", "result": f'{c["role"]} "{c["name"]}" now holds "{str(now)[:80]}"'}
    c, why = find(controls, name, CONTROLS - {"textbox", "searchbox"})
    if not c:
        return {"ok": False, "why": why}
    g = call(c["id"], GEOMETRY, True)
    if g["submit"] or COMMITS.search(c["name"]):
        return {"ok": True, "stopped": True, "result": f'found {c["role"]} "{c["name"]}" and stopped, because it submits or commits to something'}
    if g["covered"]:
        return {"ok": False, "why": f'another element covers it: {g["covered"]}'}
    click_at_xy(g["x"], g["y"])
    time.sleep(1)
    return {"ok": True, "result": f'pressed {c["role"]} "{c["name"]}"; page is now {page_info().get("url", "")[:120]}'}


# An empty session without cookies, unless the user asked for the logged-in browser.
context = None if CONFIG["loggedIn"] else cdp("Target.createBrowserContext")["browserContextId"]
tab = cdp("Target.createTarget", url="about:blank", background=True, **({"browserContextId": context} if context else {}))["targetId"]
switch_tab(tab)
result = {}
try:
    cdp("Emulation.setFocusEmulationEnabled", enabled=True)
    cdp("Page.enable")
    cdp("Page.addScriptToEvaluateOnNewDocument", source=GUARD)
    goto_url(CONFIG["url"])
    wait_for_load()
    wait_for_network_idle(timeout=8)
    time.sleep(1)
    result["title"] = js("document.title").removeprefix("\U0001F434 ")  # browser-harness marks its tab with a horse
    result["finalUrl"] = js("location.href")
    result["status"] = js("(performance.getEntriesByType('navigation')[0] || {}).responseStatus || 0")
    controls = snapshot()
    checked = controls[:MAX_CONTROLS]
    seen, order, stuck, frames = keyboard_reach(MAX_TABS)
    for c in checked:
        try:
            c.update(call(c["id"], GEOMETRY, True) or {})
        except Exception as e:
            c["gone"] = str(e)[:80]
        c["tab"] = c["id"] in seen
    # Sticky headers often hide while scrolling and come back at the top. Look again before calling anything covered.
    if any(c.get("covered") for c in checked):
        js("scrollTo({ top: 0, behavior: 'instant' })")
        time.sleep(0.8)
        for c in checked:
            if c.get("covered"):
                again = call(c["id"], GEOMETRY, False)
                if again and not again["covered"]:
                    c.update(again)
    ids = {c["id"]: c for c in controls}
    result.update(total=len(controls), measured=len(checked), controls=controls[:1000], tabs=len(order), tabLimit=len(order) + frames >= MAX_TABS, frames=frames, stuck=(ids.get(stuck, {}).get("name") or "an element without a role") if stuck else None)
    result["webmcp"] = js("""(async () => {
      const forms = [...document.querySelectorAll('form[toolname]')].map((f) => ({ name: f.getAttribute('toolname'), description: f.getAttribute('tooldescription') || '', autosubmit: f.hasAttribute('toolautosubmit') }));
      const newer = 'toolManager' in window;
      const mc = document.modelContext; if (!mc || !mc.getTools) return { supported: false, newer, forms, tools: [] };
      const list = await Promise.race([mc.getTools(), new Promise((ok) => setTimeout(() => ok(null), 11000))]).catch(() => null);
      if (!list) return { supported: true, newer, forms, tools: [], failed: true };
      return { supported: true, newer, forms, tools: list.slice(0, 60).map((t) => ({ name: String(t.name), description: String(t.description || ''), annotations: t.annotations ? { readOnlyHint: !!t.annotations.readOnlyHint, consequentialHint: !!t.annotations.consequentialHint } : null })) };
    })()""")
    if CONFIG["steps"]:
        cdp("Page.addScriptToEvaluateOnNewDocument", source=ARM)
        js(ARM)
        if not js("!!(window.__seoWalk && window.__seoWalk.active)"):
            raise RuntimeError("the safety guard could not be switched on, so no step was tried")
    result["steps"] = []
    for s in CONFIG["steps"]:
        try:
            r = do_step(s["kind"], s["name"], s.get("value"))
        except Exception as e:
            r = {"ok": False, "why": f"error: {str(e)[:160]}"}
        result["steps"].append({**s, **r})
        if not r["ok"] or r.get("stopped"):
            break
    result["stopped"] = js("window.__seoWalk ? window.__seoWalk.stopped : []") if CONFIG["steps"] else []
finally:
    close_tab(tab)
    if context:
        cdp("Target.disposeBrowserContext", browserContextId=context)
print("SEO_AGENT_WALK_RESULT " + json.dumps(result))
