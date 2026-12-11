(()=>{"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const body=document.body,nav=$$("#navLinks a"),menu=$("#menuToggle"),navBox=$("#navLinks"),theme=$("#themeToggle"),progress=$("#scrollProgress"),progressTrack=$(".progress-track"),toast=$("#toast");
const topButton=document.createElement("button");topButton.type="button";topButton.className="back-to-top";topButton.setAttribute("aria-label","Back to top");topButton.title="Back to top";topButton.textContent="↑";topButton.hidden=true;document.body.append(topButton);topButton.addEventListener("click",()=>window.scrollTo({top:0,behavior:reduced?"auto":"smooth"}));
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
try{const savedTheme=localStorage.getItem("portfolio-theme-v2");if(savedTheme==="dark"||(savedTheme!=="light"&&localStorage.getItem("portfolio-theme")==="light"))body.classList.add("dark")}catch{}
function themeUpdate(){const dark=body.classList.contains("dark");theme?.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");theme?.setAttribute("aria-pressed",String(dark));if(theme)theme.textContent=dark?"☾":"◐";document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#111512":"#f4f3ed")}
themeUpdate();theme?.addEventListener("click",()=>{body.classList.toggle("dark");themeUpdate();setAccent(activeAccent,false);try{localStorage.setItem("portfolio-theme-v2",body.classList.contains("dark")?"dark":"light")}catch{}});
const accentPresets={
 cyan:{light:{cyan:"#087987",blue:"#3158df",purple:"#6842a0"},dark:{cyan:"#67e5ec",blue:"#7d9cff",purple:"#b49aff"}},
 violet:{light:{cyan:"#6941a5",blue:"#4e5fc2",purple:"#6941a5"},dark:{cyan:"#c5a5ff",blue:"#9aaeff",purple:"#d1a4ff"}},
 emerald:{light:{cyan:"#176b45",blue:"#276c8d",purple:"#43785d"},dark:{cyan:"#70dfb1",blue:"#71c9d8",purple:"#a2d7bd"}},
 amber:{light:{cyan:"#815000",blue:"#8a5a14",purple:"#875b1d"},dark:{cyan:"#f2bd72",blue:"#e9a66b",purple:"#f0cf8a"}}
};
const accentToggle=$("#accentToggle"),accentMenu=$("#accentMenu"),accentChoices=$$(".accent-choice");
let activeAccent="cyan";
function setAccent(name,save=true){activeAccent=accentPresets[name]?name:"cyan";const palette=accentPresets[activeAccent][body.classList.contains("dark")?"dark":"light"];for(const key of ["cyan","blue","purple"])body.style.setProperty("--"+key,palette[key]);accentChoices.forEach(button=>{const active=button.dataset.accent===activeAccent;button.setAttribute("aria-pressed",String(active));button.classList.toggle("active",active)});if(save){try{localStorage.setItem("portfolio-accent-v1",activeAccent)}catch{}}}
try{setAccent(localStorage.getItem("portfolio-accent-v1")||"cyan",false)}catch{setAccent("cyan",false)}
accentToggle?.addEventListener("click",()=>{const open=accentMenu.hidden;accentMenu.hidden=!open;accentToggle.setAttribute("aria-expanded",String(open));if(open)accentChoices.find(button=>button.getAttribute("aria-pressed")==="true")?.focus()});
accentChoices.forEach(button=>button.addEventListener("click",()=>{setAccent(button.dataset.accent);accentMenu.hidden=true;accentToggle?.setAttribute("aria-expanded","false");accentToggle?.focus();showToast("Accent colour updated")}));
document.addEventListener("click",event=>{if(!event.target.closest?.("#accentPicker")){if(accentMenu)accentMenu.hidden=true;accentToggle?.setAttribute("aria-expanded","false")}});
accentToggle?.addEventListener("keydown",event=>{if(event.key==="Escape"){accentMenu.hidden=true;accentToggle.setAttribute("aria-expanded","false")}});

menu?.addEventListener("click",()=>{const opened=navBox.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));menu.setAttribute("aria-label",opened?"Close menu":"Open menu")});
function closeMenu(){navBox?.classList.remove("open");navBox?.querySelectorAll(".nav-more[open]").forEach(item=>item.removeAttribute("open"));menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open menu")}
nav.forEach(a=>a.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(navBox?.classList.contains("open")){closeMenu();menu?.focus();return}const openMore=navBox?.querySelector(".nav-more[open]");if(openMore){openMore.removeAttribute("open");openMore.querySelector("summary")?.focus()}});
document.addEventListener("click",e=>{if(navBox?.classList.contains("open")&&!navBox.contains(e.target)&&!menu?.contains(e.target)){closeMenu();return}if(!e.target.closest?.(".nav-more"))navBox?.querySelectorAll(".nav-more[open]").forEach(item=>item.removeAttribute("open"))});
const roles=["Artificial Intelligence Student","Software & AI Learner","Curious Problem Solver"];
const role=$("#rotatingRole");if(role&&!reduced){let i=0,roleTimer=null;const startRoleRotation=()=>{if(roleTimer!==null||document.hidden)return;roleTimer=setInterval(()=>{i=(i+1)%roles.length;role.textContent=roles[i]},3100)};const stopRoleRotation=()=>{if(roleTimer!==null){clearInterval(roleTimer);roleTimer=null}};document.addEventListener("visibilitychange",()=>document.hidden?stopRoleRotation():startRoleRotation());startRoleRotation()}
document.documentElement.classList.add("js-enabled");
const reveals=$$(".reveal");if("IntersectionObserver"in window&&!reduced){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});reveals.forEach(el=>io.observe(el))}else reveals.forEach(el=>el.classList.add("visible"));
const sections=$$("main section[id]");
let scrollFrame=0;
function scrollUpdate(){
 if(scrollFrame)return;
 scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0;
  const y=window.scrollY,max=document.documentElement.scrollHeight-innerHeight;
  const value=Math.round(max>0?y/max*100:0);
  const activeSection=sections.reduce((active,section)=>section.getBoundingClientRect().top<=155?section.id:active,"");
  progress.style.width=value+"%";
  progressTrack?.setAttribute("aria-valuenow",String(value));
  topButton.hidden=y<420;
  nav.forEach(a=>{const current=a.getAttribute("href")==="#"+activeSection;a.classList.toggle("active",current);if(current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});
 });
}
addEventListener("scroll",scrollUpdate,{passive:true});
addEventListener("resize",scrollUpdate,{passive:true});
scrollUpdate();
$("#year").textContent=new Date().getFullYear();
const filters=$$(".filter"),cards=$$(".project-card"),search=$("#projectSearch"),clearSearch=$("#clearProjectSearch"),count=$("#resultCount"),empty=$("#emptyState");let currentFilter="all";
function filterProjects(){const query=(search.value||"").trim().toLowerCase();let visible=0;cards.forEach(card=>{const category=currentFilter==="all"||card.dataset.type===currentFilter;const match=!query||(card.dataset.search+" "+card.innerText).toLowerCase().includes(query);const show=category&&match;card.classList.toggle("hidden",!show);if(show)visible++});count.textContent=visible+" project"+(visible===1?"":"s")+" shown";empty.hidden=visible>0;if(clearSearch)clearSearch.hidden=!query;filters.forEach(btn=>{const type=btn.dataset.filter;const total=type==="all"?cards.length:cards.filter(card=>card.dataset.type===type).length;const badge=btn.querySelector(".filter-count");if(badge)badge.textContent=total})}
filters.forEach(btn=>btn.addEventListener("click",()=>{currentFilter=btn.dataset.filter;filters.forEach(b=>{const active=b===btn;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});filterProjects()}));search?.addEventListener("input",filterProjects);search?.addEventListener("keydown",e=>{if(e.key==="Escape"&&search.value){search.value="";filterProjects();e.stopPropagation()}});clearSearch?.addEventListener("click",()=>{search.value="";filterProjects();search.focus()});
const projectDetails={hub:{title:"ALI HUB — Personal Digital Workspace",desc:"My main personal build: a cloud-connected workspace for managing study materials and personal tasks. It brings together books, knowledge notes, documents, quizzes, assignments, websites, repositories, projects, reminders, calendar, and an AI assistant. Built as an evolving project with offline-first considerations and cloud sync.",tech:["React","Vite","Supabase","PostgreSQL","Gemini"],story:[["My contribution","Designed and built the core workspace, connected its study and organization modules, and integrated cloud data and AI-assistant workflows."],["Scope & limitations","An evolving personal product, not a commercial multi-user service. Cloud sync, offline behavior, and module coverage continue to be refined."],["Challenge","Keep study resources, projects, and daily organization scattered across different tools."],["Approach","Build a personal workspace with connected modules, offline-first handling, and cloud sync."],["Architecture","React and Vite power the interface; Supabase provides the cloud data layer, with a Gemini-powered assistant integration."],["What it includes","Books, knowledge, documents, quizzes, assignments, websites, repositories, projects, reminders, calendar, and AI assistant."],["Engineering priorities","Protect user data with backup and restore, support offline-first use, and keep cloud synchronization understandable."],["Status","Live and continuously evolving."]],links:[["Live demo","https://ali-hub-six.vercel.app/"],["Source code","https://github.com/ali-abid-ai/ali-hub"]]},cpp:{title:"C++ Programming",desc:"A topic-organized repository for practice and coursework. It is a learning record covering programming fundamentals, object-oriented programming, data structures, algorithms, and exercises as I develop my skills.",tech:["C++","OOP","DSA","Practice"],story:[["My contribution","Organized and wrote topic-based practice and coursework code while developing C++ and problem-solving fundamentals."],["Scope & limitations","A public learning repository, not a production C++ library. Documentation, automated tests, and worked examples can continue to grow."],["Goal","Create a structured record of programming practice and coursework."],["Approach","Organize code and exercises by topic while practising core C++ and OOP."],["Learning scope","Fundamentals, data structures, algorithms, and problem-solving."],["Practice approach","Keep examples grouped by topic so concepts can be revisited and compared."],["Next iteration","Continue expanding the repository with clearly documented exercises and solutions."],["Status","Public learning repository."]],links:[["GitHub repository","https://github.com/ali-abid-ai/cpp-programming"]]},bus:{title:"Bus Reservation System",desc:"An academic bus-reservation concept, now accompanied by a separate, publicly inspectable C++17 learning implementation and an interactive browser demo. The public implementation is a portfolio extension, not a claim to reproduce the original coursework submission.",tech:["C++","OOP","Arrays","File handling"],story:[["My contribution","Academic coursework implementation focused on practising a reservation workflow and core C++ concepts."],["Scope & limitations","The original coursework source was not available to publish. The linked C++17 console program is a separate portfolio learning implementation; the browser demo is a separate local prototype. Neither is a live transport service."],["Goal","Model a basic bus booking workflow as a coursework exercise."],["Approach","Practise structured program logic, seat-related operations, and reservation flow."],["Workflow focus","Represent bus information, seat availability, and booking-related steps."],["Learning","Apply C++ object-oriented concepts, arrays, and file-handling practice to a practical scenario."],["Next iteration","Extend the learning implementation with persistent storage and automated unit tests."],["Status","Academic concept with separate public learning implementation and browser prototype."]],links:[["Interactive browser demo","demos.html#bus"],["C++17 source code","https://github.com/ali-abid-ai/cpp-programming/tree/main/projects/bus-reservation"]]},inventory:{title:"Inventory Management System",desc:"An academic inventory-management concept, now accompanied by a separate, publicly inspectable C++17 learning implementation and an interactive browser demo. The public implementation is a portfolio extension, not a claim to reproduce the original coursework submission.",tech:["C++","OOP","Vectors","Data management"],story:[["My contribution","Academic coursework implementation focused on product records and inventory operations in C++."],["Scope & limitations","The original coursework source was not available to publish. The linked C++17 console program is a separate portfolio learning implementation; the browser demo is a separate local prototype. Data is held in memory and is not persisted."],["Goal","Explore product records and inventory operations."],["Approach","Practise data handling and program structure using C++."],["Workflow focus","Represent product information and stock-related updates in a structured way."],["Learning","Work with records, vectors, and data-management operations."],["Next iteration","Add persistent storage, record editing and removal, and automated tests."],["Status","Academic concept with separate public learning implementation and browser prototype."]],links:[["Interactive browser demo","demos.html#inventory"],["C++17 source code","https://github.com/ali-abid-ai/cpp-programming/tree/main/projects/inventory-management"]]},bzu:{title:"BZU AI Assistant — Prototype",desc:"An AI Studio prototype exploring a conversational student assistant and university-information use cases. The project concept emphasizes grounding university-specific answers in verified sources instead of guessing.",tech:["Generative AI","Prompt design","Prototype"],story:[["My contribution","Explored the student-assistant concept and built a conversational prototype using an AI prototyping tool."],["Scope & limitations","This is an independent prototype, not an official BZU service. University-specific answers require verified official sources and review."],["Goal","Explore a conversational assistant concept for student questions."],["Approach","Prototype interactions and prioritize verified sources for university-specific information."],["Trust principle","University-specific answers should be grounded in verified official material rather than generated guesses."],["Learning","Prompt design, conversational UX, and responsible grounding."],["Next iteration","Connect a reviewed university knowledge source and test answer accuracy before presenting it as an information service."],["Status","AI Studio prototype."]],links:[["Open prototype","https://ai.studio/apps/6c00df0c-7b63-4ffb-b761-a39b90d84d95"]]}};
const modal=$("#projectModal"),modalTitle=$("#modalTitle"),modalDesc=$("#modalDescription"),modalStory=$("#modalStory"),modalTech=$("#modalTech"),modalActions=$("#modalActions"),modalClose=$("#modalClose");let modalReturn=null;
function openProject(id){const d=projectDetails[id];if(!d)return;modalReturn=document.activeElement;modalTitle.textContent=d.title;modalDesc.textContent=d.desc;modalTech.replaceChildren();d.tech.forEach(t=>{const span=document.createElement("span");span.textContent=t;modalTech.append(span)});modalStory.replaceChildren();(d.story||[]).forEach(([label,value])=>{const article=document.createElement("article");article.className="modal-story-item";const heading=document.createElement("h3");heading.textContent=label;const text=document.createElement("p");text.textContent=value;article.append(heading,text);modalStory.append(article)});modalActions.replaceChildren();d.links.forEach(([label,url])=>{const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label+" ↗";modalActions.append(a)});modal.hidden=false;body.classList.add("modal-open");modalClose.focus()}
$$(".details-btn").forEach(b=>b.addEventListener("click",()=>openProject(b.dataset.project)));
function closeProject(){modal.hidden=true;body.classList.remove("modal-open");modalReturn?.focus()}modalClose.addEventListener("click",closeProject);modal.addEventListener("click",e=>{if(e.target===modal)closeProject()});modal.addEventListener("keydown",e=>{if(e.key!=="Tab")return;const items=[...modal.querySelectorAll("button:not([disabled]),a[href]")].filter(el=>el.offsetParent!==null);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&(document.activeElement===first||!modal.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(document.activeElement===last||!modal.contains(document.activeElement))){e.preventDefault();first.focus()}});modal.addEventListener("focusin",e=>{if(!modal.hidden&&!modal.contains(e.target))modalClose.focus()});
let toastTimer;function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}
$("#copyEmail")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("raoa99075@gmail.com");showToast("Email address copied")}catch{showToast("Clipboard unavailable — use the email link")}});
$("#copyPortfolio")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("https://ali-abid-ai.github.io/ali-ai-portfolio/");showToast("Portfolio link copied")}catch{showToast("Copy unavailable — use the website address in your browser")}});
$("#nativeShare")?.addEventListener("click",async()=>{const shareData={title:"Muhammad Ali Abid — AI Student & Builder",text:"Explore my AI learning journey and projects.",url:"https://ali-abid-ai.github.io/ali-ai-portfolio/"};try{if(navigator.share){await navigator.share(shareData);showToast("Portfolio shared")}else{await navigator.clipboard.writeText(shareData.url);showToast("Sharing unavailable — link copied instead")}}catch(error){if(error?.name!=="AbortError")showToast("Sharing failed — use Copy portfolio link")}});
const commandBackdrop=$("#commandBackdrop"),commandInput=$("#commandInput"),commandItems=$("#commandItems");const commands=[{label:"Go to About",hint:"Section",href:"#about"},{label:"Go to Projects",hint:"Section",href:"#work"},{label:"Open Interactive AI Lab",hint:"Learning",href:"#lab"},{label:"Open Decision Studio",hint:"Interactive models",href:"#studio"},{label:"Open Learning Hub",hint:"Study tools",href:"#learning"},{label:"Open Portfolio Guide",hint:"Local Q&A",href:"#guide"},{label:"Go to Toolkit",hint:"Section",href:"#toolkit"},{label:"How I build",hint:"Process",href:"#approach"},{label:"Open Engineering Evidence",hint:"Architecture and GitHub",href:"#evidence"},{label:"Open Student Self-Check",hint:"Learning reflection",href:"#readiness"},{label:"Go to Journey",hint:"Section",href:"#journey"},{label:"Go to Contact",hint:"Section",href:"#contact"},{label:"Open GitHub profile",hint:"External",href:"https://github.com/ali-abid-ai"},{label:"Open LinkedIn profile",hint:"External",href:"https://www.linkedin.com/in/muhammad-ali-abid-6b6bba379/"},{label:"Open ALI HUB live",hint:"Project",href:"https://ali-hub-six.vercel.app/"},{label:"Open ALI HUB source",hint:"Project",href:"https://github.com/ali-abid-ai/ali-hub"},{label:"Open C++ repository",hint:"Project",href:"https://github.com/ali-abid-ai/cpp-programming"},{label:"Open BZU AI prototype",hint:"Project",href:"https://ai.studio/apps/6c00df0c-7b63-4ffb-b761-a39b90d84d95"}, {label:"View CV / Print",hint:"Resume",href:"cv.html"},{label:"Toggle theme",hint:"Action",action:"theme"},{label:"Search projects",hint:"Action",action:"search"},{label:"Clear project search",hint:"Action",action:"clear"}];let selected=0,filtered=commands,commandReturn=null;
function renderCommands(){const q=commandInput.value.toLowerCase().trim();filtered=commands.filter(c=>(c.label+" "+c.hint).toLowerCase().includes(q));selected=0;commandItems.replaceChildren();if(!filtered.length){commandInput.removeAttribute("aria-activedescendant");const empty=document.createElement("p");empty.setAttribute("role","presentation");empty.className="command-empty";empty.textContent="No matching actions. Try another search.";commandItems.append(empty);return}filtered.forEach((c,i)=>{const b=document.createElement("button"); b.className="command-item"+(i===selected?" selected":"");b.id="command-option-"+i;b.setAttribute("role","option");b.setAttribute("aria-selected",String(i===selected));b.setAttribute("tabindex","-1");b.innerHTML="<span></span><small></small>";b.querySelector("span").textContent=c.label;b.querySelector("small").textContent=c.hint;b.addEventListener("click",()=>runCommand(c));commandItems.append(b)});commandInput.setAttribute("aria-activedescendant",filtered.length?"command-option-"+selected:"");}
function openCommands(){if(!modal.hidden)return;if(!commandBackdrop.hidden){commandInput.focus();return}closeMenu();commandReturn=document.activeElement;commandBackdrop.hidden=false;body.classList.add("command-open");commandInput.setAttribute("aria-expanded","true");commandInput.value="";renderCommands();commandInput.focus()}$("#commandClose")?.addEventListener("click",closeCommands);
function closeCommands(){if(commandBackdrop.hidden)return;commandBackdrop.hidden=true;body.classList.remove("command-open");commandInput.setAttribute("aria-expanded","false");commandInput.removeAttribute("aria-activedescendant");commandReturn?.focus();commandReturn=null}
function runCommand(c){closeCommands();if(c.href?.startsWith("#"))$(c.href)?.scrollIntoView({behavior:reduced?"auto":"smooth"});else if(c.href)window.open(c.href,"_blank","noopener");else if(c.action==="theme")theme.click();else if(c.action==="search"){search.focus();search.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"})}else if(c.action==="clear"){if(clearSearch)clearSearch.click();else{search.value="";filterProjects()}search.focus()}}
function updateCommandSelection(){commandItems.querySelectorAll(".command-item").forEach((el,i)=>{el.classList.toggle("selected",i===selected);el.setAttribute("aria-selected",String(i===selected))});if(filtered[selected]){commandInput.setAttribute("aria-activedescendant","command-option-"+selected);commandItems.children[selected]?.scrollIntoView({block:"nearest"})}}commandInput.addEventListener("input",renderCommands);commandInput.addEventListener("keydown",e=>{if(!filtered.length)return;if(e.key==="ArrowDown"){e.preventDefault();selected=(selected+1)%filtered.length;commandItems.querySelectorAll(".command-item").forEach((el,i)=>{el.classList.toggle("selected",i===selected);el.setAttribute("aria-selected",String(i===selected))});commandInput.setAttribute("aria-activedescendant","command-option-"+selected);commandItems.children[selected]?.scrollIntoView({block:"nearest"})}else if(e.key==="ArrowUp"){e.preventDefault();selected=(selected-1+filtered.length)%filtered.length;commandItems.querySelectorAll(".command-item").forEach((el,i)=>{el.classList.toggle("selected",i===selected);el.setAttribute("aria-selected",String(i===selected))});commandInput.setAttribute("aria-activedescendant","command-option-"+selected);commandItems.children[selected]?.scrollIntoView({block:"nearest"})}else if(e.key==="Home"){e.preventDefault();selected=0;updateCommandSelection()}else if(e.key==="End"){e.preventDefault();selected=filtered.length-1;updateCommandSelection()}else if(e.key==="Enter"&&filtered[selected])runCommand(filtered[selected])});
commandBackdrop.addEventListener("click",e=>{if(e.target===commandBackdrop)closeCommands()});commandBackdrop.addEventListener("keydown",e=>{if(e.key!=="Tab")return;const items=[commandInput,$("#commandClose")].filter(Boolean);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&(document.activeElement===first||!commandBackdrop.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(document.activeElement===last||!commandBackdrop.contains(document.activeElement))){e.preventDefault();first.focus()}});commandBackdrop.addEventListener("focusin",e=>{if(!commandBackdrop.hidden&&!commandBackdrop.contains(e.target))commandInput.focus()});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openCommands()}if(e.key==="Escape"){if(!modal.hidden)closeProject();if(!commandBackdrop.hidden)closeCommands()}});

