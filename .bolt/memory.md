# Project memory

## Product intent & audience

- Roofing company site; `/price-guide` page publishes indicative price ranges (roof repairs, flat roof replacement, new roofs by property type) to prospective UK customers.
- Prices use GBP formatting with en-dash ranges (e.g. £250–£500, thousands separated by commas).

## Brand personality & voice

- Not yet strongly evidenced; appears to be a straightforward trades/services site.

## Visual design & UX direction

- Price guide uses card-based layout; prices are rendered from placeholder values in the page (data lives in/with the price guide component, not a separate constants file).
- Style/content updates should stay minimal and localized — user prefers surgical edits (change only prices; leave layout, styling, and other pages untouched).

## Decisions, constraints & rationale

- Current approved price ranges (as of this update): repairs £250–£500; flat roof replacement £1,500–£4,500; new roof (terraced/semi-detached) £6,500–£8,500; new roof (detached/larger) £8,500–£11,500.
- Build verified successful after price-only edit.

## Open questions & assumptions

- Assumed price figures are the single source of truth shown on the page; whether other pages (e.g. homepage) reference these prices was not checked.
- Whether prices should later move to a shared data file for easier maintenance is unresolved.