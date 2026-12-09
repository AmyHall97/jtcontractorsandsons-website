# Project memory

## Product intent & audience

- Roofing company site; `/price-guide` page publishes indicative price ranges (roof repairs, flat roof replacement, new roofs by property type) to prospective UK customers.
- Prices use GBP formatting with en-dash ranges (e.g. £250–£500, thousands separated by commas).
- Site comprises at least four pages: landing page, price guide, a redirect page, and a "page not found" page.

## Brand personality & voice

- Not yet strongly evidenced; appears to be a straightforward trades/services site.

## Visual design & UX direction

- Price guide uses card-based layout; prices are rendered from placeholder values in the page (data lives in/with the price guide component, not a separate constants file).
- Style/content updates should stay minimal and localized — user prefers surgical edits (change only prices; leave layout, styling, and other pages untouched).

## Decisions, constraints & rationale

- Current approved price ranges (as of this update): repairs £250–£500; flat roof replacement £1,500–£4,500; new roof (terraced/semi-detached) £6,500–£8,500; new roof (detached/larger) £8,500–£11,500.
- Google Tag Manager container GTM-M3H9MVX8 is installed via a two-part snippet (async script + dataLayer/gtag init) placed immediately after `<head>` on every page, one tag per page. Snippet lacks the config `gtag('config', ...)` call as supplied by the user; added verbatim.
- Build verified successful after price-only edit and after GTM installation.

## Open questions & assumptions

- Assumed price figures are the single source of truth shown on the page; whether other pages (e.g. homepage) reference these prices was not checked.
- Whether prices should later move to a shared data file for easier maintenance is unresolved.
- Whether the user later wants the GTM snippet consolidated (e.g. via a shared layout component or `<head>` include) or a missing `gtag('config')` line added is unknown.