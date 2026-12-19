
// ================================
// 1. DARK / LIGHT MODE
// ================================

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Oldin tanlangan mavzuni tekshirish
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    body.classList.add("light-theme");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀️";
}

// Mavzuni almashtirish
themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-theme");

    const isLight = body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
    );
});


// ================================
// 2. MOBILE MENU
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Menyudagi havola bosilganda menyuni yopish
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// ================================
// 3. AUTOMATIC YEAR
// ================================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// ================================
// 4. SCROLL ANIMATIONS
// ================================

const animatedElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .project-card, .contact-content"
);

animatedElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity .7s ease, transform .7s ease";
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

animatedElements.forEach(element => {
    observer.observe(element);
});


// ================================
// 5. ACTIVE NAVIGATION
// ================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 130;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach(link => {
        link.style.color =
            link.getAttribute("href") === `#${currentSection}`
                ? "var(--primary)"
                : "";
    });
});

console.log("Shukrullo Developer Portfolio ishga tushdi!");