/* Interactive AI learning lab — local, deterministic demonstrations. */
const graph={A:["B","C"],B:["D","E"],C:["F","G"],D:[],E:[],F:[],G:[]};
const graphNodes=$$(".graph-node"),visitOrder=$("#visitOrder"),frontierOrder=$("#frontierOrder"),searchExplanation=$("#searchExplanation");
const searchStep=$("#searchStep"),searchRun=$("#searchRun"),searchReset=$("#searchReset"),algorithmButtons=$$(".algorithm-btn");
let searchAlgorithm="bfs",frontier=[],visited=[],activeNode=null,runTimer=null;
function stopSearchRun(){if(runTimer!==null){clearInterval(runTimer);runTimer=null}if(searchRun)searchRun.textContent="Run"}
function resetSearch(){stopSearchRun();frontier=["A"];visited=[];activeNode=null;renderSearch("Start at node A. Choose “Next step” to begin exploring the graph.");}
function renderSearch(message){graphNodes.forEach(node=>{const name=node.dataset.node;node.classList.toggle("is-start",name==="A");node.classList.toggle("is-visited",visited.includes(name));node.classList.toggle("is-current",name===activeNode)});visitOrder.textContent=visited.length?visited.join(" → "):"—";frontierOrder.textContent=frontier.length?frontier.join(" · "):"Empty";searchExplanation.textContent=message;searchStep.disabled=frontier.length===0;searchRun.disabled=frontier.length===0&&!runTimer; }
function searchOneStep(){if(!frontier.length){stopSearchRun();return false}const node=searchAlgorithm==="bfs"?frontier.shift():frontier.pop();if(visited.includes(node))return Boolean(frontier.length);visited.push(node);const neighbours=graph[node].filter(next=>!visited.includes(next)&&!frontier.includes(next));if(searchAlgorithm==="bfs")frontier.push(...neighbours);else frontier.push(...neighbours.reverse());activeNode=node;const detail=neighbours.length?"Added "+neighbours.join(", ")+" to the frontier.": "No new neighbours; continue with the remaining frontier.";renderSearch("Visited "+node+". "+detail);if(!frontier.length){searchExplanation.textContent+=" Search complete.";stopSearchRun()}return Boolean(frontier.length)}
algorithmButtons.forEach(button=>button.addEventListener("click",()=>{searchAlgorithm=button.dataset.algorithm;algorithmButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});resetSearch();searchExplanation.textContent=searchAlgorithm==="bfs"?"Breadth-first search explores neighbours level by level. Start at A.":"Depth-first search follows one branch as far as it can before backtracking. Start at A."}));
searchStep.addEventListener("click",()=>{stopSearchRun();searchOneStep()});searchReset.addEventListener("click",resetSearch);searchRun.addEventListener("click",()=>{if(runTimer!==null){stopSearchRun();return}if(!frontier.length)resetSearch();searchRun.textContent="Pause";searchOneStep();if(frontier.length)runTimer=setInterval(()=>{if(!searchOneStep())stopSearchRun()},850)});resetSearch();
const quizData=[
{q:"Which search strategy explores the shallowest unvisited nodes first?",a:["Depth-first search","Breadth-first search","Hill climbing"],correct:1,why:"BFS explores the graph level by level, so it visits all nearer nodes before deeper ones."},
{q:"What does a heuristic help an informed search algorithm estimate?",a:["The likely cost or distance to a goal","The number of programming languages installed","The exact answer in every problem"],correct:0,why:"A heuristic estimates how close a state is to the goal and can guide search more efficiently."},
{q:"Which data structure is typically used by breadth-first search?",a:["Stack","Queue","Hash of source code"],correct:1,why:"A queue is first-in, first-out, which preserves BFS's level-by-level exploration."}
];
let quizIndex=0,quizScore=0,quizAnswered=0,quizLocked=false;
const quizQuestion=$("#quizQuestion"),quizOptions=$("#quizOptions"),quizFeedback=$("#quizFeedback"),quizProgress=$("#quizProgress"),quizProgressBar=$("#quizProgressBar"),quizScoreLabel=$("#quizScore"),quizNext=$("#quizNext");
function renderQuiz(){const item=quizData[quizIndex];quizLocked=false;quizQuestion.textContent=item.q;quizProgress.textContent="QUESTION "+(quizIndex+1)+" / "+quizData.length;quizProgressBar.style.width=((quizIndex+1)/quizData.length*100)+"%";quizFeedback.textContent="Choose an answer to check your understanding.";quizNext.disabled=true;quizNext.textContent=quizIndex===quizData.length-1?"Restart quiz ↻":"Next question →";[...quizOptions.children].forEach((button,index)=>{button.textContent=item.a[index];button.disabled=false;button.classList.remove("correct","incorrect");button.setAttribute("aria-pressed","false")});quizScoreLabel.textContent="Score: "+quizScore+" / "+quizAnswered}
quizOptions.addEventListener("click",event=>{const button=event.target.closest("[data-answer]");if(!button||quizLocked)return;quizLocked=true;const item=quizData[quizIndex],choice=Number(button.dataset.answer),correct=choice===item.correct;quizAnswered++;if(correct)quizScore++;[...quizOptions.children].forEach((option,index)=>{option.disabled=true;if(index===item.correct)option.classList.add("correct");else if(index===choice)option.classList.add("incorrect")});button.setAttribute("aria-pressed","true");quizFeedback.textContent=(correct?"Correct. ":"Not quite. ")+item.why;quizScoreLabel.textContent="Score: "+quizScore+" / "+quizAnswered;quizNext.disabled=false});
quizNext.addEventListener("click",()=>{if(quizIndex===quizData.length-1){quizIndex=0;quizScore=0;quizAnswered=0}else quizIndex++;renderQuiz()});renderQuiz();


