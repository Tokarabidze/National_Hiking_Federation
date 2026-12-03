/* ==========================================
   NATIONAL HIKING FEDERATION
   MAIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ==========================================
       REDUCED MOTION
    ========================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ==========================================
       BACKGROUND VIDEO
    ========================================== */

    const video = document.getElementById("heroVideo");


    function updateVideo() {

        if (!video) return;

        video.muted = true;

        video.loop = true;

        video.playsInline = true;


        if (reducedMotion.matches) {

            video.pause();

        } else {

            video.play().catch(() => {

                console.log("Video autoplay restricted");

            });

        }

    }


    updateVideo();

    reducedMotion.addEventListener(
        "change",
        updateVideo
    );


    /* ==========================================
       MOBILE NAVIGATION
    ========================================== */

    const menuToggle =
        document.getElementById("menuToggle");

    const navigation =
        document.getElementById("navigation");


    function closeMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.remove("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "მენიუს გახსნა"
        );

    }


    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navigation.classList.toggle("is-open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "მენიუს დახურვა"
                    : "მენიუს გახსნა"
            );

        });


        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        });


        document.addEventListener("click", event => {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                closeMenu();

            }

        });


        window.addEventListener("resize", () => {

            if (window.innerWidth > 1100) {

                closeMenu();

            }

        });

    }


    /* ==========================================
       BACK TO TOP
    ========================================== */

    const backToTop = document.querySelector(
        ".footer-back-top"
    );


    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth"

            });

        });

    }


    /* ==========================================
       READY
    ========================================== */

    console.log("NHF Website Ready");

});