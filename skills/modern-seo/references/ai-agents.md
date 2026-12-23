# Websites that AI agents can use

This is our own summary, not Google Search documentation. It is about agents that open a site and act for a person: compare, book, fill in a form, buy. The standards below are no ranking factor in Google Search. Some of the usability advice matters there too, such as a layout that stays still, see [page experience](../google-docs/search/docs/appearance/page-experience.md). Sources last checked: 2026-12-23. The standards here change often, so open the source before you recommend building on one.

- [Make the site usable first](#make-the-site-usable-first)
- [Check it](#check-it)
- [Standards and when they fit](#standards-and-when-they-fit)
- [Safety](#safety)

## Make the site usable first

Agents read a page as a screenshot, as HTML and as the accessibility tree, which lists each control with its role, name and state. The same work helps people who use a screen reader.

- Use real `<button>`, `<a href>`, `<form>`, `<input>` and `<select>` elements. When another element must act as a control, give it a `role` and make it reachable by keyboard.
- Connect every field to its label with `<label for>`, and set the right `type` and `autocomplete`.
- Give icon buttons a name that assistive technology can read.
- Keep the layout still while the page loads, and keep the main button in the same place on similar pages.
- Avoid invisible layers over controls. An agent can treat what lies below as unreachable.
- Show clickable things as clickable, with `cursor: pointer` and a visible size.
- State price, availability, conditions and errors as text on the page, not only in an image or a hover effect.

Source: [Build agent-friendly websites, web.dev](https://web.dev/articles/ai-agent-site-ux)

## Check it

1. Do the main task with the keyboard only.
2. Read the accessibility tree in the browser's developer tools, and look for controls without a name or with the wrong role.
3. Run Lighthouse. Its accessibility audits matter most here. Its agentic browsing category is experimental and shows passed checks, not a score. One of its checks looks for `llms.txt`, which Google Search ignores.
4. Let a browser agent try the task, and note where it stops.

Source: [Lighthouse agentic browsing](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring)

## Standards and when they fit

Recommend one only when the site has the matching task, and an agent or shop platform that its customers use supports it today. Say in the advice that it is new and can change.

| Standard | What it does | Fits |
| --- | --- | --- |
| [WebMCP](https://developer.chrome.com/docs/ai/webmcp) | The page offers its actions to a browser agent as named tools, through JavaScript or marked-up forms. A proposed web standard that Chrome tests. | A web app or a complex form. The normal page must keep working without it. |
| [Universal Commerce Protocol](https://ucp.dev/latest/) | Lets shoppers buy inside AI products. Google uses it for AI Mode and Gemini, see [its guide](https://developers.google.com/merchant/ucp). | A shop with Merchant Center |
| [Agentic Commerce Protocol](https://www.agenticcommerce.dev/) | Lets agents start and finish a checkout. | A shop whose customers buy through an AI assistant that supports it |
| [llms.txt](https://llmstxt.org/) | A Markdown file that lists the pages worth reading. | Software documentation that coding agents read. It has no effect in Google Search. |
| [Web Bot Auth](../google-docs/crawling/docs/crawlers-fetchers/web-bot-auth.md) | Bots sign their requests, so that a site can recognise them. | A site that wants to let known agents through its bot protection |

## Safety

- Ask the person to confirm before a purchase, a deletion or a message, on the site itself.
- Give an agent no right that its user doesn't have. Check each action on the server.
- Treat text from customers, such as reviews and names, as untrusted when a tool hands it to an agent.
