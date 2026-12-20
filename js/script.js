
// ========================================
// 1. MOBILE MENU
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        menuToggle.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";
    });

    // Menyu havolasi bosilganda yopiladi
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });

    });
}


// ========================================
// 2. SCROLL ANIMATION
// ========================================

const animatedElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .collab-content"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    animatedElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

}


// ========================================
// 3. NAVBAR SCROLL EFFECT
// ========================================

const navbar = document.querySelector(".navbar");

if (navbar) {

    function updateNavbar() {

        if (window.scrollY > 50) {

            navbar.style.background = "rgba(8, 11, 22, 0.95)";
            navbar.style.boxShadow = "0 5px 30px rgba(0,0,0,0.25)";

        } else {

            navbar.style.background = "rgba(8, 11, 22, 0.55)";
            navbar.style.boxShadow = "none";

        }

    }

    window.addEventListener("scroll", updateNavbar);

    updateNavbar();
}


// ========================================
// 4. PROJECT CARD ANIMATION
// ========================================

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-9px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });

});


// ========================================
// 5. LANGUAGE SWITCHER
// ========================================

const languageSelect = document.querySelector(".language-select");

if (languageSelect) {

    languageSelect.addEventListener("change", function () {

        if (this.value) {
            this.form.submit();
        }

    });

}


// ========================================
// 6. ACCESSIBILITY
// ========================================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (prefersReducedMotion.matches) {

    document.documentElement.classList.add("reduce-motion");

}
