# Briskfold

A responsive one-page website with selected work, services, process, about, FAQ, and contact sections.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

## Contact form

The form uses [Web3Forms](https://docs.web3forms.com/getting-started/api-reference). Its public access key is set in `.env.production` for deployment builds. For local development, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY` there. Next.js embeds this public variable in the browser bundle at build time. The key must belong to `briskfold@gmail.com` for submissions to reach that inbox.

Without a key, the form says email sending is unavailable and offers WhatsApp and email. Form submissions have not been verified against a live Web3Forms key.

## Verify

```sh
npm run build
npm run test:viewport
```

The viewport tests use Playwright and require a local Chromium installation (`npx playwright install chromium` if needed).

