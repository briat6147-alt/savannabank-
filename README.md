## savannabank-

Static banking UI prototype (HTML/CSS/JS) with simulated KSh transfers, paybill ledger, and CSV export. **Not affiliated with Equity Bank.**

## Disclaimer

- Demo/prototype interface only — no real accounts, funds, payment rails, or backend services.
- Never enter real bank credentials, PINs, passwords, or OTPs.
- All balances and transaction history are stored locally in the browser (`localStorage`).

## Files in This Repository

- `gemini-code-1797759752308.html` — Demo portal layout and transfer/paybill form
- `gemini-code-1797759797353.css` — Styling and responsive/print rules
- `gemini-code-1797759831444.js` — Client-side balance state, validation, CSV export, and print support

## Running Locally

Open `gemini-code-1797759752308.html` directly in a browser, or serve the folder with any static HTTP server:

```bash
npx serve .
