const body=document.body;
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
const themeToggle=document.getElementById("themeToggle");
const themeIcon=themeToggle?.querySelector(".theme-icon");
const progress=document.getElementById("scrollProgress");
const backToTop=document.getElementById("backToTop");
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
try{if(localStorage.getItem("portfolio-theme")==="light")body.classList.add("light")}catch{}
function updateThemeControl(){const light=body.classList.contains("light");themeToggle?.setAttribute("aria-label",light?"Switch to dark theme":"Switch to light theme");if(themeIcon)themeIcon.textContent=light?"☾":"☼"}
updateThemeControl();
themeToggle?.addEventListener("click",()=>{body.classList.toggle("light");updateThemeControl();try{localStorage.setItem("portfolio-theme",body.classList.contains("light")?"light":"dark")}catch{}});
document.documentElement.classList.add("js-enabled");
menuToggle?.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
function closeMenu(){navLinks?.classList.remove("open");menuToggle?.setAttribute("aria-expanded","false");menuToggle?.setAttribute("aria-label","Open navigation")}
navLinks?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&navLinks?.classList.contains("open")){closeMenu();menuToggle?.focus()}});
document.addEventListener("click",e=>{if(navLinks?.classList.contains("open")&&!navLinks.contains(e.target)&&!menuToggle?.contains(e.target))closeMenu()});
const roleText=document.getElementById("roleText");
const roles=["AI Engineer","Software Developer","Problem Solver"];
if(roleText&&!reducedMotion){let index=0;window.setInterval(()=>{index=(index+1)%roles.length;roleText.textContent=roles[index]},3000)}
const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window&&!reducedMotion){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item))}else revealItems.forEach(item=>item.classList.add("is-visible"));
const sections=[...document.querySelectorAll("main section[id]")];
const navAnchors=[...navLinks.querySelectorAll('a[href^="#"]')];
function onScroll(){const scrollable=document.documentElement.scrollHeight-window.innerHeight;const pct=scrollable>0?(window.scrollY/scrollable)*100:0;if(progress)progress.style.width=pct+"%";backToTop?.classList.toggle("visible",window.scrollY>500);let active="home";for(const section of sections){if(section.getBoundingClientRect().top<=140)active=section.id}navAnchors.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+active))}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const emailLink=document.getElementById("emailLink");if(emailLink)emailLink.href="mailto:raoa99075@gmail.com";


// Interactive project filters with keyboard-friendly button states.
const filterButtons=[...document.querySelectorAll(".filter-chip")];
const projectCards=[...document.querySelectorAll(".project-card[data-project-type]")];
const filterStatus=document.getElementById("projectFilterStatus");
filterButtons.forEach(button=>button.addEventListener("click",()=>{
  const filter=button.dataset.filter;
  let visible=0;
  projectCards.forEach(card=>{
    const match=filter==="all"||card.dataset.projectType===filter;
    card.classList.toggle("is-filtered-out",!match);
    if(match)visible++;
  });
  filterButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});
  if(filterStatus)filterStatus.textContent=filter==="all"?`Showing all ${visible} projects`:`Showing ${visible} ${filter} project${visible===1?"":"s"}`;
}));
const toast=document.getElementById("siteToast");
let toastTimer;
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}
document.getElementById("copyEmail")?.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText("raoa99075@gmail.com");showToast("Email copied to clipboard")}catch{showToast("Copy unavailable — use the Email me button")}
});
