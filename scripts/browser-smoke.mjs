import { chromium } from "playwright";
import assert from "node:assert/strict";
import AxeBuilder from "@axe-core/playwright";
const browser=await chromium.launch({headless:true,args:["--enable-webgl","--ignore-gpu-blocklist","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
const context=await browser.newContext({viewport:{width:1365,height:900}});
const page=await context.newPage();
const errors=[]; page.on("pageerror",e=>errors.push(e.message));
try {
 await page.goto("http://127.0.0.1:4173/",{waitUntil:"networkidle"});
 const homeA11y=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 assert.equal(homeA11y.violations.length,0,"Home accessibility violations: "+JSON.stringify(homeA11y.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))));
 assert.equal(await page.locator("#themeToggle").getAttribute("aria-label"),"Switch to dark theme","Light theme should announce the correct next action");
 await page.locator("#themeToggle").click();
 assert.equal(await page.locator("body").evaluate(el=>el.classList.contains("dark")),true,"Theme toggle should activate the dark theme");
 await page.waitForTimeout(250); // Let the 200ms theme color transition finish before contrast auditing.
 
 
 assert.equal(await page.locator("#navLinks a").first().evaluate(el=>getComputedStyle(el).color),"rgb(163, 173, 162)","Dark navigation links must use the high-contrast dark-theme text color");
 assert.equal(await page.locator("#themeToggle").getAttribute("aria-label"),"Switch to light theme","Dark theme should announce the correct next action");
 const darkA11y=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 assert.equal(darkA11y.violations.length,0,"Dark-theme accessibility violations: "+JSON.stringify(darkA11y.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))));
 await page.locator("#themeToggle").click();
 assert.equal(await page.locator("body").evaluate(el=>el.classList.contains("dark")),false,"Theme toggle should return to light theme");
 const focusContrast=await page.locator(".focus-primary").evaluate(el=>({
  heading:getComputedStyle(el.querySelector("h3")).color,
  body:getComputedStyle(el.querySelector("p")).color,
  link:getComputedStyle(el.querySelector("a")).color
 }));
 assert.deepEqual(focusContrast,{heading:"rgb(23, 35, 58)",body:"rgb(82, 97, 122)",link:"rgb(53, 83, 165)"},"Highlighted focus card must retain readable contrast in dark theme");
 assert.equal(await page.locator(".project-card").count(),5);
 assert.ok(await page.locator("#about").evaluate(el=>el.compareDocumentPosition(document.querySelector("#work")) & Node.DOCUMENT_POSITION_FOLLOWING),"About should appear before selected work");
 assert.ok(await page.locator("#work").evaluate(el=>el.compareDocumentPosition(document.querySelector("#lab")) & Node.DOCUMENT_POSITION_FOLLOWING),"Selected work should appear before interactive tools");
 await page.locator(".nav-more > summary").click();
 assert.equal(await page.locator('.nav-more-menu a[href="#lab"]').isVisible(),true,"Explore menu should reveal secondary sections");
 assert.equal(await page.locator('.nav-more-menu a[href="#guide"]').isVisible(),true,"Explore menu should expose the Portfolio Guide");
 await page.locator(".nav-more > summary").click();

 assert.equal(await page.locator("#studio").count(),1,"Decision Studio should render");

 assert.equal(await page.locator("#guide").count(),1,"Portfolio Guide should render");
 await page.locator("#guideStarters [data-guide-prompt]").first().click();
 if(errors.length) console.error("Runtime errors before Guide assertion:",errors);
 assert.equal(await page.locator(".guide-message.user").count(),1,"Guide should record the question");
 await page.locator(".guide-message.guide").first().waitFor({state:"visible"});
 assert.equal(await page.locator(".guide-message.guide").count(),1,"Guide should provide an answer");
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("portfolio-guide-v1")||"[]").length),1,"Guide should persist a local conversation");
 assert.match(await page.locator(".guide-message.guide").textContent(),/ALI HUB/i);
 assert.equal(await page.locator("#guideCopy").isEnabled(),true);
 await page.locator('.feature-mode[data-feature-mode="clustering"]').click();
 assert.equal((await page.locator("#featureTitle").textContent()).trim(),"Clustering","Feature-space explorer should switch concepts");
 assert.equal(await page.locator(".feature-space-stage").getAttribute("data-feature-scene"),"clustering");
 assert.equal(await page.locator('.feature-mode[data-feature-mode="clustering"]').getAttribute("aria-pressed"),"true","Feature mode should expose its selected state");
 const featureStage=page.locator(".feature-space-stage");
 await featureStage.focus(); await page.keyboard.press("ArrowRight");
 assert.notEqual(await featureStage.evaluate(el=>el.style.getPropertyValue("--tilt-y")),"","Feature-space model should respond to keyboard tilt");
 await page.keyboard.press("Home");
 assert.equal(await featureStage.evaluate(el=>el.style.getPropertyValue("--tilt-y")),"0.0deg","Home should reset the feature-space view");
 assert.equal(await page.locator("#featureSpaceHelp").count(),1,"Feature-space interaction instructions should be available");
 assert.equal(await page.locator("#featureWebGL").count(),1,"Feature-space renderer canvas should be available");
 await page.waitForFunction(()=>document.querySelector(".feature-space-stage")?.classList.contains("webgl-ready"),{timeout:5000});
 assert.equal(await page.locator(".feature-space-stage").evaluate(el=>el.classList.contains("webgl-ready")),true,"Chromium should render the feature space through WebGL");
 await page.locator("#guideHistorySearch").fill("ALI HUB");
 assert.equal(await page.locator(".guide-history-item").count(),1,"Guide history search should filter conversations");
 await page.locator('.guide-mode[data-guide-mode="learning"]').click();
 await page.locator("#guideInput").fill("What am I currently learning?");
 await page.locator("#guideSend").click();
 assert.equal(await page.locator(".guide-message.user").count(),2);
 await page.waitForFunction(()=>document.querySelectorAll(".guide-message.guide").length===2);
 assert.equal(await page.locator(".guide-message.guide").count(),2);

 await page.locator("#fixedCost").evaluate(el=>{el.value="100000";el.dispatchEvent(new Event("input",{bubbles:true}))});
 assert.equal((await page.locator("#breakEvenUnits").textContent()).trim(),"286 units","Break-even model should recalculate from inputs");
 await page.locator("#reviewThreshold").evaluate(el=>{el.value="90";el.dispatchEvent(new Event("input",{bubbles:true}))});
 assert.equal((await page.locator("#humanCount").textContent()).trim(),"7","Human review count should update with threshold");
 await page.locator("#gdSteps").evaluate(el=>{el.value="4";el.dispatchEvent(new Event("input",{bubbles:true}))});
 assert.equal((await page.locator("#gdStepsValue").textContent()).trim(),"4 steps");
 await page.locator("#work").scrollIntoViewIfNeeded();
 await page.waitForTimeout(80);
 assert.equal(await page.locator('#navLinks a[href="#work"]').getAttribute("aria-current"),"location","Scroll navigation should update the current section");
 assert.equal(await page.locator("#project-builder").count(),1,"Project Blueprint Builder should render");
 await page.locator("#blueprintIdea").fill("A study notes search assistant for university students");
 await page.locator("#blueprintDomain").selectOption("ai");
 await page.locator("#blueprintLevel").selectOption("beginner");
 await page.locator("#blueprintTime").selectOption("4");
 await page.locator("#blueprintGenerate").click();
 assert.equal(await page.locator("#blueprintResult").isVisible(),true,"Builder should reveal generated blueprint");
 assert.match(await page.locator("#blueprintName").textContent(),/A study notes search assistant/i);
 assert.equal(await page.locator("#blueprintMvp li").count(),4,"Builder should create a bounded MVP");
 assert.equal(await page.locator("#blueprintStack span").count(),4,"Builder should suggest a toolkit");
 assert.equal(await page.locator("#blueprintMilestones li").count(),4,"Builder should create a milestone plan");
 assert.equal(await page.locator("#blueprintEvaluation li").count(),3,"Builder should provide evaluation checks");
 assert.match(await page.locator("#blueprintSummary").textContent(),/4-week/i);
 assert.equal(await page.locator("#learning").count(),1,"Learning Hub should render");
 await page.locator("#flashReveal").click();
 assert.equal(await page.locator("#flashAnswer").isVisible(),true,"Flashcard should reveal its answer");
 await page.locator("#flashDeck").selectOption("dsa");
 assert.match(await page.locator("#flashQuestion").textContent(),/stack/i);
 await page.locator("#generatePlan").click();
 assert.equal(await page.locator("#studyPlan .plan-day").count(),5,"Study planner should generate five days");
 assert.equal(await page.locator("#copyPlan").isEnabled(),true);
 await page.locator('.career-option[data-career="data"]').click();
 assert.equal((await page.locator("#careerRoadmap h4").textContent()).trim(),"Data Scientist");


 assert.equal(await page.locator("#lab").count(),1,"Interactive AI Lab section should render");
 assert.equal(await page.locator('.nav-links a[href="#lab"]').count(),1,"AI Lab should be reachable from navigation");
 await page.locator("#searchStep").click();
 assert.equal((await page.locator("#visitOrder").textContent()).trim(),"A","BFS first step should visit A");
 await page.locator("#searchStep").click();
 await page.locator("#searchStep").click();
 assert.equal((await page.locator("#visitOrder").textContent()).trim(),"A → B → C","BFS should explore breadth-first");
 await page.locator('.algorithm-btn[data-algorithm="dfs"]').click();
 await page.locator("#searchStep").click();
 await page.locator("#searchStep").click();
 await page.locator("#searchStep").click();
 assert.equal((await page.locator("#visitOrder").textContent()).trim(),"A → B → D","DFS should follow a branch before backtracking");
 await page.locator("#searchReset").click();
 assert.equal((await page.locator("#visitOrder").textContent()).trim(),"—","Search reset should clear the traversal");
 await page.locator('#quizOptions [data-answer="1"]').click();
 assert.match(await page.locator("#quizFeedback").textContent(),/^Correct\./);
 assert.equal(await page.locator("#quizNext").isEnabled(),true,"Quiz should unlock the next question after an answer");
 await page.locator("#quizNext").click();
 await page.locator('#quizOptions [data-answer="0"]').click();
 assert.equal((await page.locator("#quizScore").textContent()).trim(),"Score: 2 / 2");

 assert.equal(await page.locator('.nav-links a[href="cv.html"]').getAttribute("href"),"cv.html");
 assert.equal(await page.locator(".details-btn").first().getAttribute("aria-haspopup"),"dialog");
 await page.getByRole("button",{name:/Academic/}).click();
 assert.equal(await page.locator(".project-card:not(.hidden)").count(),2);
 await page.getByRole("button",{name:/All/}).click();
 const search=page.getByRole("searchbox",{name:"Search projects"});
 await search.fill("inventory"); assert.equal(await page.locator(".project-card:not(.hidden)").count(),1);
 assert.equal(await page.locator("#clearProjectSearch").isVisible(),true);
 await search.fill("not-found"); assert.equal(await page.locator("#emptyState").isVisible(),true);
 await search.fill("bus"); await search.press("Escape"); assert.equal(await search.inputValue(),"");
 const hubDetails=page.locator('[data-project="hub"]');
 await hubDetails.click(); assert.equal(await page.locator("#projectModal").isVisible(),true);
 assert.equal(await page.locator("#modalStory .modal-story-item").count(),8,"ALI HUB case study should include architecture, contribution, and honest scope");
 assert.match(await page.locator("#modalStory").textContent(),/My contribution/i);
 assert.match(await page.locator("#modalStory").textContent(),/Scope & limitations/i);
 assert.equal(await page.locator("#modalClose").evaluate(el=>document.activeElement===el),true,"Modal should focus its close button");
 await page.keyboard.press("Escape"); assert.equal(await page.locator("#projectModal").isHidden(),true);
 assert.equal(await hubDetails.evaluate(el=>document.activeElement===el),true,"Modal should return focus to its trigger");
 for (const projectId of ["cpp","bus","inventory"]) {
  await page.locator(`[data-project="${projectId}"]`).click();
  assert.match(await page.locator("#modalStory").textContent(),/My contribution/i,projectId+" case study should state my contribution");
  assert.match(await page.locator("#modalStory").textContent(),/Scope & limitations/i,projectId+" case study should state scope and limitations");
  await page.locator("#modalClose").click();
 }
 await page.locator('[data-project="bzu"]').click();
 assert.equal(await page.locator("#modalStory .modal-story-item").count(),8,"BZU AI Assistant case study should include trust, contribution, and limitations");
 assert.match(await page.locator("#modalStory").textContent(),/verified official material/i);
 await page.locator("#modalClose").click();
 await page.locator("#themeToggle").click(); assert.equal(await page.locator("body").evaluate(el=>el.classList.contains("dark")),true);
 await page.keyboard.press("Control+k"); assert.equal(await page.locator("#commandBackdrop").isVisible(),true);
 assert.equal(await page.locator("body").evaluate(el=>el.classList.contains("command-open")),true);
 await page.keyboard.press("Escape"); assert.equal(await page.locator("#commandBackdrop").isHidden(),true);
 assert.equal(await page.locator("body").evaluate(el=>el.classList.contains("command-open")),false);
 await page.keyboard.press("Control+k"); assert.equal(await page.locator("#commandBackdrop").isVisible(),true);
 await page.getByRole("combobox",{name:"Search quick navigation commands"}).fill("toolkit"); await page.keyboard.press("Enter");
 await page.goto("http://127.0.0.1:4173/404.html",{waitUntil:"networkidle"});
 assert.equal(await page.locator("h1").textContent(),"That page isn’t here.");
 assert.equal(await page.getByRole("link",{name:"Back to portfolio"}).getAttribute("href"),"./");
 assert.equal(await page.getByRole("link",{name:"View CV"}).getAttribute("href"),"cv.html");
 await page.goto("http://127.0.0.1:4173/cv.html",{waitUntil:"networkidle"});
 const cvA11y=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 assert.equal(cvA11y.violations.length,0,"CV accessibility violations: "+JSON.stringify(cvA11y.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))));
 assert.equal(await page.locator("#cv-main h1").textContent(),"Muhammad Ali Abid");
 await page.emulateMedia({media:"print"});
 assert.equal(await page.locator(".actions").evaluate(el=>getComputedStyle(el).display),"none","CV controls should be hidden in print output");
 await page.emulateMedia({media:"screen"});
 const skip=page.locator(".cv-skip"); await skip.focus();
 assert.equal(await skip.evaluate(el=>getComputedStyle(el).top),"12px","CV skip-link should become visible when focused");
 await page.goto("http://127.0.0.1:4173/",{waitUntil:"networkidle"});
 for (const width of [320,360,390,430]) {
  await page.setViewportSize({width,height:844});
  const mobileOverflow=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth,elements:[...document.querySelectorAll("body *")].map(el=>({tag:el.tagName,id:el.id,className:typeof el.className==="string"?el.className:"",left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width)})).filter(x=>x.width>0&&(x.left < -1||x.right>innerWidth+1)).slice(0,15)}));
  assert.equal(mobileOverflow.body<=mobileOverflow.viewport,true,"Mobile width overflow at "+width+"px: "+JSON.stringify(mobileOverflow));
 }
 await page.setViewportSize({width:390,height:844});
 const menu=page.locator("#menuToggle");
 await menu.click(); assert.equal(await menu.getAttribute("aria-expanded"),"true","Mobile menu should open accessibly");
 await page.locator(".nav-more > summary").click();
 assert.equal(await page.locator('.nav-more-menu a[href="#guide"]').isVisible(),true,"Mobile Explore menu should reveal its nested links");
 await page.keyboard.press("Escape");
 assert.equal(await page.locator(".nav-more").evaluate(el=>el.open),false,"Escape should also close the Explore submenu"); assert.equal(await menu.getAttribute("aria-expanded"),"false","Escape should close mobile menu");
 await menu.click();
 await page.locator(".nav-more > summary").click();
 await page.setViewportSize({width:1024,height:900});
 assert.equal(await page.locator(".nav-more").evaluate(el=>el.open),true,"Desktop Explore menu should remain open after resizing");
 await page.keyboard.press("Escape");
 assert.equal(await page.locator(".nav-more").evaluate(el=>el.open),false,"Escape should close desktop Explore menu");
 assert.equal(await page.locator(".nav-more > summary").evaluate(el=>document.activeElement===el),true,"Desktop Explore focus should return to its trigger");
 await page.locator(".nav-more > summary").click();
 await page.locator("#about h2").click();
 assert.equal(await page.locator(".nav-more").evaluate(el=>el.open),false,"Clicking outside Explore should close its menu");
 assert.equal(errors.length,0,"Browser runtime errors: "+errors.join("; "));
 console.log("Smoke tests passed: filters, search, empty state, Escape, modal, theme, command palette, 404 page, CV and mobile width.");
} finally { await browser.close(); }
