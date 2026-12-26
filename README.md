# Muhammad Ali Abid — AI Portfolio

A responsive, evidence-led portfolio documenting my BS Artificial Intelligence learning and project work at Bahauddin Zakariya University (BZU), Multan.

## Live portfolio

- **Website:** https://ali-abid-ai.github.io/ali-ai-portfolio/
- **CV page:** https://ali-abid-ai.github.io/ali-ai-portfolio/cv.html
- **Downloadable CV:** https://ali-abid-ai.github.io/ali-ai-portfolio/cv.pdf

## Featured work

### ALI HUB — Personal Digital Workspace
A developing workspace for study resources, documents, assignments, quizzes, tasks, reminders and an AI assistant.

- **Read-only reviewer demo (no login; synthetic data):** https://ali-abid-ai.github.io/ali-ai-portfolio/ali-hub-demo/
- **Authenticated live product:** https://ali-hub-six.vercel.app/
- **Source:** https://github.com/ali-abid-ai/ali-hub

### Cognivara AI — Interactive Learning Studio
A standalone twelve-module AI learning experience with interactive graph search, applied labs, a browser-based Python workspace, an instructional XOR neural-network trainer, and advanced reasoning studios. CampusCompass is an extractive demo over a dated snapshot of public BZU webpages; it is not an official service or live university feed.

- **Live studio:** https://ali-abid-ai.github.io/ali-ai-portfolio/cognivara/
- **Source and labs:** https://github.com/ali-abid-ai/ali-ai-portfolio/tree/main/cognivara

### Machine-learning experiments
- **Handwritten Digits Classifier:** compares Logistic Regression, Random Forest and RBF SVC on 1,797 8×8 digit samples with 64 features and 10 classes. Stratified five-fold CV selects the model; held-out accuracy is 98.1% and macro F1 is 0.9805 on 360 samples. Includes a 10×10 confusion matrix, per-class report and automated tests. See [source and report](ml-projects/digits-classifier/).
- **Wine Dataset Classifier:** compares Logistic Regression, Random Forest and SVC with stratified five-fold cross-validation, followed by one held-out test evaluation. Includes macro F1, a confusion matrix and automated tests. See [source and report](ml-projects/wine-classifier/).
- **Iris Classifier:** a reproducible scikit-learn pipeline with stratified hold-out evaluation, a confusion matrix and per-class metrics. See [source and report](ml-projects/iris-classifier/).

These are educational experiments on small, curated datasets—not production models or evidence of broad professional ML experience.

### Software and coursework
- **Bus Reservation System** and **Inventory Management System:** public C++17 portfolio implementations of academic project concepts. They are separate from the original coursework submissions.
- **C++ Programming:** topic-wise practice and coursework — https://github.com/ali-abid-ai/cpp-programming
- **Interactive demos:** local browser prototypes for the bus and inventory workflows. They use sample data and do not connect to a production backend.

### Cognivara AI — Interactive Learning Studio
A browser-based AI learning experience with twelve course modules, quick knowledge checks, BFS/A* search, rule inference, classification thresholds, cosine similarity, a minimax/alpha-beta game tree, a configurable sigmoid neuron, TF-IDF document comparison, a constraint-graph solver using MRV and forward checking, and advanced 2D/3D studios for MDP value iteration, simulated annealing and Bayesian reasoning. Learning progress and notes are stored locally in the visitor's browser; the CampusCompass section is an illustrative concept demo, not a live university service. The applied workbench runs locally in the browser and does not call a hosted AI model.

- **Live website:** https://ali-abid-ai.github.io/ali-ai-portfolio/cognivara/
- **Source:** [cognivara/index.html](cognivara/index.html) · [applied-labs.js](cognivara/applied-labs.js)

## What the site includes

- A reviewer-first layout that puts selected projects, AI Lab, skills, background, CV and contact information up front.
- Project filters and search, plus case-study dialogs explaining contribution, scope and limitations.
- Browser-captured screenshots of the bus and inventory prototypes, and a four-screen ALI HUB gallery plus a no-login read-only reviewer demo built with synthetic sample data.
- Interactive AI learning material: BFS/DFS graph exploration, a fundamentals quiz, a feature-space explorer and an illustrative model-evaluation workbench.
- An ALI HUB architecture explorer and a curated, static list of public GitHub repository links; it does not claim to fetch live repository updates.
- Light/dark themes, four accent palettes, responsive navigation, keyboard support, visible focus states and reduced-motion handling.
- A Portfolio Guide with curated fallback answers and optional Gemini-backed responses through a server-side Vercel endpoint. The public GitHub Pages site remains usable when that endpoint is unavailable.
- A print-friendly CV, direct PDF download, contact card, custom 404 page, SEO metadata, structured profile data, sitemap, robots.txt and llms.txt.