/* Decision Studio: transparent, browser-local learning models. */
const fixedCost=$("#fixedCost"),sellingPrice=$("#sellingPrice"),variableCost=$("#variableCost");
const money=n=>"PKR "+Math.round(n).toLocaleString("en-PK");
function updateBreakEven(){const fixed=Number(fixedCost.value),price=Number(sellingPrice.value),variable=Number(variableCost.value),margin=price-variable;$("#fixedCostValue").textContent=money(fixed);$("#sellingPriceValue").textContent=money(price);$("#variableCostValue").textContent=money(variable);if(margin<=0){$("#breakEvenUnits").textContent="Not reachable";$("#breakEvenNote").textContent="Selling price must be higher than variable cost.";$("#breakEvenFormula").textContent="Current contribution per unit is zero or negative.";return}const units=Math.ceil(fixed/margin);$("#breakEvenUnits").textContent=units.toLocaleString("en-PK")+" units";$("#breakEvenNote").textContent="Estimated sales needed to cover fixed costs.";$("#breakEvenFormula").textContent="Contribution per unit: "+money(margin)+" · Break-even = fixed costs ÷ contribution."}
[fixedCost,sellingPrice,variableCost].forEach(input=>input?.addEventListener("input",updateBreakEven));updateBreakEven();
const confidenceScores=[92,86,81,74,68,61,53,42],caseList=$("#caseList"),reviewThreshold=$("#reviewThreshold");
function updateReview(){const threshold=Number(reviewThreshold.value),auto=confidenceScores.filter(score=>score>=threshold).length;$("#thresholdValue").textContent=threshold+"%";$("#autoCount").textContent=auto;$("#humanCount").textContent=confidenceScores.length-auto;caseList.replaceChildren();confidenceScores.forEach((score,index)=>{const row=document.createElement("div");row.className="case-row";const name=document.createElement("span");name.textContent="Case "+String(index+1).padStart(2,"0");const track=document.createElement("i"),bar=document.createElement("b");bar.style.width=score+"%";track.append(bar);const val=document.createElement("strong");val.textContent=score+"%";const status=document.createElement("em");const human=score<threshold;status.textContent=human?"Review":"Auto";status.className=human?"needs-review":"auto-route";row.append(name,track,val,status);caseList.append(row)})}
reviewThreshold?.addEventListener("input",updateReview);updateReview();
const gdSteps=$("#gdSteps");
function updateGradient(){const steps=Number(gdSteps.value),x=4*Math.pow(.64,steps),fx=x*x,cx=300+x*55,cy=260-fx*12;$("#gdStepsValue").textContent=steps+" step"+(steps===1?"":"s");$("#gdPoint").setAttribute("cx",cx.toFixed(1));$("#gdPoint").setAttribute("cy",cy.toFixed(1));$("#gdGuide").setAttribute("d","M"+cx.toFixed(1)+" "+cy.toFixed(1)+" V260 H"+cx.toFixed(1));$("#gdX").textContent=x.toFixed(3);$("#gdFx").textContent=fx.toFixed(3)}
gdSteps?.addEventListener("input",updateGradient);updateGradient();

