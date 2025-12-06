// ---------- MOBILE NAV TOGGLE ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    navToggle.classList.toggle("active");
});

// Close nav when clicking a link (mobile)
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.classList.remove("active");
    });
});

// ---------- SMOOTH SCROLL (extra safety for older browsers) ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href").substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// ---------- SCROLL REVEAL ----------
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.18,
    }
);

revealElements.forEach(el => observer.observe(el));

// ---------- INTERACTIVE BACKGROUND (SCROLL + MOUSE) ----------
const bgShapes = document.querySelectorAll(".bg-shape");

let scrollY = 0;
let mouseX = 0;
let mouseY = 0;
let windowCenterX = window.innerWidth / 2;
let windowCenterY = window.innerHeight / 2;

function updateBgShapes() {
    bgShapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.08; // different speed for each shape

        // Scroll parallax
        const yScrollOffset = scrollY * speed * 0.18;
        const xScrollOffset = scrollY * speed * (index % 2 === 0 ? 0.04 : -0.04);

        // Mouse parallax (small movement around center)
        const xFromCenter = (mouseX - windowCenterX) / windowCenterX;
        const yFromCenter = (mouseY - windowCenterY) / windowCenterY;

        const xMouseOffset = xFromCenter * 18 * (index + 1);
        const yMouseOffset = yFromCenter * 12 * (index + 1);

        const finalX = xScrollOffset + xMouseOffset;
        const finalY = yScrollOffset + yMouseOffset;

        shape.style.transform = `translate3d(${finalX}px, ${finalY}px, 0)`;
    });
}

window.addEventListener("scroll", () => {
    scrollY = window.scrollY || window.pageYOffset;
    updateBgShapes();
});

window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    updateBgShapes();
});

window.addEventListener("resize", () => {
    windowCenterX = window.innerWidth / 2;
    windowCenterY = window.innerHeight / 2;
});

// Initial call
updateBgShapes();

// ---------- BACK TO TOP ----------
const backToTopBtn = document.getElementById("backToTop");

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- DYNAMIC YEAR ----------
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();
