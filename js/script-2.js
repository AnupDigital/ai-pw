/* ======================
 MOBILE MENU TOGGLE
======================*/

const body=document.body;
const menuToggle=document.getElementById("menuToggle");

menuToggle.addEventListener("click",()=>{
body.classList.toggle("menu-open");
});


/* ======================
 SUBMENU TOGGLE
======================*/

document.querySelectorAll(".submenu-toggle")
.forEach(btn=>{
btn.addEventListener("click",()=>{
btn.nextElementSibling.classList.toggle("open");
});
});


// Dummy Services
const services=[
"Web Design",
"SEO Optimization",
"App Development",
"Consulting",
"Marketing",
"Brand Strategy"
];

const servicesGrid=document.getElementById("servicesGrid");

services.forEach(s=>{
servicesGrid.innerHTML+=`
<div class="card">
<h3>${s}</h3>
<p>Professional dummy service description.</p>
</div>`;
});

// Dummy Blog
const blogGrid=document.getElementById("blogGrid");

for(let i=1;i<=6;i++){
blogGrid.innerHTML+=`
<article class="card">
<h3>Article ${i}</h3>
<p>SEO and AI friendly article preview text.</p>
</article>`;
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
anchor.addEventListener("click",function(e){
e.preventDefault();
document.querySelector(this.getAttribute("href"))
.scrollIntoView({behavior:"smooth"});
});
});

// PWA Service Worker
if("serviceWorker" in navigator){
navigator.serviceWorker.register("service-worker.js");
}

/* ===============================
   FAQ ACCORDION
=================================*/

document.querySelectorAll(".faq article")
.forEach(item=>{
item.addEventListener("click",()=>{
item.classList.toggle("active");
});
});


/* ===============================
   AI SECTION VISIBILITY OBSERVER
   (Boost perceived performance)
=================================*/

const observer = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("visible");
}
});
},{threshold:0.2});

document.querySelectorAll(
".ai-summary, .entities, .faq"
).forEach(el=>observer.observe(el));


/* ===============================
   ACTIVE NAV HIGHLIGHT
=================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".menu a");

window.addEventListener("scroll",()=>{
let current="";

sections.forEach(section=>{
const top=section.offsetTop-120;
if(pageYOffset>=top){
current=section.getAttribute("id");
}
});

navLinks.forEach(a=>{
a.classList.remove("active");
if(a.getAttribute("href")==="#"+current){
a.classList.add("active");
}
});
});

/* =========================
   SMOOTH SECTION NAVIGATION
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
anchor.addEventListener("click",function(e){
const target=document.querySelector(this.getAttribute("href"));
if(target){
e.preventDefault();
target.scrollIntoView({
behavior:"smooth"
});
}
});
});


/* =========================
   CTA CLICK TRACKING
   (AI behavior signal)
========================= */

document.querySelectorAll(".btn").forEach(btn=>{
btn.addEventListener("click",()=>{
console.log("CTA clicked");
});
});


/* =========================
   TRUST SIGNAL ANIMATION
========================= */

const observers=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";
}
});
},{threshold:0.2});

document.querySelectorAll(".trust-signals div").forEach(el=>{
el.style.opacity="0";
el.style.transform="translateY(20px)";
el.style.transition="0.6s";
observers.observe(el);
});