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
- **Bus Reservation System:** academic C++ coursework; source repository is not currently public.
- **Inventory Management System:** academic C++ coursework; source repository is not currently public.
- **BZU AI Assistant:** generative-AI prototype — https://ai.studio/apps/6c00df0c-7b63-4ffb-b761-a39b90d84d95

Academic work without a public source repository is labelled clearly rather than presented as independently verifiable open-source work.

## Portfolio features

- Responsive desktop, tablet, and mobile layout with dark/light theme.
- Reviewer-first page flow: profile and selected projects appear before optional interactive learning tools; secondary destinations are grouped in an accessible Explore menu.
- Project case studies explicitly state personal contribution, project scope, and limitations so coursework and prototypes are not overstated.
- Project categories, live search, and project case-study dialogs.
- Interactive AI Lab with a step-by-step BFS/DFS graph explorer, a local AI fundamentals quiz, and a native WebGL-rendered 3D feature-space scatter plot for classification, clustering, and optimization, with a CSS fallback when WebGL is unavailable.
- AI Project Blueprint Builder with local project scoping, suggested tools, milestones, evaluation checks, copy and text export; it uses transparent planning templates, not a live AI model.
- Decision Studio with a break-even calculator, confidence-threshold simulation, and gradient-descent visualizer.
- Learning Hub with local flashcards, a five-day study-plan generator, and a career-pathway navigator.
- Portfolio Guide with curated fallback answers, optional secure Gemini-backed responses through a Vercel serverless endpoint, searchable browser-local conversation history, copy and text export. The API key remains server-side.
- Ctrl/Cmd + K keyboard command palette.
- Accessible navigation, visible focus states, and reduced-motion support.
- CV page with print/save-PDF action and keyboard skip link.
- Native device sharing with a copy-link fallback.
- Search can be cleared with Escape.
- SEO metadata, structured profile data, sitemap, robots.txt, and llms.txt.
- Custom 404 page with clear recovery links.
- Static HTML, CSS, and JavaScript front end; the optional live AI endpoint runs as a Vercel serverless function and requires a server-side GEMINI_API_KEY. GitHub Pages continues to use the curated fallback when the endpoint is unavailable.

## Quality and verification

- Automated browser smoke tests cover project filters, search, empty state, Escape handling, project modal, theme switching, command palette, custom 404 page, CV navigation, mobile horizontal overflow, browser runtime errors, and axe-core WCAG 2.1 A/AA scans of both portfolio themes and the CV.
- Automated static checks cover duplicate HTML IDs, unsafe external links, button types, image alt text, selector references, keyboard focus, reduced motion, SEO metadata, structured data, sitemap, robots.txt, and contact-card files.
- Mobile Lighthouse audits record Performance, Accessibility, Best Practices, and SEO scores plus Core Web Vitals; the JSON report is uploaded as a GitHub Actions artifact.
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
