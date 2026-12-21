
/* =========================================
   PREMIUM PORTFOLIO JAVASCRIPT
   Stable Buttons Edition
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. ELEMENTLARNI TANLASH
    const header = document.querySelector(".site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");


    // 2. NAVBAR SCROLL EFFEKTI
    function handleHeaderScroll() {
        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 40);
    }

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    // 3. MOBIL MENYU
    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Menyu havolasi bosilganda yopiladi
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Menyudan tashqariga bosilganda yopiladi
        document.addEventListener("click", event => {
            const clickedInside =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // 4. SCROLL REVEAL ANIMATSIYASI
    const revealElements = document.querySelectorAll(`
        .section-heading,
        .about-image,
        .about-text,
        .skill-card,
        .project-card,
        .contact-image,
        .contact-info
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // 5. KARTOCHKALAR ANIMATSIYASI
    const cardGroups = [
        ".skills-grid",
        ".projects-grid"
    ];

    cardGroups.forEach(selector => {
        const cards = document.querySelectorAll(`${selector} > *`);

        cards.forEach((card, index) => {
            card.style.transitionDelay =
                `${Math.min(index * 90, 450)}ms`;
        });
    });


    // 6. ANCHOR SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // 7. TUGMALAR O'LCHAMINI BARQAROR SAQLASH
    const buttons = document.querySelectorAll(`
        .primary-btn,
        .secondary-btn,
        .github-button,
        .telegram-button,
        .nav-button
    `);

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            button.blur();
        });
    });


    // 8. FOOTERDA JORIY YIL
    const yearElement = document.querySelector("[data-current-year]");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // 9. SAHIFA YUKLANGANDA
    document.body.classList.add("page-loaded");

    console.log("Portfolio JavaScript muvaffaqiyatli ishga tushdi!");
});
