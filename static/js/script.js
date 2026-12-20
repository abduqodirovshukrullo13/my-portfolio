
/* =========================================
   PREMIUM PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. ELEMENTLARNI TANLASH
    const header = document.querySelector(".site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    // 2. NAVBAR SCROLL EFFEKTI
    function handleHeaderScroll() {
        if (!header) return;

        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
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

        // Menyudagi havolani bosganda menyu yopiladi
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Menyudan tashqarini bosganda yopiladi
        document.addEventListener("click", (event) => {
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


    // 5. KARTOCHKALARGA STAGGER EFFEKTI
    const cardGroups = [
        ".skills-grid",
        ".projects-grid"
    ];

    cardGroups.forEach(selector => {

        const cards = document.querySelectorAll(
            `${selector} > *`
        );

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


    // 7. TUGMALAR UCHUN RIPPLE EFFEKTI
    const buttons = document.querySelectorAll(`
        .primary-btn,
        .secondary-btn,
        .github-button,
        .telegram-button
    `);

    buttons.forEach(button => {

        button.addEventListener("click", event => {

            const ripple = document.createElement("span");
            const rect = button.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.className = "button-ripple";

            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;
            ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

            button.querySelector(".button-ripple")?.remove();
            button.appendChild(ripple);

            ripple.addEventListener("animationend", () => {
                ripple.remove();
            });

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
