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
name: Deploy markethub-store to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: "."
          exclude: |
            .git/**
            .github/**
            scripts/**

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
