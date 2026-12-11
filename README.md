# Muhammad Ali Abid — Portfolio

Responsive portfolio for my BS Artificial Intelligence learning and building journey at Bahauddin Zakariya University, Multan.

## Live site

- Portfolio: https://ali-abid-ai.github.io/ali-ai-portfolio/
- CV: https://ali-abid-ai.github.io/ali-ai-portfolio/cv.html

The CV page includes a print-friendly layout and a save-as-PDF action.

## Featured project

**ALI HUB — Personal Digital Workspace**

- Live product: https://ali-hub-six.vercel.app/
- Source code: https://github.com/ali-abid-ai/ali-hub

## Other projects

- **C++ Programming:** topic-wise learning and coursework repository — https://github.com/ali-abid-ai/cpp-programming
- **Bus Reservation System:** academic project concept with a separate public C++17 learning implementation and interactive browser demo. The public code is a portfolio extension, not the original coursework submission.
- **Inventory Management System:** academic project concept with a separate public C++17 learning implementation and interactive browser demo. The public code is a portfolio extension, not the original coursework submission.
- **Interactive project demos:** browser prototypes for both workflows (`demos.html`), using sample data without a connected backend.
- **BZU AI Assistant:** generative-AI prototype — https://ai.studio/apps/6c00df0c-7b63-4ffb-b761-a39b90d84d95

Academic work without a public source repository is labelled clearly rather than presented as independently verifiable open-source work.

## Portfolio features

- Responsive desktop, tablet, and mobile layout with dark/light theme.
- User-selectable Ocean, Violet, Emerald, and Amber accent palettes, saved locally and compatible with both themes.
- Reviewer-first page flow: profile and selected projects appear before optional interactive learning tools; secondary destinations are grouped in an accessible Explore menu.
- Project case studies explicitly state personal contribution, project scope, and limitations so coursework and prototypes are not overstated.
- Project categories, live search, and project case-study dialogs with contribution, scope, and limitations.
- Hands-on bus reservation and inventory management prototypes with seat selection, sample booking confirmation, product creation, search, and stock adjustments. Each is labelled as a local demo, separate from the original coursework.
- Browser-captured screenshots of both working prototypes are stored in `assets/project-evidence/` and displayed on their project cards.
- An interactive architecture explorer for ALI HUB, the BZU AI Assistant prototype, and the C++ practice workflow; prototype gaps are explicitly labelled.
- A live public GitHub workbench with cached metadata and verified repository-link fallbacks when the GitHub API is unavailable.
- A private student self-check across eight learning areas, with locally saved ratings and next-step suggestions; it is explicitly self-reported, not a hiring score.
- A four-step build approach: understand the problem, plan the model, build a focused solution, and test/explain the result.
- Interactive AI Lab with a step-by-step BFS/DFS graph explorer, a local AI fundamentals quiz, and a native WebGL-rendered 3D feature-space scatter plot for classification, clustering, and optimization, with a CSS fallback when WebGL is unavailable.
- AI Project Blueprint Builder with local project scoping, suggested tools, milestones, evaluation checks, copy and text export; it uses transparent planning templates, not a live AI model.
- Decision Studio with a break-even calculator, confidence-threshold simulation, and gradient-descent visualizer.
- Learning Hub with local flashcards, a five-day study-plan generator, and a career-pathway navigator.
- Portfolio Guide with curated fallback answers, optional secure Gemini-backed responses through a Vercel serverless endpoint, searchable browser-local conversation history, copy and text export. Conversation history is saved locally in this browser; the API key remains server-side.
- Ctrl/Cmd + K keyboard command palette.
- Accessible navigation, visible focus states, and reduced-motion support.
- CV page with print/save-PDF action and keyboard skip link.
- Native device sharing with a copy-link fallback.
- Search can be cleared with Escape.
- SEO metadata, structured profile data, sitemap, robots.txt, and llms.txt.
- Custom 404 page with clear recovery links.
- Static HTML, CSS, and JavaScript front end; the optional live AI endpoint runs as a Vercel serverless function and requires a server-side GEMINI_API_KEY. GitHub Pages continues to use the curated fallback when the endpoint is unavailable.


## Optional live AI Guide deployment

The public GitHub Pages site works without an AI key and uses its curated local answers by default. To enable Gemini-backed answers:

1. Import this repository into Vercel (or connect the existing portfolio Vercel project) with the repository root as the project root.
2. In Vercel, open **Project → Settings → Environment Variables**.
3. Add `GEMINI_API_KEY` as a server-side environment variable for Production. Do not add it to `index.html`, `script.js`, GitHub Pages, or any public file.
4. Optionally add `GEMINI_MODEL` if you intentionally want a different supported Gemini model.
5. Redeploy the Vercel project after saving the environment variables.
6. Confirm the Vercel deployment domain is the one configured in `api/guide.js` under `allowedOrigins`. If the domain differs, update that allowlist before deployment.

The endpoint is protected with origin checks, input limits, a short conversation-history limit, a request-body cap, timeout handling, and a lightweight per-instance rate limit. The in-memory rate limit is best-effort on serverless infrastructure; use a managed shared rate-limit store before treating this endpoint as a high-traffic public service. The API key is never sent to the browser. If the endpoint or key is not configured, the Guide falls back to curated answers.


## Quality and verification

- Automated browser smoke tests cover project filters, search, empty state, Escape handling, project modal, theme switching, command palette, custom 404 page, CV navigation, mobile horizontal overflow, browser runtime errors, and axe-core WCAG 2.1 A/AA scans of both portfolio themes and the CV.
- Automated static checks cover duplicate HTML IDs, unsafe external links, button types, image alt text, selector references, keyboard focus, reduced motion, SEO metadata, a validated 1200×630 PNG social preview for both portfolio and CV pages, structured data, sitemap, robots.txt, and contact-card files.
- Mobile Lighthouse audits gate Performance (90+), Accessibility, Best Practices, and SEO (100 each), plus Core Web Vitals budgets for FCP, LCP, CLS, and Total Blocking Time; the JSON report is uploaded as a GitHub Actions artifact.
- Browser smoke coverage includes Guide interactions, feature-space mode switching and keyboard tilt, BFS/DFS traversal, project case-study content, modal focus handling, quiz scoring, study planner, career navigator, CV print behavior, and mobile overflow.
- Static checks cover markup integrity, accessibility safeguards, local assets, metadata, structured data, and key interactive features. Browser accessibility scans are automated checks, not a substitute for human review.
- Automated accessibility and Lighthouse audits are useful regression checks, not a substitute for manual testing on physical devices. Lighthouse scores can vary with the CI environment.

## Run locally

Open `index.html` directly or use the VS Code Live Server extension.

## Contact

- Email: raoa99075@gmail.com
- GitHub: https://github.com/ali-abid-ai
- LinkedIn: https://www.linkedin.com/in/muhammad-ali-abid-6b6bba379/
- Contact card: `contact.vcf`


## Interactive model evaluation

The Decision Studio includes a local confusion-matrix workbench for accuracy, precision, recall, F1 score, and specificity. Its counts are illustrative; evaluate real models on a separate, representative test set.

GitHub repository details are loaded only when the evidence panel approaches the viewport, keeping external requests off the initial page load.
