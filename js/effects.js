/* ==========================================
   NATIONAL HIKING FEDERATION
   GLOBAL VISUAL EFFECTS
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ==========================================
       01. ACCESSIBILITY SETTINGS
    ========================================== */

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );


    /* ==========================================
       02. SCROLL REVEAL ELEMENTS
    ========================================== */

    const revealSelectors = [

        ".federation-motto",

        ".federation-heading",

        ".federation-emblem",

        ".federation-description",

        ".route-introduction",

        ".featured-header",

        ".featured-card",

        ".banner-content",

        ".guide-introduction",

        ".guide-link"

    ];


    const revealElements = document.querySelectorAll(

        revealSelectors.join(",")

    );


    /* ==========================================
       03. INTERSECTION OBSERVER
    ========================================== */

    if (

        !reducedMotion.matches &&

        "IntersectionObserver" in window

    ) {

        const revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(

                            "is-visible"

                        );

                        revealObserver.unobserve(

                            entry.target

                        );

                    }

                });

            },

            {

                threshold: 0.08,

                rootMargin: "0px 0px 0px 0px"

            }

        );


        revealElements.forEach(element => {

            element.classList.add("reveal-item");

            revealObserver.observe(element);

        });


        document.documentElement.classList.add(

            "effects-ready"

        );

    }


    /* ==========================================
       04. FEATURED CARDS DELAY
    ========================================== */

    document.querySelectorAll(

        ".featured-card"

    ).forEach((card, index) => {

        card.style.setProperty(

            "--reveal-delay",

            `${index * 100}ms`

        );

    });


    /* ==========================================
       05. GUIDE LINKS DELAY
    ========================================== */

    document.querySelectorAll(

        ".guide-link"

    ).forEach((link, index) => {

        link.style.setProperty(

            "--reveal-delay",

            `${index * 70}ms`

        );

    });


    /* ==========================================
       06. SCROLL PROGRESS BAR
    ========================================== */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";

    progressBar.setAttribute("aria-hidden", "true");


    document.body.appendChild(progressBar);


    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const documentHeight =

            document.documentElement.scrollHeight -

            window.innerHeight;


        const progress = documentHeight > 0

            ? Math.min(1, Math.max(0, scrollTop / documentHeight))

            : 0;


        progressBar.style.transform =

            `scaleX(${progress})`;

    }


    let scrollFrame;


    window.addEventListener("scroll", () => {

        cancelAnimationFrame(scrollFrame);

        scrollFrame = requestAnimationFrame(

            updateScrollProgress

        );

    }, {

        passive: true

    });


    window.addEventListener(

        "resize",

        updateScrollProgress

    );


    window.addEventListener(

        "load",

        updateScrollProgress

    );


    updateScrollProgress();


    /* ==========================================
       07. READY
    ========================================== */

    console.log("NHF Visual Effects Ready");

});