# jt-contractors-website

Two-page roofing guide-price funnel for **J T Contractors & Sons Ltd** (Companies House 17030739).

| Route | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1: opt-in with GHL survey (`#form`) |
| `/price-guide` | `price-guide.html` | Page 2: guide-price cards + GHL calendar (`#calendar`) |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide` |
| any other | `404.html` | Not-found page |

Flat file structure on purpose. **Don't add folders.** GitHub's web upload flattens them.

## Commands
```
npm install
npm run dev       # local dev (rewrites /price-guide and /guide-price)
npm run build     # outputs ./dist
npm run preview   # serves ./dist with the same rewrites
```

## Cloudflare Worker
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Custom domain: `price-guide.<domain>`
- `wrangler.jsonc` serves `./dist` with `auto-trailing-slash` and `404-page`.

## Placeholders to replace (search for `PLACEHOLDER`)
- Guide prices on all 4 cards in `price-guide.html` (`£X,XXX`)
- "X% of our customers" stats on all 4 cards
- `hero.webp` is a stand-in illustration. Replace it with a real roof photo (same filename, ~1600×900, WebP)

## Items to VERIFY with the client before launch
Search for `VERIFY`: trust badges (taken from the client's ad script), tier definitions and which tier is "Most popular".

## Rules (don't break these in later edits)
- No phone, email, address, `tel:` or `mailto:` anywhere.
- Page 1: every clickable element goes to `#form`; no prices; no links to other pages.
- Footer: plain text only, no links, no coverage area.
- Page 2 calendar section is always visible.
- GHL embeds are pasted verbatim. Don't edit them.
