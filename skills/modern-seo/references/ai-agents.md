# Websites that AI agents can use

This is our own summary, not Google Search documentation. It is about agents that open a site and act for a person: compare, book, fill in a form, buy. That is a different goal from being found. Google says that Search ignores `llms.txt` and that choosing its native UCP checkout doesn't influence the ranking of product listings. We found no page of Google's that gives any standard below an effect on ranking. Some of the usability advice matters for Search too, such as a layout that stays still, see [Core Web Vitals](../google-docs/search/docs/appearance/core-web-vitals.md).

Sources last checked: 2026-12-25. The standards here change within weeks, so open the source before you recommend building on one. A sentence marked "our advice" is our judgement.

Sections, to search for by name: [Make the site usable first](#make-the-site-usable-first), [Let real agents through the firewall](#let-real-agents-through-the-firewall), [Check it](#check-it), [Standards and when they fit](#standards-and-when-they-fit), [WebMCP](#webmcp), [Shops](#shops), [Safety](#safety).

## Make the site usable first

Agents read a page as a screenshot, as HTML and as the accessibility tree, which lists each control with its role, name and state. The same work helps people who use a screen reader. web.dev: "Everything we suggest to make a site 'agent-ready' also makes sites better for humans."

From web.dev:

- Use real `<button>`, `<a href>`, `<form>`, `<input>` and `<select>` elements. When another element must act as a control, give it a `role` and a `tabindex`.
- Connect every field to its label with `<label for>`.
- Keep the layout still while the page loads, and keep the main button in the same place on similar pages.
- Avoid invisible layers over controls. An agent can treat what lies below as unreachable.
- Show clickable things as clickable, with `cursor: pointer` and a visible size.

From the accessibility standards:

- A custom button must also react to Enter and Space.
- Make controls at least 24 by 24 CSS pixels, or leave enough space around them (WCAG 2.2, level AA, with exceptions).
- Set the right `autocomplete` on fields about the person, such as name, email and phone (WCAG 2.1, level AA).
- Give messages such as "saved" or "wrong date" a status role, so that software notices them without a change of focus.

Our advice:

- Set the right `type` on each field.
- Give icon buttons a name that assistive technology can read.
- State price, availability, conditions and errors as text on the page, not only in an image or a hover effect.
- Keep names and `name` attributes of fields the same between releases, and give each step of a long process its own address, so that a reload doesn't lose it.
- Offer another way wherever dragging is the only way.

Sources: [Build agent-friendly websites, web.dev](https://web.dev/articles/ai-agent-site-ux), [button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/), [target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [input purpose](https://www.w3.org/WAI/WCAG21/Understanding/identify-input-purpose.html), [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Let real agents through the firewall

An agent that a firewall or CAPTCHA stops can't use even a perfect page. These browsers act for a user. They are not the crawlers in [outside-google-search.md](outside-google-search.md#which-crawler-to-allow), and rules for those don't change them.

| Agent | How to recognise it |
| --- | --- |
| Google-Agent | `Google-Agent` in the user agent, and an IP address from Google's list. Some requests are also signed. Steps, and what to check when visits still fail: [local page](../google-docs/crawling/docs/crawlers-fetchers/allow-google-agent.md) |
| ChatGPT's cloud browser | A Web Bot Auth signature with `Signature-Agent: "https://chatgpt.com"`, quotation marks included. Akamai, HUMAN and Vercel list it as ChatGPT Agent, Cloudflare as "dots, OpenAI". Not every request is sure to be signed; a site can ask OpenAI to sign its requests consistently |
| Claude-Agent | `Claude-Agent` in the user agent, and an IP address listed under that name at `https://claude.com/.well-known/sail` |

- Check the signature or the address, never the user agent alone, because anyone can copy it.
- For verified Google-Agent requests, Google advises skipping bot challenges, CAPTCHAs in forms included, and checking that the calls behind search, cart and booking work too.
- Keep logins and other access rules as they are.

Sources: [OpenAI](https://developers.openai.com/commerce/agent-access), [Anthropic](https://support.claude.com/en/articles/18234133)

## Check it

If the skill `seo-live-checks` is installed, its scripts help with steps 2 to 4. For step 4 they follow the steps that you give them; they are not an agent.

1. Do the main task with the keyboard only.
2. Read the accessibility tree in the browser's developer tools, and look for controls without a name or with the wrong role.
3. Run Lighthouse. Its accessibility audits matter most here (our advice).
4. Let a browser agent try the task, and note where it stops. Use a test environment for anything that orders, books, sends or deletes.

**Lighthouse's agentic browsing category** is experimental. It shows how many checks pass, not a score from 0 to 100. In version 13.9.1 it has seven checks: the accessibility tree, layout shift, three about WebMCP, `llms.txt` and an ARD manifest.

- A missing `llms.txt` counts as not applicable and is no fault. The check fails when the server answers with a server error, a 429 or an HTML page, and when the file is very short, has no `#` heading or has no link.
- A form without WebMCP markup is no fault either.
- It warns when a page registers more than 40 WebMCP tools.

Sources: [Lighthouse agentic browsing](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring), [its audits in version 13.9.1](https://github.com/GoogleChrome/lighthouse/blob/v13.9.1/core/config/default-config.js), [llms.txt audit](https://github.com/GoogleChrome/lighthouse/blob/v13.9.1/core/audits/agentic/llms-txt.js)

## Standards and when they fit

Recommend one only when the site has the matching task, and an agent or shop platform that its customers use supports it today. Say in the advice that it is new and can change.

| Standard | What it does | Fits |
| --- | --- | --- |
| [WebMCP](https://developer.chrome.com/docs/ai/webmcp) | The page offers its actions to a browser agent as named tools. A proposal, not a finished standard, and its API is being replaced, see [below](#webmcp). | A trial on a web app or a complex form. The normal page must keep working without it. |
| [Universal Commerce Protocol](https://ucp.dev/latest/) (UCP) | Lets shoppers buy inside AI products. Google uses it for AI Mode and Gemini. | A shop that Google admits, or whose shop system uses it for other assistants, see [Shops](#shops) |
| [Agentic Commerce Protocol](https://www.agenticcommerce.dev/) (ACP) | Lets agents start and finish a checkout. | A shop whose assistant or payment provider asks for it. For ChatGPT ask OpenAI first, see [Shops](#shops) |
| [Agentic Resource Discovery](https://github.com/ards-project/ard-spec/blob/main/spec/ard.md) (ARD) | A file that lists a site's MCP servers, agents and skills for software to find. New publishers should use `/.well-known/ai-catalog.json`; `/.well-known/ard.json` stays valid. | A site that already offers such services. Otherwise skip it. |
| [llms.txt](https://llmstxt.org/) | A Markdown file that lists the pages worth reading. | Software documentation: the proposal says that coding agents use it there. For other sites a benefit is unproven. It has no effect in Google Search. |
| [Web Bot Auth](../google-docs/crawling/docs/crawlers-fetchers/web-bot-auth.md) | Bots sign their requests, so that a site can recognise them. Google signs only some requests and calls it experimental. | A site that wants to let known agents through its bot protection. Keep checking IP addresses too. |

## WebMCP

State on 2026-12-25. Check it again before you write code:

- **It is a draft of a W3C community group,** "not a W3C Standard nor is it on the W3C Standards Track". Chrome runs an origin trial from version 149 to 166. Chrome's status page names 162 as the version it plans to ship in.
- **The API is being replaced.** Chrome's guide teaches `document.modelContext`. The draft moved registration to `window.toolManager` on 14 December 2026, and changed the listing of tools, the hints and the permission policy on 23 December. Code written from today's guide will need a rewrite.
- **HTML forms with `toolname` attributes** left the draft in October 2026. Chrome's trial and ChatGPT still read them.
- **Who calls the tools:** ChatGPT's desktop app and Opera's built-in AI do. Gemini in Chrome did not in the stable version when a Chrome engineer last answered that, on 19 November 2026. Mozilla's position on the proposal is positive, WebKit (Safari) opposes it.

If the owner wants a trial (our advice, except where a source is named):

1. Start with one or two actions that change nothing, such as search or availability.
2. Keep the registration in one place in the code, because it will change.
3. Name a tool after what it does, and say when to use it. Chrome recommends at most 30 characters for a name, 500 for a tool's description, 150 for a parameter's and 1,500 for one output.
4. Let a tool prepare a purchase, booking or deletion, and let the person confirm it on the normal page.

Sources: [draft](https://webmachinelearning.github.io/webmcp/), [its changes](https://github.com/webmachinelearning/webmcp/commits/main/), [Chrome status](https://chromestatus.com/feature/5117755740913664), [Chrome's guide](https://developer.chrome.com/docs/ai/webmcp/imperative-api), [tool security](https://developer.chrome.com/docs/ai/webmcp/secure-tools), [ChatGPT](https://learn.chatgpt.com/docs/webmcp), [Opera](https://blogs.opera.com/news/2026/12/opera-is-the-first-browser-company-to-let-its-built-in-ai-work-with-websites-ai-tools-through-webmcp/), [Gemini in Chrome](https://github.com/webmachinelearning/webmcp/issues/388), [Mozilla](https://github.com/mozilla/standards-positions/issues/1412), [WebKit](https://github.com/WebKit/standards-positions/issues/670)

## Shops

**First: a checkout that works for browser agents.** It serves every assistant that uses the normal website, and it is where a cart from Google arrives. Then ask the shop system or payment provider what it already offers (our advice). Few shops should build a protocol by themselves.

**Google, through UCP**

- Buying on Google covers products that are eligible in the United States, Canada and Australia, for participating merchants. Google's help page describes it as available for select merchants, with a form to express interest. Sign-up in Merchant Center is rolling out in the US, with Australia and Canada to follow in 2027. Only products with the attribute `native_commerce` show the "Buy" button.
- Shopify is extending it to all eligible merchants in these three countries. Connections for BigCommerce, Salesforce and Stripe are rolling out, and PayPal and WooCommerce are named as next.
- **Cart transfer** is the smaller way in: one endpoint receives the cart that a shopper filled on Google, and answers with a link to that cart in the shop. It doesn't need the checkout on Google.
- Build for the version that Google's guide names, `2026-04-08`. The newest version of the protocol, `2026-08-25`, is ahead of it.
- Choosing the native checkout "doesn't influence how we rank your offers in product listings".
- Checkout requests carry a `UCP-Agent` header. Google says not to trust headers alone, but to verify a signature or certificate, and not to block by country.
- Hotels and food orders: the protocol has drafts, Google has waiting lists.

**ChatGPT**

- OpenAI's guide for businesses describes product feeds, ChatGPT's browser on the existing website, a payment method called ChatGPT Wallet, and plugins. It doesn't mention ACP.
- The ACP website still says that ChatGPT uses ACP and that merchants can apply. OpenAI's own guide doesn't confirm this, so ask OpenAI before building on ACP for ChatGPT.

**Shop systems and payment providers**

- Shopify's agentic storefronts reach ChatGPT, Google, Microsoft Copilot and Meta, and are switched on for eligible stores.
- Stripe offers a checkout for purchases by agents that it runs itself, in the US, Canada and some European countries.
- AP2 is a way to prove that a person approved a payment. It works inside UCP. The FIDO Alliance is developing its own specifications from it.

Sources: [UCP on Google, conditions](https://support.google.com/merchants/answer/16837055), [questions and answers](https://developers.google.com/merchant/ucp/faq), [cart transfer](https://developers.google.com/merchant/ucp/guides/overview/cart-overview), [shop systems, December 2026](https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/), [UCP news](https://ucp.dev/documentation/announcements/), [hotels](https://developers.google.com/hotels/ucp), [food](https://developers.google.com/actions-center/verticals/ordering/ucp), [OpenAI](https://developers.openai.com/commerce/guides/overview), [ACP](https://www.agenticcommerce.dev/), [Shopify](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts), [Stripe](https://docs.stripe.com/agentic-commerce/sellers/use-cases/retail), [FIDO](https://fidoalliance.org/fido-alliance-agentic-ai/)

## Safety

- Ask the person to confirm before a purchase, a deletion or a message, on the site itself.
- Give an agent no right that its user doesn't have. Check each action on the server. A hint such as `consequentialHint` or `readOnlyHint` in Chrome's WebMCP (the draft now has `effectHint`) only informs the agent. OpenAI: a tool's claim that it only reads data "isn't proof of what it does".
- Treat text from customers, such as reviews and names, as untrusted when a tool hands it to an agent. WebMCP has a hint for this too.

The first two points are our advice, from common security practice. Sources: [WebMCP tool security](https://developer.chrome.com/docs/ai/webmcp/secure-tools), [ChatGPT](https://learn.chatgpt.com/docs/webmcp)
