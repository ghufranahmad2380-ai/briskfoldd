# Briskfold refinement — implementation report

The refinement is complete and has been committed and pushed to `origin/main`. Cloudflare deployment status has not been verified.

## Phase completion

| Phase | Status | Verification | Remaining limit |
| --- | --- | --- | --- |
| 0. Audit | Complete | Inspected source, tests, assets and live Cloudflare site; captured eight baseline viewports; 16 baseline tests passed. | Live form delivery was not tested. |
| 1. Palette and type | Complete | Shared palette variables, contrast checks, desktop and mobile rendered review. | The protected hero paper remains its original colour. |
| 2. Hero and navigation | Complete | Approved copy, one main landmark, skip link, menu keyboard checks; original hero geometry tests passed. | None identified. |
| 3. Portfolio | Complete | Tasty leads; commissioned and concept labels; all three links returned HTTP 200; screenshots and case studies reviewed at phone and desktop sizes. | Client outcomes were not invented. |
| 4. Software demo | Complete | Filters, counts, status changes, empty state, reset, Escape, focus return and no POST requests tested. | The data is fictional and exists only in memory. |
| 5. Services | Complete | Copy reduced 40.6%; keyboard and phone selection, no-JavaScript content and illustration review passed. | Illustrations are intentionally omitted from the phone accordion to keep it compact. |
| 6. Process, About, FAQ | Complete | Four business steps retained; founder introduction is 70 words; FAQ is seven questions; accordion and no-JavaScript answers tested. | None identified. |
| 7. Contact and footer | Complete | Mocked validation, failure, retry, success, duplicate prevention, Arabic/symbols, WhatsApp and email fallback passed; footer is outside main. | No real enquiry was sent. |
| 8. Motion | Complete | Rapid and reverse scrolling, anchors, content visibility and reduced motion tested; hero artwork has no filter. | Scroll animation timing was checked in Chromium only. |
| 9. Final QA | Complete | Production build, typecheck, 22 Playwright tests, 18 required/breakpoint viewport pairs, screenshots, metadata and contrast checks passed. | Lighthouse, actual 200% browser UI zoom, and Cloudflare post-change runtime were unavailable for verification. |

## Source changes

| File | Purpose |
| --- | --- |
| [app/globals.css](../../app/globals.css) | Shared palette, type and focus treatment; hero copy spacing and skip link. |
| [app/layout.tsx](../../app/layout.tsx) | Current production canonical, title, description and social metadata. |
| [app/page.tsx](../../app/page.tsx) | One main landmark and a separate page footer. |
| [components/Hero.tsx](../../components/Hero.tsx) | Approved headline and supporting copy, refined entrance and in-flow mobile menu; artwork markup preserved. |
| [components/SelectedWork.tsx](../../components/SelectedWork.tsx) | Project order, classifications, case studies, enquiry CTA and lazy-loaded demo entry. |
| [components/SelectedWork.module.css](../../components/SelectedWork.module.css) | Editorial portfolio layout, tighter screenshot overlap and restrained reveal. |
| [components/EnquiryDemo.tsx](../../components/EnquiryDemo.tsx) | New in-memory interactive Enquiry Tracker. |
| [components/EnquiryDemo.module.css](../../components/EnquiryDemo.module.css) | Responsive application-style demo controls and rows. |
| [components/Services.tsx](../../components/Services.tsx) | Concise copy and accessible interactive selection. |
| [components/Services.module.css](../../components/Services.module.css) | Dark editorial service list, mobile accordion and illustration area. |
| [components/ServiceIllustration.tsx](../../components/ServiceIllustration.tsx) | Three original inline SVG illustrations. |
| [components/Process.tsx](../../components/Process.tsx) | Shorter four-step copy with existing terms. |
| [components/Process.module.css](../../components/Process.module.css) | Tighter numbered sequence and subtle line progression. |
| [components/About.tsx](../../components/About.tsx) | Factual founder-led introduction and original decorative illustration. |
| [components/About.module.css](../../components/About.module.css) | Compact editorial two-column and phone layouts. |
| [components/FAQ.tsx](../../components/FAQ.tsx) | Seven consolidated questions with business commitments preserved. |
| [components/FAQ.module.css](../../components/FAQ.module.css) | Reduced spacing and accessible accordion styling. |
| [components/Contact.tsx](../../components/Contact.tsx) | Calm invitation and form hierarchy; submission logic preserved. |
| [components/Contact.module.css](../../components/Contact.module.css) | Ivory contact palette, clear fields, states and footer styling. |
| [components/Footer.tsx](../../components/Footer.tsx) | Separate footer with the existing contact methods and back-to-top link. |
| [components/contactDetails.ts](../../components/contactDetails.ts) | Shared email and WhatsApp details for Contact and Footer. |
| [playwright.config.ts](../../playwright.config.ts) | Prevent tests from reusing a stale server. |
| [tests/viewport.spec.ts](../../tests/viewport.spec.ts) | Approved hero copy assertions; artwork geometry assertions retained. |
| [tests/refinement.spec.ts](../../tests/refinement.spec.ts) | New responsive, keyboard, demo, Services, FAQ and mocked contact tests. |