Supporting experimental widgets are intentionally kept out of the primary visitor journey. Academic work without a public source repository is labelled accordingly; project demos and sample data are not presented as production services.

## Quality and verification

GitHub Actions provides automated regression checks:

- JavaScript and serverless API syntax checks, plus AI Guide API smoke tests.
- Python tests for both scikit-learn projects.
- Source checks for portfolio identity, metadata, project provenance, repository links, theme and interaction hooks, ML/CV consistency, evidence assets, unique HTML IDs, in-page anchors, image alt text, button types and safe external links.
- Playwright browser checks for project filtering/search, dialogs, themes, navigation, AI Lab interactions, demo workflows, CV navigation/printing, browser errors and mobile horizontal overflow at common viewport widths.
- axe-core WCAG 2.1 A/AA scans for both portfolio themes, the CV, and the bus and inventory demos.
- CV PDF checks for one A4 page, readable text and file size below 1 MB.
- Brotli compression verification and a mobile Lighthouse quality gate (Performance 90+, Accessibility 100, Best Practices 100 and SEO 100, with Core Web Vitals budgets).

Automated checks are regression protection, not a substitute for manual review on a physical device. Lighthouse measurements can vary by CI environment. The browser demos use sample data; ALI HUB's authenticated cloud-sync behaviour must be assessed separately from this static portfolio.

## Optional live AI Guide deployment

The GitHub Pages version works without an AI key and uses curated local answers. To enable Gemini-backed responses:

1. Import this repository into Vercel, using the repository root as the project root.
2. Add `GEMINI_API_KEY` as a server-side Production environment variable in **Project → Settings → Environment Variables**. Never put the key in browser code or public repository files.
3. Optionally set `GEMINI_MODEL` to a supported model.
4. Confirm the deployment domain is included in the origin allowlist in `api/guide.js`, then redeploy.

The endpoint applies origin checks, input and request-size limits, a short conversation-history limit, timeout handling and a lightweight per-instance rate limit. That in-memory rate limit is best-effort on serverless infrastructure; a managed shared store is needed before relying on it for high-traffic use. If the endpoint or key is unavailable, the Guide falls back to curated answers.

## Run locally

Open `index.html` directly, or use the VS Code Live Server extension.

## Contact

- **GitHub:** https://github.com/ali-abid-ai
- **LinkedIn:** https://www.linkedin.com/in/muhammad-ali-abid-6b6bba379/
- **Contact card:** `contact.vcf`
- **Professional email:** available on request


### Cognivara AI learning lab

Cognivara includes a twelve-module AI curriculum, a browser-based Python practice studio powered by a separately loaded Pyodide WebAssembly worker, a progress dashboard saved locally in the browser, and interactive BFS, DFS, uniform-cost and A* search demonstrations over a weighted grid. The Python runtime is loaded on demand; the page does not send learner code to a Cognivara server.


### Cognivara AI: neural learning and source-grounded campus demo

The curriculum now presents explicit learning outcomes for all twelve modules. A deterministic 2–4–1 sigmoid multilayer perceptron can be trained on a four-point XOR teaching dataset; its decision surface, binary cross-entropy loss, training accuracy and epoch count are visualised. This is an instructional training set only, not a benchmark or held-out evaluation. CampusCompass uses a small dated index of official public BZU webpages and extractive keyword retrieval with source links and abstention; it is not an official BZU service, live university feed, private student portal or connected generative model. The Python console runs Pyodide in a browser worker and is loaded on demand.

CampusCompass's demonstration index currently covers seven official BZU public pages (homepage/contact, Spring 2027 admissions notice, academic calendar, student hub, centralized timetable announcement, semester rules and admission schedules/fees navigation), with source links and an explicit 17 December 2026 snapshot label. The demo abstains when a question is not supported by retrieved text; it does not connect to private student systems or a live generative model.
