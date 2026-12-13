
// Mobile navigation menu

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.setAttribute("aria-expanded", "false");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after selecting a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Close menu when pressing Escape

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// Scroll progress and current navigation section
const progress = document.getElementById('scroll-progress');
const sections = [...document.querySelectorAll('section[id]')];
function updateScroll(){
 const max = document.documentElement.scrollHeight - window.innerHeight;
 progress.style.width = (max > 0 ? Math.min(100,window.scrollY/max*100) : 0) + '%';
 let current = sections[0].id;
 for(const section of sections){if(section.getBoundingClientRect().top <= 150) current = section.id;}
 if(max > 0 && window.scrollY >= max-3) current = sections[sections.length-1].id;
 document.querySelectorAll('.nav-links a').forEach(a=>{const active=a.hash==='#'+current;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
