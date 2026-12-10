import fs from "node:fs";

const html = fs.readFileSync("index.html", "utf8");
const js = fs.readFileSync("script.js", "utf8");
const css = fs.readFileSync("style.css", "utf8");
const errors = [];
const cv = fs.readFileSync("cv.html", "utf8");
const guideApi = fs.existsSync("api/guide.js") ? fs.readFileSync("api/guide.js", "utf8") : "";
const cvIds = [...cv.matchAll(/id="([^"]+)"/g)].map(m => m[1]);
const cvDuplicateIds = cvIds.filter((id, i) => cvIds.indexOf(id) !== i);
if (cvDuplicateIds.length) errors.push("CV duplicate IDs: " + [...new Set(cvDuplicateIds)].join(", "));
for (const button of cv.matchAll(/<button\b[^>]*>/gi)) if (!/type=["'](?:button|submit|reset)["']/i.test(button[0])) errors.push("CV button missing explicit type: " + button[0]);
for (const image of cv.matchAll(/<img\b[^>]*>/gi)) if (!/alt=["']/i.test(image[0])) errors.push("CV image missing alt text: " + image[0]);
for (const link of cv.matchAll(/href=["']#([^"']+)["']/g)) if (!cvIds.includes(link[1])) errors.push("CV anchor target missing: #" + link[1]);
for (const link of cv.matchAll(/(?:href|src)=["']([^"']+)["']/gi)) { const value=link[1]; if (/^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(value)) continue; const local=value.split(/[?#]/)[0]; if(local && !fs.existsSync(local)) errors.push("CV local asset missing: "+local); }
if (!cv.includes('id="cv-main"')) errors.push("CV skip-link target missing.");
if (!cv.includes("window.print()")) errors.push("CV print/save-PDF action missing.");
if (!cv.includes('name="description"') || !cv.includes('name="author"') || !cv.includes('rel="canonical"')) errors.push("CV SEO metadata is incomplete.");
const socialPreviewPath = "assets/social-preview.png";
if (!fs.existsSync(socialPreviewPath)) {
  errors.push("PNG social preview is missing.");
} else {
  const socialPreview = fs.readFileSync(socialPreviewPath);
  if (socialPreview.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") errors.push("Social preview must be a valid PNG.");
  else if (socialPreview.readUInt32BE(16) !== 1200 || socialPreview.readUInt32BE(20) !== 630) errors.push("Social preview must be 1200x630.");
}
for (const [pageName, pageHtml] of [["portfolio", html], ["CV", cv]]) {
  if (!pageHtml.includes('property="og:image" content="' + "https://ali-abid-ai.github.io/ali-ai-portfolio/assets/social-preview.png" + '"') ||
      !pageHtml.includes('property="og:image:type" content="image/png"') ||
      !pageHtml.includes('property="og:image:secure_url"') ||
      !pageHtml.includes('name="twitter:image" content="' + "https://ali-abid-ai.github.io/ali-ai-portfolio/assets/social-preview.png" + '"')) {
    errors.push(pageName + " social sharing metadata must use the PNG preview.");
  }
}
if (!html.includes('href="cv.html">CV ↗</a>')) errors.push("Main navigation must expose the CV directly.");
if (!html.includes('aria-haspopup="dialog"')) errors.push("Project detail triggers should announce their dialog behavior.");
if (!js.includes('body.classList.add("command-open")') || !js.includes('body.classList.remove("command-open")')) errors.push("Quick navigation must lock and restore background scrolling.");
if (!css.includes("max-height:calc(100dvh - 40px)")) errors.push("Dialogs must remain scrollable within short viewports.");
if (!cv.includes(".cv-skip:focus{top:12px}")) errors.push("CV skip-link must have visible keyboard-focus positioning outside print styles.");
if (!cv.includes("a:focus-visible,button:focus-visible{outline:3px solid var(--accent)")) errors.push("CV screen keyboard-focus indicator missing.");
if (cv.includes("section{break-inside:avoid}")) errors.push("CV should not force large sections to break awkwardly across pages.");

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
if (duplicates.length) errors.push("Duplicate HTML IDs: " + [...new Set(duplicates)].join(", "));

for (const tag of html.matchAll(/<button\b[^>]*>/gi)) {
  if (!/\btype=["'](?:button|submit|reset)["']/i.test(tag[0])) errors.push("Button without explicit type: " + tag[0]);
}
for (const tag of html.matchAll(/<img\b[^>]*>/gi)) {
  if (!/\balt=["']/i.test(tag[0])) errors.push("Image without alt text: " + tag[0]);
}
for (const tag of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
  if (!/\brel=["'][^"']*noopener/i.test(tag[0])) errors.push("External blank link missing noopener: " + tag[0]);
}
const staticIds = [...js.matchAll(/\$\("#([^"]+)"\)/g)].map(m => m[1]).filter(id => !id.includes(" "));
for (const id of [...new Set(staticIds)]) if (!ids.includes(id)) errors.push("Script selector references missing HTML ID: #" + id);
if (!js.includes('nav=$$("#navLinks a")')) errors.push("Navigation links must be selected as a collection.");
if (!/const filters=\$\$\("\.filter"\),cards=\$\$\("\.project-card"\)/.test(js)) errors.push("Project filter/card selectors must be collections.");
if (/(^|[^$])\$\([^)]*\)\.forEach/.test(js)) errors.push("A single-element selector is incorrectly used as a collection.");
if (!js.includes('rootMargin:"320px 0px"') || js.includes('loadGithubRepos();')) errors.push("GitHub repository loading must be deferred until the evidence panel is near view.");
if (!js.includes('AbortSignal.timeout(12000)')) errors.push("Portfolio Guide must fall back from slow AI responses promptly.");
if (!html.includes('id="main"')) errors.push("Missing main content target for skip link.");
if (!html.includes('id="nativeShare"')) errors.push("Missing native share button.");
if (!html.includes('id="approach"') || !html.includes('UNDERSTAND')) errors.push("Missing practical build-process section.");
if (!html.includes('aria-label="Details + — View ALI HUB case study"')) errors.push("Project detail button accessible names must include their visible label.");
if (!js.includes('accentPresets') || !js.includes('body.style.setProperty("--"+key,palette[key])')) errors.push("Theme-aware accent palette is incomplete.");
if (!js.includes('navigator.share')) errors.push("Native share enhancement is missing.");
if (!js.includes('e.key==="Escape"&&search.value')) errors.push("Project search should clear on Escape.");
if (!html.includes('href="#main"')) errors.push("Missing skip-to-content link.");
if (!html.includes('<details class="nav-more">') || !html.includes('<summary aria-label="Explore additional sections">')) errors.push("Secondary sections must be grouped in an accessible Explore menu.");
if (!(html.indexOf('id="about"') < html.indexOf('id="work"') && html.indexOf('id="work"') < html.indexOf('id="lab"'))) errors.push("Profile and selected work must appear before interactive learning tools.");
if (!js.includes("My contribution") || !js.includes("Scope & limitations")) errors.push("Project case studies must state contribution and honest scope/limitations.");
if (!js.includes("requestAnimationFrame(") || !js.includes("let scrollFrame=0;")) errors.push("Scroll progress and active navigation should be animation-frame scheduled.");
if (!js.includes('setAttribute("aria-current","location")')) errors.push("Navigation active state must expose aria-current.");
if (!js.includes('setAttribute("aria-pressed",String(dark))')) errors.push("Theme toggle must expose its pressed state.");
if (!css.includes(":focus-visible")) errors.push("Missing visible keyboard focus styling.");
if (!css.includes(".focus-primary h3{color:#17233a}") || !css.includes(".focus-primary p{color:#52617a}")) errors.push("Highlighted focus card needs readable text contrast on its light surface.");
if (!css.includes("body.dark .nav-links a{color:#a3ada2!important}") || !css.includes("body.dark .focus-primary p{color:#a3ada2}")) errors.push("Dark theme needs explicit readable navigation and focus-card text colors.");
for (const rule of [".hero h1{",".portrait-wrap{",".project-card.featured{",".toolkit-card{",".timeline-item{"]) if (!css.includes(rule)) errors.push("Missing visual refinement rule: "+rule);
if (!css.includes(".project-card:focus-within")) errors.push("Project cards need a visible focus-within state.");
if (!css.includes("prefers-reduced-motion:reduce")) errors.push("Missing reduced-motion CSS handling.");

for (const meta of ['name="description"','rel="canonical"','property="og:title"','property="og:description"','property="og:image"','name="twitter:card"']) {
  if (!html.includes(meta)) errors.push("Missing SEO/social metadata: " + meta);
}
const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!jsonLd) errors.push("Missing JSON-LD structured data.");
else { try { JSON.parse(jsonLd[1]); } catch { errors.push("JSON-LD structured data is invalid JSON."); } }

const notFound = fs.readFileSync("404.html", "utf8");
if (!notFound.includes("<title>Page not found") || !notFound.includes("Back to portfolio") || !notFound.includes('href="cv.html"')) errors.push("Custom 404 page must include a title, home, and CV navigation.");
if (!notFound.includes('name="robots" content="noindex,follow"')) errors.push("404 page should be excluded from indexing.");
for (const required of ["robots.txt","sitemap.xml","llms.txt","contact.vcf","404.html"]) if (!fs.existsSync(required)) errors.push("Missing discoverability file: " + required);
if (fs.existsSync("robots.txt") && !fs.readFileSync("robots.txt","utf8").includes("sitemap.xml")) errors.push("robots.txt does not point to sitemap.xml");
if (fs.existsSync("sitemap.xml")) {
  const map=fs.readFileSync("sitemap.xml","utf8");
  for (const url of ["https://ali-abid-ai.github.io/ali-ai-portfolio/","https://ali-abid-ai.github.io/ali-ai-portfolio/cv.html"]) if (!map.includes(url)) errors.push("Sitemap missing expected URL: "+url);
}

const localFiles = new Set();
for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/gi)) {
  const url = match[1];
  if (/^(?:https?:|mailto:|tel:|#|data:|javascript:)/i.test(url)) continue;
  localFiles.add(url.split(/[?#]/)[0]);
}
for (const file of localFiles) if (file && !fs.existsSync(file)) errors.push("Missing local file: " + file);


if (!html.includes('id="project-builder"') || !html.includes('href="#project-builder"')) errors.push("Project Blueprint Builder must be reachable from navigation.");
for (const id of ["blueprintForm","blueprintIdea","blueprintDomain","blueprintLevel","blueprintTime","blueprintGenerate","blueprintOutput","blueprintResult","blueprintCopy","blueprintExport"]) if (!html.includes('id="'+id+'"')) errors.push("Project Blueprint Builder control missing: #"+id);
if (!js.includes("function createBlueprint(") || !js.includes("const blueprintTemplates=") || !js.includes("project-blueprint.txt")) errors.push("Project Blueprint Builder generation and export are incomplete.");
if (!css.includes(".blueprint-grid{") || !css.includes("@media(max-width:850px){.blueprint-grid")) errors.push("Project Blueprint Builder responsive layout is missing.");

if (!html.includes('id="lab"') || !html.includes('href="#lab"')) errors.push("Interactive AI Lab section must be reachable from the main navigation.");
if (!html.includes('class="hub-greeting"') || !css.includes(".hub-dash .hub-greeting{")) errors.push("Decorative ALI HUB preview text should not create an out-of-order heading.");
for (const id of ["searchStep","searchRun","searchReset","quizQuestion","quizOptions","quizNext","visitOrder","frontierOrder"]) if (!html.includes('id="'+id+'"')) errors.push("Interactive AI Lab control missing: #"+id);
if (!js.includes("function searchOneStep()") || !js.includes("function renderQuiz()")) errors.push("Interactive AI Lab behaviours are missing.");
if (!fs.readFileSync(".github/workflows/browser-smoke.yml","utf8").includes("@axe-core/playwright") || !js.includes('featureStage.addEventListener("keydown"')) errors.push("Automated accessibility auditing and keyboard interaction checks must remain enabled.");
if (!html.includes('id="featureSpaceHelp"') || !html.includes('aria-describedby="featureSpaceHelp"') || !html.includes('tabindex="0"')) errors.push("Feature-space explorer needs visible instructions and keyboard access.");
if (!html.includes('id="featureWebGL"') || !js.includes("function initFeatureWebGL()") || !js.includes("function drawFeatureWebGL()") || !css.includes(".feature-space-stage.webgl-ready")) errors.push("Feature-space explorer must include a WebGL renderer with a CSS fallback.");
if (!js.includes('featureStage.addEventListener("pointermove"') || !js.includes('featureStage.addEventListener("keydown"') || !js.includes('event.key==="Home"')) errors.push("Feature-space explorer pointer and keyboard controls are incomplete.");
if (!css.includes(".lab-grid{") || !css.includes(".graph-node.is-current")) errors.push("Interactive AI Lab responsive or graph-state styling is missing.");


for (const id of ["evalTp","evalFp","evalFn","evalTn","evalAccuracy","evalPrecision","evalRecall","evalF1","evalSpecificity","matrixTp","matrixFp","matrixFn","matrixTn","evaluationNote","copyEvaluation"]) if (!html.includes('id="'+id+'"')) errors.push("Model Evaluation Workbench control missing: #"+id);
if (js.includes('setAttribute("aria-label","Open "+repo.name+" on GitHub")')) errors.push("Repository link accessible names must match visible link text.");
if (!js.includes("function updateModelEvaluation()") || !js.includes("function modelEvaluationSummary()") || !js.includes("function percentage(")) errors.push("Model Evaluation Workbench calculations are incomplete.");
if (!css.includes(".evaluation-layout{") || !css.includes(".evaluation-metrics{") || !css.includes("@media(max-width:600px){.evaluation-inputs")) errors.push("Model Evaluation Workbench responsive styles are missing.");

for (const id of ["fixedCost","sellingPrice","variableCost","reviewThreshold","gdSteps","flashDeck","flashReveal","generatePlan","copyPlan","careerRoadmap"]) if (!html.includes('id="'+id+'"')) errors.push("Decision Studio or Learning Hub control missing: #"+id);
if (!js.includes("function updateBreakEven()") || !js.includes("function updateReview()") || !js.includes("function updateGradient()") || !js.includes("function buildPlan()")) errors.push("Decision Studio interactive models are incomplete.");
if (!js.includes("const flashDecks=") || !js.includes("const careerPaths=")) errors.push("Learning Hub flashcards or career navigator are missing.");
if (!css.includes(".studio-grid{") || !css.includes(".learning-hub-grid{") || !css.includes(".career-roadmap{")) errors.push("Decision Studio or Learning Hub layout styles are missing.");


for (const id of ["guideNew","guideHistorySearch","guideHistory","guideTitle","guideMessages","guideForm","guideInput","guideCopy","guideExport","guideRoadmap"]) if (id!=="guideRoadmap"&&!html.includes('id="'+id+'"')) errors.push("Portfolio Guide control missing: #"+id);
if (!js.includes("function guideAsk(") || !js.includes("function guideRenderHistory()") || !js.includes("function guideAnswer(")) errors.push("Portfolio Guide conversation features are incomplete.");
if (!guideApi.includes('bodyParser: { sizeLimit: "8kb" }')) errors.push("Portfolio Guide API must enforce a small request-body limit.");
if (!guideApi.includes("module.exports = async function handler") || !guideApi.includes("process.env.GEMINI_API_KEY") || !guideApi.includes("Access-Control-Allow-Origin") || js.includes("AIza")) errors.push("Portfolio AI endpoint must keep its Gemini key server-side and enforce origin controls.");
if (!css.includes(".guide-workspace{") || !css.includes(".guide-message.user") || !css.includes("@media(max-width:760px){.guide-workspace")) errors.push("Portfolio Guide responsive workspace styling is missing.");


for (const id of ["evidence","architectureDescription","architectureStatus","architectureDiagram","architectureLink","githubStatus","githubRefresh","githubRepos","readiness","readinessScore","readinessMeter","readinessBar","readinessCount","readinessActions","readinessReset","readinessProgramming","readinessDsa","readinessMath","readinessAi","readinessData","readinessEngineering","readinessProjects","readinessCommunication"]) if (!html.includes('id="'+id+'"')) errors.push("Engineering evidence or self-check control missing: #"+id);
if (!html.includes('href="#evidence"') || !html.includes('href="#readiness"')) errors.push("Engineering evidence and self-check must be reachable from navigation.");
if (!js.includes("function renderArchitecture(") || !js.includes("function loadGithubRepos(") || !js.includes("portfolio-github-repos-v1")) errors.push("Architecture explorer or public GitHub workbench behaviour is incomplete.");
if (!js.includes("function updateReadiness(") || !js.includes("portfolio-readiness-v1") || !js.includes("readinessAreas")) errors.push("Private student self-check and local persistence are incomplete.");
if (!html.includes("not a validated assessment") || !js.includes("SOURCE GROUNDING NOT YET INTEGRATED")) errors.push("Student self-check and prototype limitations must be stated honestly.");
if (!html.includes("Saved locally in this browser; conversations are not synced across devices.")) errors.push("Portfolio Guide history description must match local persistence.");
if (!css.includes(".evidence-layout{") || !css.includes(".readiness-layout{") || !css.includes("@media(max-width:720px){.evidence-panel")) errors.push("Engineering evidence or readiness responsive styles are missing.");
if (errors.length) {
  console.error("Portfolio quality checks FAILED:");
  errors.forEach(e => console.error(" - " + e));
  process.exit(1);
}
console.log("Portfolio quality checks passed.");
console.log("CV static checks passed: IDs, anchors, button types, alt text, local files, skip link and print action.");
console.log("HTML IDs: " + ids.length + " (no duplicates)");
console.log("Buttons, image alt text, external link safety, selector references, interactive collections, keyboard focus, visual refinement rules, reduced motion, active navigation, theme state, native sharing, search Escape-clear, local files, SEO/social tags, structured data, sitemap, robots, contact card and custom 404 verified.");