/* Model Evaluation Workbench: transparent confusion-matrix metrics. */
const evaluationFields=["evalTp","evalFp","evalFn","evalTn"];
function evaluationCounts(){return Object.fromEntries(evaluationFields.map(id=>{const input=$("#"+id);return [id,Math.max(0,Math.min(9999,Math.floor(Number(input?.value)||0)))]}))}
function percentage(numerator,denominator){return denominator>0?numerator/denominator*100:null}
function metricText(value){return value===null?"—":value.toFixed(1)+"%"}
function updateModelEvaluation(){
 const c=evaluationCounts(),tp=c.evalTp,fp=c.evalFp,fn=c.evalFn,tn=c.evalTn,total=tp+fp+fn+tn;
 const precision=percentage(tp,tp+fp),recall=percentage(tp,tp+fn),specificity=percentage(tn,tn+fp),accuracy=percentage(tp+tn,total);
 const f1=precision===null||recall===null?null:(precision+recall)>0?2*precision*recall/(precision+recall):0;
 const values={evalAccuracy:accuracy,evalPrecision:precision,evalRecall:recall,evalF1:f1,evalSpecificity:specificity};
 Object.entries(values).forEach(([id,value])=>{const node=$("#"+id);if(node)node.textContent=metricText(value)});
 [["matrixTp",tp],["matrixFp",fp],["matrixFn",fn],["matrixTn",tn]].forEach(([id,value])=>{const node=$("#"+id);if(node)node.textContent=value.toLocaleString("en-PK")});
 const note=$("#evaluationNote");
 if(note){if(!total)note.textContent="Enter at least one test example to calculate metrics.";
 else if(tp+fn===0)note.textContent="No actual positive examples are present. Recall and F1 cannot be interpreted until the test set includes positive cases.";
 else if(tp+fp===0)note.textContent="The model predicted no positive cases. Precision is undefined; inspect the decision threshold and class distribution.";
 else if((tp+fn)/total<.1)note.textContent="Positive cases are rare in this example. Accuracy alone can be misleading; review precision, recall, and the class balance.";
 else note.textContent="Metrics updated from the counts above. Evaluate on a separate, representative test set—not the data used to train or tune the model."}
 return {tp,fp,fn,tn,total,accuracy,precision,recall,f1,specificity};
}
function modelEvaluationSummary(){
 const m=updateModelEvaluation(),format=value=>value===null?"Not defined":metricText(value);
 return ["Model evaluation snapshot","True positives: "+m.tp,"False positives: "+m.fp,"False negatives: "+m.fn,"True negatives: "+m.tn,"Accuracy: "+format(m.accuracy),"Precision: "+format(m.precision),"Recall: "+format(m.recall),"F1 score: "+format(m.f1),"Specificity: "+format(m.specificity),"Illustrative counts only. Use a separate, representative test set."].join("\n");
}
evaluationFields.forEach(id=>$("#"+id)?.addEventListener("input",updateModelEvaluation));
$("#copyEvaluation")?.addEventListener("click",async()=>{const value=modelEvaluationSummary();try{await navigator.clipboard.writeText(value);showToast("Evaluation summary copied")}catch{const area=document.createElement("textarea");area.value=value;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();try{document.execCommand("copy");showToast("Evaluation summary copied")}catch{showToast("Copy is unavailable in this browser")}area.remove()}});
updateModelEvaluation();


/* Learning Hub: flashcards, study plan generation and pathway navigation. */
const flashDecks={
ai:[["What is a heuristic in informed search?","A heuristic estimates the remaining cost or distance from a state to a goal."],["What is an intelligent agent?","An agent perceives its environment and takes actions to achieve a goal."],["What is the purpose of a training set?","It provides examples from which a machine-learning model learns patterns."],["What is overfitting?","When a model fits training data too closely and performs poorly on new data."]],
dsa:[["What is a stack?","A last-in, first-out (LIFO) data structure."],["What is a queue?","A first-in, first-out (FIFO) data structure."],["What is the average time complexity of binary search?","O(log n), when the data is sorted and random access is available."],["What is a tree?","A hierarchical data structure made of nodes connected by edges."]],
math:[["What does a derivative represent?","The instantaneous rate of change of a function."],["What is a vector?","A quantity represented by components, often describing magnitude and direction."],["What does a probability value represent?","A value from 0 to 1 expressing how likely an event is under a probability model."],["What is a gradient?","A vector of partial derivatives that points in the direction of steepest increase."]]
};
let flashIndex=0,flashKnown=new Set(),flashDeck="ai";
function renderFlash(){const deck=flashDecks[flashDeck],card=deck[flashIndex];$("#flashCount").textContent="CARD "+(flashIndex+1)+" / "+deck.length;$("#flashQuestion").textContent=card[0];$("#flashAnswer").textContent=card[1];$("#flashAnswer").hidden=true;$("#flashReveal").textContent="Reveal answer";$("#flashPrev").disabled=flashIndex===0;$("#flashNext").textContent=flashIndex===deck.length-1?"Restart deck ↻":"Next card →";$("#flashProgressText").textContent=flashKnown.size+" of "+deck.length+" reviewed";$("#flashProgressBar").style.width=(flashKnown.size/deck.length*100)+"%"}
$("#flashDeck")?.addEventListener("change",e=>{flashDeck=e.target.value;flashIndex=0;flashKnown=new Set();renderFlash()});
$("#flashReveal")?.addEventListener("click",()=>{const answer=$("#flashAnswer"),show=answer.hidden;answer.hidden=!show;$("#flashReveal").textContent=show?"Hide answer":"Reveal answer";if(show)flashKnown.add(flashIndex);renderFlashProgress()});
function renderFlashProgress(){$("#flashProgressText").textContent=flashKnown.size+" of "+flashDecks[flashDeck].length+" reviewed";$("#flashProgressBar").style.width=(flashKnown.size/flashDecks[flashDeck].length*100)+"%"}
$("#flashPrev")?.addEventListener("click",()=>{flashIndex=Math.max(0,flashIndex-1);renderFlash()});
$("#flashNext")?.addEventListener("click",()=>{flashIndex=flashIndex===flashDecks[flashDeck].length-1?0:flashIndex+1;renderFlash()});renderFlash();
const planTemplates={
search:["Review problem formulation: states, actions, goal test and path cost.","Trace BFS and DFS on a small graph; compare frontier order.","Work through uniform-cost search and path costs.","Study heuristics and trace greedy best-first search.","Compare A* with an uninformed search; write a short reflection."],
dsa:["Review arrays, linked lists and their operations.","Trace stack and queue operations by hand.","Practise tree traversals and binary-search-tree operations.","Compare linear and binary search; analyse complexity.","Solve mixed problems and explain time complexity."],
math:["Review vectors, matrices and matrix operations.","Practise derivatives and partial derivatives.","Review probability rules and conditional probability.","Explore gradients and the intuition behind optimization.","Solve mixed problems and summarize key formulas."],
web:["Review semantic HTML and accessible page structure.","Practise responsive layouts with CSS Grid and Flexbox.","Build small interactions with JavaScript DOM events.","Review Git commits, branches and deployment basics.","Polish a small responsive page and test keyboard navigation."]
};
let currentPlan="";
function buildPlan(){const topic=$("#planTopic").value,hours=Number($("#planHours").value),names=["Day 1 · Understand","Day 2 · Practise","Day 3 · Trace & explain","Day 4 · Apply","Day 5 · Review"];const plan=planTemplates[topic].map((task,index)=>({day:names[index],task:task+" ("+hours+" min)"}));currentPlan="Five-day study plan · "+hours+" minutes per day\n"+plan.map(item=>item.day+"\n"+item.task).join("\n\n");const list=$("#studyPlan");list.replaceChildren();plan.forEach(item=>{const row=document.createElement("div");row.className="plan-day";const day=document.createElement("strong"),task=document.createElement("span");day.textContent=item.day;task.textContent=item.task;row.append(day,task);list.append(row)});$("#copyPlan").disabled=false}
$("#generatePlan")?.addEventListener("click",buildPlan);
$("#copyPlan")?.addEventListener("click",async()=>{if(!currentPlan)return;try{await navigator.clipboard.writeText(currentPlan);showToast("Study plan copied")}catch{const area=document.createElement("textarea");area.value=currentPlan;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();try{document.execCommand("copy");showToast("Study plan copied")}catch{showToast("Copy is unavailable in this browser")}area.remove()}});
const careerPaths={
ai:{title:"AI Engineer",steps:["Programming, Python and problem-solving","Linear algebra, probability and statistics","Data handling, machine learning and model evaluation","Build, test and document responsible AI applications"]},
data:{title:"Data Scientist",steps:["Programming and data handling with Python","Statistics, probability and exploratory analysis","SQL, data visualization and clear communication","Build end-to-end analysis projects using real datasets"]},
software:{title:"Software Engineer",steps:["Programming fundamentals, OOP and data structures","Algorithms, debugging and version control","Web/API development, databases and testing","Build maintainable applications and document engineering decisions"]}
};
$$(".career-option").forEach(button=>button.addEventListener("click",()=>{const path=careerPaths[button.dataset.career];$$(".career-option").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});const panel=$("#careerRoadmap");panel.replaceChildren();const label=document.createElement("span");label.className="roadmap-label";label.textContent="FOUNDATION ROADMAP";const title=document.createElement("h4");title.textContent=path.title;const list=document.createElement("ol");path.steps.forEach(step=>{const li=document.createElement("li");li.textContent=step;list.append(li)});panel.append(label,title,list)}));


