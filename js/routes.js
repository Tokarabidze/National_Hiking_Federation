/* =============================
   NHF INTERACTIVE ROUTE SELECTOR
============================== */

document.addEventListener("DOMContentLoaded", () => {


    /* =============================
       ROUTE DATABASE
    ============================== */

    const routes = [

        {
            title: "მესტია — უშგული",

            category: "01 / მთის ბილიკები",

            image: "images/route-01.jpg",

            distance: "— კმ",

            ascent: "— მ",

            url: "trail-details.html?route=mestia-ushguli",

            path: "M35 185 L90 135 L125 155 L180 90 L215 120 L280 45 L320 70 L365 25"

        },


        {
            title: "აბუდელაურის ტბები",

            category: "02 / ხეობები და ტბები",

            image: "images/route-02.jpg",

            distance: "— კმ",

            ascent: "— მ",

            url: "trail-details.html?route=abudelauri",

            path: "M35 185 C80 130 145 185 170 125 S100 45 220 70 S300 80 365 25"

        },


        {
            title: "ღამის ლაშქრობა",

            category: "03 / ღამის მარშრუტები",

            image: "images/route-03.jpg",

            distance: "— კმ",

            ascent: "— მ",

            url: "trail-details.html?route=night-hike",

            path: "M35 185 L75 155 Q120 80 165 125 T245 85 L295 35 L330 55 L365 25"

        }

    ];


    /* =============================
       HTML ELEMENTS
    ============================== */

    const buttons =
        document.querySelectorAll(".route-option");

    const routeRight =
        document.getElementById("routeRight");

    const routeImage =
        document.getElementById("routeImage");

    const routeTitle =
        document.getElementById("routeTitle");

    const routeCategory =
        document.getElementById("routeCategory");

    const routeDistance =
        document.getElementById("routeDistance");

    const routeAscent =
        document.getElementById("routeAscent");

    const routePath =
        document.getElementById("routePath");

    const routeDetails =
        document.getElementById("routeDetails");

    const contourLines =
        document.getElementById("contourLines");


    if (
        !buttons.length ||
        !routeRight ||
        !routeImage ||
        !routeTitle ||
        !routeCategory ||
        !routeDistance ||
        !routeAscent ||
        !routePath ||
        !routeDetails ||
        !contourLines
    ) {
        return;
    }


    /* =============================
       ACTIVE ROUTE
    ============================== */

    let activeRoute = 0;

    let changeTimer;


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =============================
       PRELOAD ROUTE IMAGES
    ============================== */

    routes.forEach(route => {

        const image = new Image();

        image.src = route.image;

    });


    /* =============================
       TOPOGRAPHIC CONTOUR LINES
    ============================== */

    function createContours() {

        const namespace =
            "http://www.w3.org/2000/svg";

        contourLines.replaceChildren();


        for (let i = 0; i < 22; i++) {

            const path =
                document.createElementNS(
                    namespace,
                    "path"
                );

            const radiusX = 12 + i * 12;

            const radiusY = 8 + i * 7;

            const points = [];

            const segments = 100;


            for (let j = 0; j <= segments; j++) {

                const angle =
                    (j / segments) * Math.PI * 2;

                const distortion =

                    1

                    + Math.sin(angle * 3) * 0.08

                    + Math.cos(angle * 5) * 0.045;


                const x =

                    200 +

                    Math.cos(angle) *

                    radiusX *

                    distortion;


                const y =

                    110 +

                    Math.sin(angle) *

                    radiusY *

                    distortion;


                points.push(

                    `${j === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`

                );

            }


            path.setAttribute(

                "d",

                points.join(" ") + " Z"

            );


            path.setAttribute(

                "transform",

                "rotate(-25 200 110)"

            );


            contourLines.appendChild(path);

        }

    }


    /* =============================
       UPDATE ROUTE CONTENT
    ============================== */

    function updateRoute(index) {

        const route = routes[index];

        if (!route) {

            return;

        }


        routeImage.src = route.image;

        routeImage.alt = route.title;

        routeTitle.textContent = route.title;

        routeCategory.textContent = route.category;

        routeDistance.textContent = route.distance;

        routeAscent.textContent = route.ascent;

        routePath.setAttribute("d", route.path);

        routeDetails.href = route.url;


        routeRight.classList.remove(
            "is-changing"
        );

    }


    /* =============================
       CHANGE ROUTE
    ============================== */

    function changeRoute(index) {

        if (
            !routes[index] ||
            index === activeRoute
        ) {

            return;

        }


        activeRoute = index;

        clearTimeout(changeTimer);


        buttons.forEach(button => {

            const isActive =

                Number(button.dataset.route) === index;


            button.classList.toggle(

                "active",

                isActive

            );


            button.setAttribute(

                "aria-pressed",

                String(isActive)

            );

        });


        if (reducedMotion.matches) {

            updateRoute(index);

            return;

        }


        routeRight.classList.add(
            "is-changing"
        );


        changeTimer = setTimeout(() => {

            updateRoute(index);

        }, 200);

    }


    /* =============================
       ROUTE BUTTON EVENTS
    ============================== */

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const index =

                Number(button.dataset.route);

            changeRoute(index);

        });

    });


    /* =============================
       INITIALIZATION
    ============================== */

    createContours();

    updateRoute(0);


    console.log("NHF Route Selector Ready");

});