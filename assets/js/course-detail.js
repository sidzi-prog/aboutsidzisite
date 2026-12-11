
/* ===== Course Detail Page ===== */

(() => {
    "use strict";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Reveal elements on scroll
    const revealElements = document.querySelectorAll(".rv");

    if (reducedMotion) {
        revealElements.forEach((element) => {
            element.classList.add("in");
        });
    } else {
        const observer = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach((element) => {
            observer.observe(element);
        });
    }


    // Glass card pointer effect
    if (window.matchMedia("(hover: hover)").matches && !reducedMotion) {
        const glassCards = document.querySelectorAll(".glass");

        glassCards.forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.setProperty("--x", `${x}px`);
                card.style.setProperty("--y", `${y}px`);
            });

            card.addEventListener("pointerleave", () => {
                card.style.removeProperty("--x");
                card.style.removeProperty("--y");
            });
        });
    }

})();