/* Interactive feature-space concept explorer */
const featureConcepts={
classification:{title:"Classification",description:"A decision boundary separates examples into predicted classes using their feature values."},
clustering:{title:"Clustering",description:"An unsupervised method groups nearby examples by similarity without relying on predefined class labels."},
optimization:{title:"Optimization",description:"A learning process adjusts model parameters to reduce an objective such as prediction error."}
};
const featureStage=$(".feature-space-stage");
const featureCanvas=$("#featureWebGL");
let featureGL=null,featureProgram=null,featureBuffers=null,featureWebglReady=false;
function initFeatureWebGL(){
 if(!featureCanvas||!featureStage)return;
 try{
  const gl=featureCanvas.getContext("webgl",{alpha:true,antialias:true,powerPreference:"low-power"});
  if(!gl)return;
  const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));return shader};
  const vertex=compile(gl.VERTEX_SHADER,"attribute vec3 aPosition;attribute vec3 aColor;uniform float uRx;uniform float uRy;uniform float uAspect;varying vec3 vColor;void main(){float cx=cos(uRx),sx=sin(uRx),cy=cos(uRy),sy=sin(uRy);vec3 p=vec3(aPosition.x,aPosition.y*cx-aPosition.z*sx,aPosition.y*sx+aPosition.z*cx);p=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);float depth=3.2-p.z;gl_Position=vec4(p.x/(depth*uAspect),p.y/depth,0.0,1.0);gl_PointSize=9.0;vColor=aColor;}");
  const fragment=compile(gl.FRAGMENT_SHADER,"precision mediump float;varying vec3 vColor;void main(){vec2 p=gl_PointCoord-vec2(0.5);if(dot(p,p)>0.25)discard;gl_FragColor=vec4(vColor,0.96);}");
  const program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
  featureGL=gl;featureProgram=program;featureBuffers=gl.createBuffer();featureWebglReady=true;featureStage.classList.add("webgl-ready");drawFeatureWebGL();
  if(window.ResizeObserver){new ResizeObserver(drawFeatureWebGL).observe(featureStage)}
 }catch(error){featureWebglReady=false;featureGL=null;featureStage.classList.remove("webgl-ready")}
}
function featureDataset(mode){
 const points=[],colors=[];
 const add=(x,y,z,color)=>{points.push(x,y,z);colors.push(...color)};
 const cyan=[0.35,0.86,0.91],violet=[0.68,0.56,1],gold=[1,0.72,0.34];
 if(mode==="classification"){
  for(let i=0;i<12;i++){const a=i*2.399;add(-.48+Math.cos(a)*(.12+(i%3)*.035),-.15+Math.sin(a)*(.16+(i%4)*.025),-.22+(i%5)*.09,cyan);add(.48+Math.cos(a+.4)*(.12+(i%3)*.035),.15+Math.sin(a+.4)*(.16+(i%4)*.025),.18-(i%5)*.08,violet)}
 }else if(mode==="clustering"){
  for(let i=0;i<24;i++){const group=i%3,angle=i*2.17,r=.12+(i%4)*.035,cx=[-.52,.48,.05][group],cy=[.32,.28,-.42][group],color=[cyan,violet,gold][group];add(cx+Math.cos(angle)*r,cy+Math.sin(angle)*r,(i%5-2)*.10,color)}
 }else{
  for(let i=0;i<22;i++){const x=-.82+i*.078,y=.62*(x*x)-.36;add(x,y,Math.sin(i*.48)*.12,gold)}
  for(let i=0;i<5;i++)add(-.68+i*.34,.5-i*.22,.22-i*.1,cyan);
 }
 return {points:new Float32Array(points),colors:new Float32Array(colors)};
}
function drawFeatureWebGL(){
 if(!featureWebglReady||!featureGL)return;
 const gl=featureGL,rect=featureStage.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2),w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
 if(featureCanvas.width!==w||featureCanvas.height!==h){featureCanvas.width=w;featureCanvas.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(.035,.055,.095,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 const data=featureDataset(featureStage.dataset.featureScene||"classification"),packed=new Float32Array(data.points.length/3*6);
 for(let i=0,j=0;i<data.points.length;i+=3,j+=6){packed[j]=data.points[i];packed[j+1]=data.points[i+1];packed[j+2]=data.points[i+2];packed[j+3]=data.colors[i];packed[j+4]=data.colors[i+1];packed[j+5]=data.colors[i+2]}
 gl.useProgram(featureProgram);gl.bindBuffer(gl.ARRAY_BUFFER,featureBuffers);gl.bufferData(gl.ARRAY_BUFFER,packed,gl.DYNAMIC_DRAW);
 const stride=6*4,pos=gl.getAttribLocation(featureProgram,"aPosition"),col=gl.getAttribLocation(featureProgram,"aColor");gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,stride,0);gl.enableVertexAttribArray(col);gl.vertexAttribPointer(col,3,gl.FLOAT,false,stride,12);
 const rx=(parseFloat(featureStage.style.getPropertyValue("--tilt-x"))||-4)*Math.PI/180,ry=(parseFloat(featureStage.style.getPropertyValue("--tilt-y"))||-8)*Math.PI/180;
 gl.uniform1f(gl.getUniformLocation(featureProgram,"uRx"),rx);gl.uniform1f(gl.getUniformLocation(featureProgram,"uRy"),ry);gl.uniform1f(gl.getUniformLocation(featureProgram,"uAspect"),w/h);gl.drawArrays(gl.POINTS,0,packed.length/6);
}
function scheduleFeatureWebGL(){
 if(!featureStage)return;
 if(!("IntersectionObserver"in window)){initFeatureWebGL();return}
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();initFeatureWebGL()}
 },{rootMargin:"160px 0px"});
 observer.observe(featureStage);
}
scheduleFeatureWebGL();
function setFeatureTilt(x=0,y=0){
 if(!featureStage)return;
 const tiltX=Math.max(-12,Math.min(12,x)),tiltY=Math.max(-14,Math.min(14,y));
 featureStage.style.setProperty("--tilt-x",tiltX.toFixed(1)+"deg");
 featureStage.style.setProperty("--tilt-y",tiltY.toFixed(1)+"deg");
 drawFeatureWebGL();
}
if(featureStage&&!reduced){
 featureStage.addEventListener("pointermove",event=>{
  if(event.pointerType!=="mouse")return;
  const rect=featureStage.getBoundingClientRect();
  setFeatureTilt(((event.clientY-rect.top)/rect.height-.5)*-20,((event.clientX-rect.left)/rect.width-.5)*24);
 });
 featureStage.addEventListener("pointerleave",()=>setFeatureTilt());
 featureStage.addEventListener("keydown",event=>{
  const x=parseFloat(featureStage.style.getPropertyValue("--tilt-x"))||0;
  const y=parseFloat(featureStage.style.getPropertyValue("--tilt-y"))||0;
  const step=2;
  if(event.key==="ArrowUp"){event.preventDefault();setFeatureTilt(x-step,y)}
  else if(event.key==="ArrowDown"){event.preventDefault();setFeatureTilt(x+step,y)}
  else if(event.key==="ArrowLeft"){event.preventDefault();setFeatureTilt(x,y-step)}
  else if(event.key==="ArrowRight"){event.preventDefault();setFeatureTilt(x,y+step)}
  else if(event.key==="Home"){event.preventDefault();setFeatureTilt()}
 });
}
$$(".feature-mode").forEach(button=>button.addEventListener("click",()=>{
 const mode=button.dataset.featureMode,concept=featureConcepts[mode];
 if(!concept)return;
 $$(".feature-mode").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});
 if(featureStage)featureStage.dataset.featureScene=mode;
 const title=$("#featureTitle"),description=$("#featureDescription");
 if(title)title.textContent=concept.title;
 drawFeatureWebGL();
 if(description)description.textContent=concept.description;
}));