The generated artifacts are the JPEG files in [`before/`](before/) and [`after/`](after/), the baseline [`metrics.json`](before/metrics.json) and [`content-counts.json`](before/content-counts.json), and final [`metrics.json`](after/metrics.json). All 48 JPEG files were checked for nontrivial size; the smallest is over 40 KB. Browser captures reported no broken images.

## Design changes

- **Colour and type:** deep navy, warm paper, ivory, teal and restrained burnt orange are shared variables. Bodoni Moda and Manrope remain. Desktop section headings are at most 64px, below the 72px hero headline at 1440px.
- **Navigation and hero:** the approved headline and supporting copy lead clearly to Contact and Work. The mobile menu opens below the wordmark and pushes content down. The original hero artwork sources, masks, crop, positioning, dimensions and loading behavior remain intact.
- **Portfolio:** Tasty Broasted is the lead commissioned project. LYLIA Café and Lahori Desi Restaurant are labeled independent concepts. Concise case notes explain visitor purpose, design decisions and functionality. Existing screenshots and links remain.
- **Software:** Enquiry Tracker shows five fictional sample enquiries. Filters, status updates, counts, empty state, reset and close all work without storage or submissions.
- **Services:** three concise offers and original printed-paper SVG illustrations replace long repeated paragraphs. Desktop uses a shared visual area; phone uses a compact accordion; all copy is available without JavaScript.
- **Process, About and FAQ:** the four steps and business terms remain. About introduces Ghufran without unsupported credentials. FAQ is seven concise questions.
- **Contact and footer:** Contact is ivory with navy controls, teal links and readable errors. Web3Forms and WhatsApp behavior is unchanged. The footer stays navy and now has a back-to-top link.
- **Motion and responsiveness:** hero entrance, portfolio reveal and service selection are restrained and respect reduced motion. No horizontal overflow appeared in the required viewport matrix.

## Before and after screenshots

The baseline was captured from the live Cloudflare URL. The final screenshots were captured from the local production build. Fonts, images and animations were allowed to settle before capture. The demo did not exist in the baseline; its before reference is the former portfolio view.

| View | Before | After |
| --- | --- | --- |
| Desktop homepage, 1440×900 | [before](before/full-1440x900.jpg) | [after](after/full-1440x900.jpg) |
| Mobile homepage, 390×844 | [before](before/full-390x844.jpg) | [after](after/full-390x844.jpg) |
| Portfolio desktop | [before](before/desktop-work.jpg) | [after](after/desktop-work.jpg) |
| Portfolio mobile | [before](before/mobile-work.jpg) | [after](after/mobile-work.jpg) |
| Services desktop | [before](before/desktop-services.jpg) | [after](after/desktop-services.jpg) |
| Services mobile | [before](before/mobile-services.jpg) | [after](after/mobile-services.jpg) |
| Software demo desktop | [portfolio without demo](before/desktop-work.jpg) | [interactive demo](after/desktop-demo.jpg) |
| Software demo mobile | [portfolio without demo](before/mobile-work.jpg) | [interactive demo](after/mobile-demo.jpg) |
| Process desktop | [before](before/desktop-process.jpg) | [after](after/desktop-process.jpg) |
| Process mobile | [before](before/mobile-process.jpg) | [after](after/mobile-process.jpg) |
| About desktop | [before](before/desktop-about.jpg) | [after](after/desktop-about.jpg) |
| About mobile | [before](before/mobile-about.jpg) | [after](after/mobile-about.jpg) |
| FAQ desktop | [before](before/desktop-faq.jpg) | [after](after/desktop-faq.jpg) |
| FAQ mobile | [before](before/mobile-faq.jpg) | [after](after/mobile-faq.jpg) |
| Contact desktop | [before](before/desktop-contact.jpg) | [after](after/desktop-contact.jpg) |
| Contact mobile | [before](before/mobile-contact.jpg) | [after](after/mobile-contact.jpg) |
| Mobile navigation | [before](before/mobile-navigation.jpg) | [after](after/mobile-navigation.jpg) |

