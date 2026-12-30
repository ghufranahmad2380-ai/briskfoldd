# Briskfold

A responsive one-page website with selected work, services, process, about, FAQ, and contact sections.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

## Contact form

The form uses [Web3Forms](https://docs.web3forms.com/getting-started/api-reference). Create an access key for `briskfold@gmail.com`, copy `.env.example` to `.env.local`, and set `NEXT_PUBLIC_WEB3FORMS_KEY` there. Rebuild after setting the key because Next.js embeds public environment variables at build time.

Without a key, the form says email sending is unavailable and offers WhatsApp and email. Form submissions have not been verified against a live Web3Forms key.

## Verify

```sh
npm run build
npm run test:viewport
```

The viewport tests use Playwright and require a local Chromium installation (`npx playwright install chromium` if needed).