/* Project Blueprint Builder: transparent local planning templates. */
const blueprintForm=$("#blueprintForm");
let latestBlueprint="";
const blueprintTemplates={
 ai:{stack:["Python","scikit-learn","Jupyter","Pandas"],features:["Define one focused prediction or classification task.","Use a documented dataset with permission to use it.","Build a baseline and compare one improved model.","Explain predictions, limits, and human-review needs."],checks:["Use a held-out test set and suitable metrics.","Compare against a simple baseline.","Document data source, limitations, and possible bias."]},
 web:{stack:["HTML / CSS / JavaScript","React (if needed)","Supabase or local storage","Git + GitHub"],features:["Map one clear user journey and essential screens.","Add validation and helpful empty/error states.","Store only data required for the core workflow.","Test the main journey on mobile and desktop."],checks:["Complete the main task without guidance.","Test keyboard access and narrow screens.","Check validation, loading, empty, and error states."]},
 data:{stack:["Python","Pandas","Jupyter Notebook","Matplotlib"],features:["Choose a specific question the data can answer.","Inspect, clean, and document the dataset.","Build useful summaries or visualizations.","Explain findings without claiming unsupported causation."],checks:["Check missing values and data quality.","Validate calculations and chart labels.","State sample limitations and avoid overgeneralization."]},
 automation:{stack:["Python","CSV / JSON","Simple interface or scheduler","Git + GitHub"],features:["Map the repetitive task and manual steps.","Automate one safe, repeatable workflow first.","Add input checks, logs, and failure messages.","Keep a manual review step for important actions."],checks:["Compare output with checked examples.","Test invalid inputs and interrupted runs.","Measure time saved without hiding failures."]}
};
function createBlueprint(event){
 event.preventDefault();
 const idea=String($("#blueprintIdea")?.value||"").trim().replace(/\s+/g," ");
 const domain=$("#blueprintDomain").value,level=$("#blueprintLevel").value,weeks=Number($("#blueprintTime").value);
 if(!idea){$("#blueprintIdea").focus();return}
 const config=blueprintTemplates[domain]||blueprintTemplates.web;
 const title=idea.split(/[.!?]/)[0].split(" ").slice(0,7).join(" ").replace(/^./,c=>c.toUpperCase());
 const scope=level==="beginner"?"Keep the first release small: one user type, one core task, and one working end-to-end flow.":level==="intermediate"?"Build a reliable core flow, then add one measurable improvement and automated checks.":"Define a baseline architecture, test assumptions early, and reserve time for reliability and evaluation.";
 const milestones=["Week 1: clarify the user, problem, success criteria, and permitted inputs.","Week "+Math.max(1,Math.ceil(weeks*.25))+": build and test the smallest end-to-end prototype.","Week "+Math.max(2,Math.ceil(weeks*.65))+": improve the workflow, validate edge cases, and collect feedback.","Week "+weeks+": document decisions, limitations, setup steps, and a short demo."];
 const addList=(selector,items)=>{const list=$(selector);list.replaceChildren();items.forEach(value=>{const li=document.createElement("li");li.textContent=value;list.append(li)})};
 $("#blueprintName").textContent=title+" — Project Blueprint";
 $("#blueprintSummary").textContent=weeks+"-week "+({ai:"AI",web:"web application",data:"data analytics",automation:"automation"}[domain])+" project · "+level+" scope. "+scope;
 $("#blueprintProblem").textContent="The idea is to help a clearly defined user with: "+idea+". Confirm who experiences this problem, how they solve it today, and what a useful improvement would look like.";
 addList("#blueprintMvp",config.features);addList("#blueprintMilestones",milestones);addList("#blueprintEvaluation",config.checks);
 const stack=$("#blueprintStack");stack.replaceChildren();config.stack.forEach(tool=>{const span=document.createElement("span");span.textContent=tool;stack.append(span)});
 latestBlueprint=[title+" — Project Blueprint",weeks+"-week plan | "+domain+" | "+level,"Idea: "+idea,"Scope: "+scope,"Problem:",$("#blueprintProblem").textContent,"MVP:",...config.features.map(x=>"- "+x),"Toolkit:",config.stack.join(", "),"Milestones:",...milestones.map(x=>"- "+x),"Evaluation:",...config.checks.map(x=>"- "+x),"Reminder: verify data rights, privacy, and technical feasibility."].join("\n\n");
 $(".blueprint-empty").hidden=true;$("#blueprintResult").hidden=false;$("#blueprintOutputTitle").textContent="Your project blueprint is ready.";
}
blueprintForm?.addEventListener("submit",createBlueprint);
$("#blueprintCopy")?.addEventListener("click",async()=>{if(!latestBlueprint)return;try{await navigator.clipboard.writeText(latestBlueprint);showToast("Project blueprint copied")}catch{showToast("Clipboard is unavailable in this browser")}});
$("#blueprintExport")?.addEventListener("click",()=>{if(!latestBlueprint)return;const blob=new Blob([latestBlueprint],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="project-blueprint.txt";a.click();URL.revokeObjectURL(url);showToast("Blueprint exported")});

/* Portfolio Guide: curated local Q&A, with session-only searchable conversation history. */
const guideAnswers=[
{mode:"profile",keys:["who","about","background","study","university","bzu","semester","education"],title:"About Ali",answer:"I'm Muhammad Ali Abid, a BS Artificial Intelligence student at Bahauddin Zakariya University in Multan (2025–2029). I'm building foundations in programming, data structures, algorithms, databases, mathematics and AI. My approach is to learn concepts, practise them, and turn them into useful projects."},
{mode:"projects",keys:["ali hub","workspace","personal","cloud","supabase"],title:"ALI HUB",answer:"ALI HUB is my main personal build: a digital workspace for books, knowledge notes, documents, quizzes, assignments, websites, repositories, projects, reminders, calendar and an AI assistant. It uses React, Vite and Supabase, with a Gemini-powered assistant. The live product and source repository are linked in the Projects section."},
{mode:"projects",keys:["cpp","c++","programming","repository"],title:"C++ Programming",answer:"My C++ repository is a topic-organized record of programming practice and coursework. It covers fundamentals, object-oriented programming, data structures, algorithms and problem-solving exercises."},
{mode:"projects",keys:["bus","reservation"],title:"Bus Reservation System",answer:"The Bus Reservation System is academic C++ coursework exploring a basic reservation workflow, bus information, seat availability and booking-related operations. It is presented as coursework; a public source repository is not currently linked."},
{mode:"projects",keys:["inventory","management"],title:"Inventory Management System",answer:"The Inventory Management System is academic C++ coursework focused on product records, inventory operations and structured data handling. It is presented as coursework; a public source repository is not currently linked."},
{mode:"projects",keys:["bzu ai","assistant prototype","student assistant"],title:"BZU AI Assistant",answer:"BZU AI Assistant is an AI Studio prototype exploring a conversational student assistant. The concept prioritizes grounding university-specific answers in verified sources rather than guessing."},
{mode:"learning",keys:["learn","learning","toolkit","skills","study","currently"],title:"Current learning",answer:"My current learning focus includes C++ and OOP, data structures, algorithms and search, AI foundations, databases, mathematics, and web development. I use small projects and interactive experiments to strengthen understanding."},
{mode:"learning",keys:["career","path","future","goal","ai engineer","data scientist"],title:"Possible pathways",answer:"I'm exploring applied AI and software development. The Career Navigator on this page outlines foundation-building paths for AI engineering, data science and software engineering. These are learning directions, not claims of professional experience."},
{mode:"profile",keys:["contact","email","linkedin","github","connect"],title:"Connect",answer:"You can reach me through the email and LinkedIn links in the Contact section. My GitHub profile is github.com/ali-abid-ai, where my public learning repositories and projects are available."},
{mode:"learning",keys:["ai lab","bfs","dfs","search","quiz","decision","gradient","break-even","break even"],title:"Interactive learning demos",answer:"The Interactive AI Lab lets you step through BFS and DFS and test AI fundamentals. The Decision Studio includes an illustrative break-even calculator, a confidence-threshold simulation for human review, and a gradient-descent visualizer. These are educational browser demos, not production AI or financial tools."}
];
let guideMode="profile",guideConversations=[],activeGuideId=null;
const guideMessages=$("#guideMessages"),guideInput=$("#guideInput"),guideHistory=$("#guideHistory");
guideAnswers.push(
{mode:"projects",keys:["architecture","system map","how is ali hub built","technical design"],title:"Project architecture",answer:"The Engineering Evidence section includes component maps for ALI HUB, the BZU AI Assistant prototype, and the C++ practice workflow. ALI HUB's map reflects its React/Vite interface, Supabase authentication, PostgreSQL records with row-level security, private storage, server-side Edge Functions, and Gemini integration. The BZU source-grounding layer is marked as planned rather than complete."},
{mode:"projects",keys:["github","repositories","source code","public repos"],title:"Public source code",answer:"The Live GitHub Workbench loads recent public repositories from my GitHub profile when the GitHub API is available. It keeps verified project links available as a fallback if the API is offline or rate-limited."},
{mode:"learning",keys:["self check","readiness","progress snapshot","confidence"],title:"Student self-check",answer:"The Student Self-Check is a private reflection tool. It lets you rate eight learning areas and suggests practical next steps based on the lowest ratings. Its average is self-reported and is not a validated hiring or career-readiness score."}
);
const GUIDE_STORAGE_KEY="portfolio-guide-v1";
const GUIDE_API_URL=location.hostname.endsWith("github.io")?"https://aliaiportfolio.vercel.app/api/guide":location.origin+"/api/guide";
function guideCurrent(){return guideConversations.find(c=>c.id===activeGuideId)}
function guideSave(){try{localStorage.setItem(GUIDE_STORAGE_KEY,JSON.stringify(guideConversations.slice(-10).map(c=>({...c,messages:c.messages.slice(-16)}))))}catch{const status=$("#guideStatus");if(status)status.textContent="Conversation history could not be saved in this browser."}}
function guideLoad(){try{const saved=JSON.parse(localStorage.getItem(GUIDE_STORAGE_KEY)||"[]");if(Array.isArray(saved))guideConversations=saved.filter(c=>c&&typeof c.title==="string"&&Array.isArray(c.messages)).slice(-10)}catch{guideConversations=[]}}
function guideRenderHistory(){const query=$("#guideHistorySearch").value.trim().toLowerCase();guideHistory.replaceChildren();const matches=guideConversations.filter(c=>c.title.toLowerCase().includes(query)||c.messages.some(m=>m.text.toLowerCase().includes(query)));if(!matches.length){const p=document.createElement("p");p.className="guide-history-empty";p.textContent=guideConversations.length?"No matching conversations.":"Your conversations will appear here.";guideHistory.append(p);return}matches.slice().reverse().forEach(c=>{const b=document.createElement("button");b.type="button";b.className="guide-history-item"+(c.id===activeGuideId?" active":"");b.textContent=c.title;b.addEventListener("click",()=>{activeGuideId=c.id;guideRenderConversation();guideRenderHistory()});guideHistory.append(b)})}
function guideRenderConversation(){const convo=guideCurrent();guideMessages.replaceChildren();if(!convo){const welcome=document.createElement("div");welcome.className="guide-welcome";welcome.innerHTML='<span class="guide-avatar">A</span><div><strong>Welcome to the portfolio guide</strong><p>Ask about my background, projects, current learning, or technical interests.</p></div>';guideMessages.append(welcome);$("#guideTitle").textContent="A quick introduction";$("#guideCopy").disabled=true;$("#guideExport").disabled=true;return}$("#guideTitle").textContent=convo.title;convo.messages.forEach(message=>{const item=document.createElement("div");item.className="guide-message "+message.role;const label=document.createElement("small");label.textContent=message.role==="user"?"YOU":"PORTFOLIO GUIDE";const p=document.createElement("p");p.textContent=message.text;item.append(label,p);guideMessages.append(item)});guideMessages.scrollTop=guideMessages.scrollHeight;$("#guideCopy").disabled=false;$("#guideExport").disabled=false}
function guideAnswer(question){const q=question.toLowerCase(),match=guideAnswers.find(item=>(item.mode===guideMode||guideMode==="profile")&&item.keys.some(key=>q.includes(key)))||guideAnswers.find(item=>item.keys.some(key=>q.includes(key)));if(match)return match.answer;return "I don't have a verified answer for that in this portfolio yet. Try asking about my background, ALI HUB, C++ practice, academic projects, current learning, or the interactive demos. You can also explore the matching section directly."}
async function guideAsk(question){const text=String(question||"").trim().slice(0,240);if(!text)return;let convo=guideCurrent();if(!convo){convo={id:String(Date.now())+Math.random().toString(36).slice(2),title:text.length>28?text.slice(0,28)+"…":text,messages:[]};guideConversations.push(convo);activeGuideId=convo.id}const prior=convo.messages.slice(-8).map(m=>({role:m.role,text:m.text}));convo.messages.push({role:"user",text});const send=$("#guideSend"),status=$("#guideStatus");if(send){send.disabled=true;send.textContent="Thinking…"}if(status)status.textContent="Preparing a portfolio-grounded answer…";$("#guideStarters").hidden=true;if(guideInput)guideInput.value="";guideRenderConversation();guideRenderHistory();let answer="",usedAI=false;try{const response=await fetch(GUIDE_API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:text,history:prior}),signal:AbortSignal.timeout(12000)});const payload=await response.json();if(!response.ok)throw new Error(payload.error||"AI service unavailable");answer=String(payload.answer||"").trim();usedAI=Boolean(answer)}catch(error){answer=guideAnswer(text);if(status)status.textContent="Curated fallback used · "+(error?.message||"AI service unavailable");}if(!answer)answer=guideAnswer(text);convo.messages.push({role:"guide",text:answer});guideSave();guideRenderConversation();guideRenderHistory();if(status&&usedAI)status.textContent="AI-powered answer · grounded in published portfolio information.";if(send){send.disabled=false;send.textContent="Send ↗"}}
$$("#guideStarters [data-guide-prompt]").forEach(button=>button.addEventListener("click",()=>guideAsk(button.getAttribute("data-guide-prompt")||"")));$("#guideForm")?.addEventListener("submit",e=>{e.preventDefault();guideAsk(guideInput?.value||"")});
$("#guideNew")?.addEventListener("click",()=>{activeGuideId=null;guideRenderConversation();guideInput.focus();$("#guideStarters").hidden=false});
$("#guideHistorySearch")?.addEventListener("input",guideRenderHistory);
$$(".guide-mode").forEach(button=>button.addEventListener("click",()=>{guideMode=button.dataset.guideMode;$$(".guide-mode").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});$("#guideInput").placeholder="Ask about "+guideMode+"…"}));
guideLoad();guideRenderHistory();guideRenderConversation();