Additional matching full-page viewport captures: [360×800 before](before/full-360x800.jpg) / [after](after/full-360x800.jpg), [430×932 before](before/full-430x932.jpg) / [after](after/full-430x932.jpg), [768×1024 before](before/full-768x1024.jpg) / [after](after/full-768x1024.jpg), [1024×768 before](before/full-1024x768.jpg) / [after](after/full-1024x768.jpg), [1366×650 before](before/full-1366x650.jpg) / [after](after/full-1366x650.jpg), and [1920×1080 before](before/full-1920x1080.jpg) / [after](after/full-1920x1080.jpg).

## Measured results

| Measure | Before | After | Change |
| --- | ---: | ---: | ---: |
| Page height at 1440×900, demo and FAQ closed | 11,571px | 8,300px | −28.3% |
| Page height at 1366×650, demo and FAQ closed | 11,178px | 7,961px | −28.8% |
| Page height at 390×844, demo and FAQ closed | 13,455px | 10,800px | −19.7% |
| Services words | 286 | 170 | −40.6% |
| FAQ questions | 15 | 7 | −53.3% |
| Playwright tests | 16 passed | 22 passed | +6 meaningful tests |

`npm run build`, `npm run typecheck`, `npm run test:viewport`, and `git diff --check` passed. Final full-page captures at 360, 390, 430, 768, 1024, 1366, 1440 and 1920px reported zero horizontal overflow, broken images, failed requests and console errors. Browser tests also covered 320, 375, 414, 767, 820, 1099, 1100, 1280, 1366×768 and 1536px. A 720px CSS viewport check was used as a proxy for a 1440px browser at 200% zoom; actual browser UI zoom was not available.

Key colour contrast ratios: navy on ivory 15.33:1, teal on ivory 5.12:1, orange on navy 5.73:1, error red on ivory 7.73:1. Manual semantic checks found one H1, one main landmark, an outside-main footer, no unlabeled fields or buttons, and no images missing alt attributes. Automated and manual checks do not establish full WCAG conformance.

Lighthouse was not installed, so no Lighthouse score or comparable LCP, CLS or INP measurement is reported. Real-user field data was not available. The contact form was tested only with intercepted/mock Web3Forms responses; actual email delivery remains unverified.

## Production safety and preview

The hero assets remain byte-for-byte identical. Baseline and final SHA-256 hashes:

- `public/hero-background.png`: `28d70e98cedaa25b2f00d24638afb0cab3210605c7f3650b6f623d3eda308210`
- `public/hero-mobile.png`: `3388cac36a41d5ce38949fbbfdfd6e80d7c0207f9014e12030abd4c867c4633b`

The existing hero image positioning and optimization tests still pass. `package.json`, `package-lock.json`, `next.config.ts`, `.env.production`, the package name `www`, and deployment configuration were not changed. The local Next.js production build passes; Cloudflare's OpenNext runtime and Vercel behavior have not been retested after the push. No environment value is printed here. No live test enquiry was sent.

For a local production preview from the repository root:

```sh
npm install
npm run build
npm run start
```

Open `http://localhost:3000`. The refinement has been pushed to `origin/main`; no post-push deployment check has been completed.
