import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1365,height:900}});
const errors=[]; page.on("pageerror",e=>errors.push(e.message));
try {
 await page.goto("http://127.0.0.1:4173/ali-ai-portfolio/",{waitUntil:"networkidle"});
 assert.equal(await page.locator(".project-card").count(),5);
 await page.getByRole("button",{name:/Academic/}).click();
 assert.equal(await page.locator(".project-card:not(.hidden)").count(),2);
 await page.getByRole("button",{name:/All/}).click();
 const search=page.getByRole("searchbox",{name:"Search projects"});
 await search.fill("inventory"); assert.equal(await page.locator(".project-card:not(.hidden)").count(),1);
 await search.fill("not-found"); assert.equal(await page.locator("#emptyState").isVisible(),true);
 await search.fill("bus"); await search.press("Escape"); assert.equal(await search.inputValue(),"");
 await page.locator('[data-project="hub"]').click(); assert.equal(await page.locator("#projectModal").isVisible(),true);
 assert.equal(await page.locator("#modalStory .modal-story-item").count(),4); await page.keyboard.press("Escape"); assert.equal(await page.locator("#projectModal").isHidden(),true);
 await page.getByRole("button",{name:"Switch theme"}).click(); assert.equal(await page.locator("body").evaluate(el=>el.classList.contains("light")),true);
 await page.keyboard.press("Control+k"); assert.equal(await page.locator("#commandBackdrop").isVisible(),true);
 await page.getByRole("combobox",{name:"Search quick navigation commands"}).fill("toolkit"); await page.keyboard.press("Enter");
 await page.goto("http://127.0.0.1:4173/ali-ai-portfolio/cv.html",{waitUntil:"networkidle"});
 assert.equal(await page.locator("#cv-main h1").textContent(),"Muhammad Ali Abid");
 await page.setViewportSize({width:390,height:844}); assert.equal(await page.locator("body").evaluate(el=>el.scrollWidth<=window.innerWidth),true,"Mobile width overflow");
 assert.equal(errors.length,0,"Browser runtime errors: "+errors.join("; "));
 console.log("Smoke tests passed: filters, search, empty state, Escape, modal, theme, command palette, CV and mobile width.");
} finally { await browser.close(); }