async function guideCopy(){const c=guideCurrent();if(!c)return;const text=c.messages.map(m=>(m.role==="user"?"You":"Guide")+": "+m.text).join("\n\n");try{await navigator.clipboard.writeText(text);showToast("Conversation copied")}catch{showToast("Clipboard is unavailable in this browser")}}
$("#guideCopy")?.addEventListener("click",guideCopy);
$("#guideExport")?.addEventListener("click",()=>{const c=guideCurrent();if(!c)return;const content="Portfolio Guide conversation\n"+c.title+"\n\n"+c.messages.map(m=>(m.role==="user"?"You":"Guide")+": "+m.text).join("\n\n");const blob=new Blob([content],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="portfolio-guide-conversation.txt";a.click();URL.revokeObjectURL(url);showToast("Conversation exported")});
guideRenderHistory();guideRenderConversation();


const architectureCases={
hub:{description:"A component-level view of ALI HUB, based on the published project stack and implementation.",status:"CURRENT BUILD · COMPONENT MAP",note:"Authenticated sessions scope access to records; private files stay in Supabase Storage, while AI requests are handled by a server-side Edge Function. This is a component map, not a network trace.",url:"https://github.com/ali-abid-ai/ali-hub",link:"Inspect source code ↗",nodes:[["01","React + Vite","Browser interface"],["02","Supabase Auth","Signed-in session"],["03","PostgreSQL + RLS","User-scoped records"],["04","Private Storage","Document files"],["05","Edge Functions","Server-side actions"],["06","Gemini API","AI responses"]]},
bzu:{description:"A small view of the current AI Studio prototype. The verified-university-source layer is a future requirement, not a completed integration.",status:"PROTOTYPE · SOURCE GROUNDING NOT YET INTEGRATED",note:"The current public artefact is a conversational prototype. Official BZU sources, retrieval, answer citations, and accuracy evaluation are required before it should be treated as a dependable university information service.",url:"https://ai.studio/apps/6c00df0c-7b63-4ffb-b761-a39b90d84d95",link:"Open prototype ↗",nodes:[["01","Student question","User-provided prompt"],["02","AI Studio","Prototype interface"],["03","Model response","Generated output"],["04","Official sources","Planned grounding layer"],["05","Answer review","Planned verification"]]},
cpp:{description:"A learning workflow for the public C++ practice repository—not a claim that every exercise has automated tests.",status:"LEARNING REPOSITORY · PRACTICE WORKFLOW",note:"The repository records topic-wise practice and coursework. A stronger next step is to add documented examples, edge-case tests, and clear explanations as each topic is completed.",url:"https://github.com/ali-abid-ai/cpp-programming",link:"Inspect C++ repository ↗",nodes:[["01","Problem","Understand the task"],["02","C++ source","Write a focused solution"],["03","Compile","Check build errors"],["04","Run examples","Inspect input and output"],["05","Review","Explain and refine"]]}
};
function renderArchitecture(key){const data=architectureCases[key];if(!data)return;const diagram=$("#architectureDiagram");if(!diagram)return;
 $$(".architecture-choice").forEach(button=>{const active=button.dataset.architecture===key;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active))});
 $("#architectureDescription").textContent=data.description;$("#architectureStatus").textContent=data.status;$("#architectureNote").textContent=data.note;const link=$("#architectureLink");link.href=data.url;link.textContent=data.link;diagram.setAttribute("aria-label",key==="hub"?"ALI HUB component map":key==="bzu"?"BZU AI prototype flow":"C++ practice workflow");diagram.replaceChildren();
 data.nodes.forEach(([number,title,detail])=>{const node=document.createElement("article");node.className="architecture-node";const step=document.createElement("span");step.textContent=number;const heading=document.createElement("strong");heading.textContent=title;const caption=document.createElement("small");caption.textContent=detail;node.append(step,heading,caption);diagram.append(node)});
}
$$(".architecture-choice").forEach(button=>button.addEventListener("click",()=>renderArchitecture(button.dataset.architecture)));renderArchitecture("hub");
const githubFallback=[
{name:"ali-hub",description:"Personal learning and productivity workspace built with React, Vite, and Supabase.",html_url:"https://github.com/ali-abid-ai/ali-hub",language:"JavaScript",updated_at:""},
{name:"cpp-programming",description:"C++ programming practice, data structures, algorithms, and university projects.",html_url:"https://github.com/ali-abid-ai/cpp-programming",language:"C++",updated_at:""},
{name:"ali-ai-portfolio",description:"Source code for this portfolio, its interactive learning tools, and project case studies.",html_url:"https://github.com/ali-abid-ai/ali-ai-portfolio",language:"HTML",updated_at:""}
];
function renderGithubRepos(repositories){const root=$("#githubRepos");if(!root)return;root.replaceChildren();repositories.forEach((repo,index)=>{
 const card=document.createElement("article");card.className="github-repo";const top=document.createElement("div");top.className="github-repo-top";const type=document.createElement("span");type.textContent="PUBLIC REPOSITORY";const count=document.createElement("span");count.textContent=String(index+1).padStart(2,"0");top.append(type,count);
 const title=document.createElement("h4");title.textContent=repo.name;const description=document.createElement("p");description.textContent=repo.description||"Public source repository. Open GitHub to inspect its files and documentation.";
 const meta=document.createElement("div");meta.className="github-repo-meta";const language=document.createElement("span");language.textContent=repo.language||"Source code";const updated=document.createElement("span");updated.textContent=repo.updated_at?"Updated "+new Date(repo.updated_at).toLocaleDateString():"Verified project link";meta.append(language,updated);
 const link=document.createElement("a");link.href=repo.html_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open "+repo.name+" on GitHub ↗";card.append(top,title,description,meta,link);root.append(card);
})}
function setGithubStatus(message){const status=$("#githubStatus");if(status)status.textContent=message}
async function loadGithubRepos(force=false){const button=$("#githubRefresh");if(button)button.disabled=true;let cached=null;try{cached=JSON.parse(localStorage.getItem("portfolio-github-repos-v1")||"null")}catch{}
 const freshCache=cached&&Array.isArray(cached.repositories)&&Date.now()-Number(cached.savedAt||0)<1800000;
 if(!force&&freshCache){renderGithubRepos(cached.repositories);setGithubStatus("Cached GitHub data · "+cached.repositories.length+" public repositories");if(button)button.disabled=false;return}
 if(cached&&Array.isArray(cached.repositories)&&cached.repositories.length){renderGithubRepos(cached.repositories);setGithubStatus("Refreshing cached repository details…")}
 try{const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),7000);let response;try{response=await fetch("https://api.github.com/users/ali-abid-ai/repos?sort=updated&per_page=8",{headers:{Accept:"application/vnd.github+json"},signal:controller.signal,cache:"no-store"})}finally{clearTimeout(timeout)}
  if(!response.ok)throw new Error("GitHub returned HTTP "+response.status);const payload=await response.json();
  const repositories=Array.isArray(payload)?payload.filter(repo=>repo&&!repo.fork&&!repo.archived&&typeof repo.name==="string"&&typeof repo.html_url==="string"&&repo.html_url.startsWith("https://github.com/ali-abid-ai/")).slice(0,6):[];
  if(!repositories.length)throw new Error("No public repositories were returned");const safe=repositories.map(repo=>({name:repo.name,description:String(repo.description||""),html_url:repo.html_url,language:String(repo.language||""),updated_at:String(repo.updated_at||"")}));
  renderGithubRepos(safe);setGithubStatus("Live GitHub data · "+safe.length+" recent public repositories");try{localStorage.setItem("portfolio-github-repos-v1",JSON.stringify({savedAt:Date.now(),repositories:safe}))}catch{}
 }catch(error){if(!cached||!Array.isArray(cached.repositories)||!cached.repositories.length)renderGithubRepos(githubFallback);setGithubStatus("Live GitHub details unavailable · showing verified project links")}finally{if(button)button.disabled=false}
}
let githubLoadStarted=false;
function startGithubLoad(force=false){if(githubLoadStarted&&!force)return;githubLoadStarted=true;loadGithubRepos(force)}
$("#githubRefresh")?.addEventListener("click",()=>startGithubLoad(true));
const githubPanel=$(".github-panel");
if(githubPanel&&"IntersectionObserver"in window){
 const githubObserver=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){githubObserver.disconnect();startGithubLoad()}},{rootMargin:"320px 0px"});
 githubObserver.observe(githubPanel);
}else if(location.hash==="#evidence")startGithubLoad();
const readinessAreas=[
{id:"readinessProgramming",out:"readinessProgrammingValue",name:"Programming foundations",next:"Write a small C++ program, validate its inputs, and explain one edge case."},
{id:"readinessDsa",out:"readinessDsaValue",name:"Data structures & algorithms",next:"Implement one structure or search algorithm and compare its time and space trade-offs."},
{id:"readinessMath",out:"readinessMathValue",name:"Mathematics for AI",next:"Work through one calculus, linear algebra, or probability example and connect it to an AI concept."},
{id:"readinessAi",out:"readinessAiValue",name:"AI foundations",next:"Explain one AI method, its assumptions, evaluation metric, and limitations in your own words."},
{id:"readinessData",out:"readinessDataValue",name:"Data & databases",next:"Design a small relational schema, write a few SQL queries, and test invalid or missing data."},
{id:"readinessEngineering",out:"readinessEngineeringValue",name:"Software engineering",next:"Add a clear README, input validation, and a repeatable test for one project workflow."},
{id:"readinessProjects",out:"readinessProjectsValue",name:"Project evidence",next:"Choose one project and document its problem, your contribution, screenshots or demo, and limitations."},
{id:"readinessCommunication",out:"readinessCommunicationValue",name:"Communication & visibility",next:"Write a concise project explanation with the problem, approach, result, and what you learned."}
];
const readinessLabels=["Not rated","Exploring","Learning","Practising","Applying","Explaining"];
function updateReadiness(save=true){const rated=[];readinessAreas.forEach(area=>{const input=$("#"+area.id),output=$("#"+area.out);if(!input||!output)return;const value=Math.max(0,Math.min(5,Number(input.value)||0));output.textContent=readinessLabels[value];if(value>0)rated.push({area,value})});
 const score=$("#readinessScore"),count=$("#readinessCount"),bar=$("#readinessBar"),meter=$("#readinessMeter"),actions=$("#readinessActions");const average=rated.length?Math.round(rated.reduce((sum,item)=>sum+item.value,0)/rated.length/5*100):0;
 if(score)score.textContent=rated.length?average+"%":"—";if(count)count.textContent=rated.length?rated.length+" of "+readinessAreas.length+" areas rated · average of your self-ratings":"No areas rated yet. Choose a level to begin.";if(bar)bar.style.width=average+"%";meter?.setAttribute("aria-valuenow",String(average));
 if(actions){actions.replaceChildren();const next=rated.filter(item=>item.value<5).sort((a,b)=>a.value-b.value).slice(0,3);if(!rated.length){const li=document.createElement("li");li.textContent="Rate one or more areas to generate practical next steps.";actions.append(li)}else if(!next.length){const li=document.createElement("li");li.textContent="Keep your explanations and project evidence current; revisit these ratings as you learn.";actions.append(li)}else next.forEach(item=>{const li=document.createElement("li"),strong=document.createElement("strong"),p=document.createElement("p");strong.textContent=item.area.name+" · "+readinessLabels[item.value];p.textContent=item.area.next;li.append(strong,p);actions.append(li)})}
 if(save){try{localStorage.setItem("portfolio-readiness-v1",JSON.stringify(Object.fromEntries(readinessAreas.map(area=>[area.id,Number($("#"+area.id)?.value)||0]))))}catch{}}
}
try{const saved=JSON.parse(localStorage.getItem("portfolio-readiness-v1")||"{}");readinessAreas.forEach(area=>{const input=$("#"+area.id),value=Number(saved?.[area.id]);if(input&&Number.isInteger(value)&&value>=0&&value<=5)input.value=String(value)})}catch{}
readinessAreas.forEach(area=>$("#"+area.id)?.addEventListener("input",()=>updateReadiness(true)));
$("#readinessReset")?.addEventListener("click",()=>{readinessAreas.forEach(area=>{const input=$("#"+area.id);if(input)input.value="0"});try{localStorage.removeItem("portfolio-readiness-v1")}catch{}updateReadiness(false);showToast("Self-check ratings reset")});updateReadiness(false);

})();