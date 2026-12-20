
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    // Menu link bosilganda menyuni yopish
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    // Menyudan tashqariga bosilganda yopish
    document.addEventListener("click", event => {

        const clickedInsideMenu =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideMenu) {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =========================================
   2. SCROLL REVEAL ANIMATION
========================================= */

const animatedElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .contact-container"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {

    const observer = new IntersectionObserver((entries, observerInstance) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observerInstance.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    animatedElements.forEach((element, index) => {

        element.classList.add("reveal");

        // Kartalar ketma-ket chiqishi
        if (
            element.classList.contains("skill-card") ||
            element.classList.contains("project-card")
        ) {
            element.style.transitionDelay = `${(index % 4) * 100}ms`;
        }

        observer.observe(element);

    });

}


/* =========================================
   3. NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

function updateNavbar() {

    if (!navbar) return;

    if (window.scrollY > 40) {

        navbar.style.background = "rgba(8, 11, 22, 0.96)";

        navbar.style.boxShadow =
            "0 8px 30px rgba(0, 0, 0, 0.25)";

    } else {

        navbar.style.background = "rgba(8, 11, 22, 0.75)";

        navbar.style.boxShadow = "none";

    }

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


/* =========================================
   4. PROJECT CARD EFFECT
========================================= */

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-9px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/* =========================================
   5. LANGUAGE SELECTOR
========================================= */

// Til almashtirish HTML form ichidagi onchange
// orqali Django set_language manziliga yuboriladi.
// Shu sababli bu yerda ikkinchi submit kerak emas.


/* =========================================
   6. CURRENT YEAR
========================================= */

// Footer matnini JavaScript orqali o‘zgartirmaymiz.
// Chunki uning tarjimasini Django boshqaradi.


/* =========================================
   7. IMAGE LOADING CHECK
========================================= */

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

        console.warn(
            "Rasm yuklanmadi. Fayl manzilini tekshiring:",
            image.getAttribute("src")
        );

    });

});


/* =========================================
   8. CONSOLE MESSAGE
========================================= */

console.log(
    "%cSHUKRULLO PORTFOLIO",
    "color: #a78bfa; font-size: 20px; font-weight: bold;"
);

console.log(
    "%cWelcome to my developer portfolio!",
    "color: #38bdf8; font-size: 12px;"
);
