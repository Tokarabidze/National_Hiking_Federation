/* ==========================================
   NHF TRAIL CATALOG
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ======================================
       DATABASE
    ====================================== */

    const trails = Array.isArray(window.NHF_TRAILS)

        ? window.NHF_TRAILS

        : [];


    const categoryNames = {

        mountain: "მთის ბილიკი",

        valley: "ხეობები და ტბები",

        night: "ღამის მარშრუტი"

    };


    const difficultyNames = {

        easy: "მარტივი",

        moderate: "საშუალო",

        hard: "რთული",

        expert: "ძალიან რთული"

    };


    /* ======================================
       HTML ELEMENTS
    ====================================== */

    const grid = document.getElementById("catalogGrid");

    const count = document.getElementById("catalogCount");

    const empty = document.getElementById("catalogEmpty");

    const search = document.getElementById("trailSearch");

    const region = document.getElementById("regionFilter");

    const difficulty = document.getElementById("difficultyFilter");

    const duration = document.getElementById("durationFilter");

    const distance = document.getElementById("distanceFilter");

    const reset = document.getElementById("resetFilters");

    const emptyReset = document.getElementById("emptyReset");

    const categoryButtons = document.querySelectorAll(
        ".category-button"
    );


    if (

        !grid ||
        !count ||
        !empty ||
        !search ||
        !region ||
        !difficulty ||
        !duration ||
        !distance ||
        !reset ||
        !emptyReset

    ) {

        return;

    }


    /* ======================================
       FILTER STATE
    ====================================== */

    let activeCategory = "all";


    /* ======================================
       SAFE HTML TEXT
    ====================================== */

    function escapeHTML(value) {

        return String(value ?? "")

            .replaceAll("&", "&amp;")

            .replaceAll("<", "&lt;")

            .replaceAll(">", "&gt;")

            .replaceAll('"', "&quot;")

            .replaceAll("'", "&#39;");

    }


    /* ======================================
       AUTO GENERATE REGION OPTIONS
    ====================================== */

    function populateRegions() {

        const regions = [...new Set(

            trails

                .map(trail => trail.region)

                .filter(Boolean)

        )].sort((a, b) => a.localeCompare(b, "ka"));


        regions.forEach(regionName => {

            const option = document.createElement("option");

            option.value = regionName;

            option.textContent = regionName;

            region.appendChild(option);

        });


        if (trails.some(trail => !trail.region)) {

            const option = document.createElement("option");

            option.value = "__unknown__";

            option.textContent = "დასაზუსტებელი";

            region.appendChild(option);

        }

    }


    /* ======================================
       FORMAT VALUES
    ====================================== */

    function formatNumber(value, unit) {

        if (value === null || value === undefined) {

            return "—";

        }

        return `${value} ${unit}`;

    }


    /* ======================================
       CREATE TRAIL CARD
    ====================================== */

    function createCard(trail) {

        const card = document.createElement("a");

        card.className = "catalog-card";

        card.href =

            `trail-details.html?route=${encodeURIComponent(trail.id)}`;


        card.innerHTML = `

            <div class="catalog-image-wrapper">

                <img
                    src="${escapeHTML(trail.image)}"
                    alt="${escapeHTML(trail.title)}"
                    class="catalog-card-image"
                    loading="lazy">

                <span class="catalog-card-number">

                    ${escapeHTML(trail.number)}

                </span>

                <span class="catalog-card-category">

                    ${escapeHTML(
                        categoryNames[trail.category]
                        || "ბილიკი"
                    )}

                </span>

            </div>


            <div class="catalog-card-stats">

                <span>
                    ${escapeHTML(
                        formatNumber(trail.days, "დღე")
                    )}
                </span>

                <span>
                    ${escapeHTML(
                        formatNumber(trail.distance, "კმ")
                    )}
                </span>

                <span>
                    ${escapeHTML(
                        difficultyNames[trail.difficulty]
                        || "დასაზუსტებელი"
                    )}
                </span>

            </div>


            <div class="catalog-card-body">

                <h2 class="catalog-card-title">

                    ${escapeHTML(trail.title)}

                </h2>

                <p class="catalog-card-description">

                    ${escapeHTML(trail.description)}

                </p>

                <div class="catalog-card-bottom">

                    <span class="catalog-card-region">

                        ${escapeHTML(
                            trail.region || "დასაზუსტებელი"
                        )}

                    </span>

                    <span class="catalog-card-details">

                        დეტალები

                        <span>↗</span>

                    </span>

                </div>

            </div>

        `;


        return card;

    }


    /* ======================================
       FILTER TRAILS
    ====================================== */

    function filterTrails() {

        const searchValue =

            search.value.trim().toLowerCase();


        return trails.filter(trail => {


            /* CATEGORY */

            if (

                activeCategory !== "all" &&

                trail.category !== activeCategory

            ) {

                return false;

            }


            /* SEARCH */

            const searchableText = [

                trail.title,

                trail.titleEn,

                trail.region,

                trail.description,

                categoryNames[trail.category]

            ].join(" ").toLowerCase();


            if (

                searchValue &&

                !searchableText.includes(searchValue)

            ) {

                return false;

            }


            /* REGION */

            const trailRegion =

                trail.region || "__unknown__";


            if (

                region.value !== "all" &&

                trailRegion !== region.value

            ) {

                return false;

            }


            /* DIFFICULTY */

            if (

                difficulty.value !== "all" &&

                trail.difficulty !== difficulty.value

            ) {

                return false;

            }


            /* DURATION */

            if (duration.value !== "all") {

                if (trail.days === null ||
                    trail.days === undefined) {

                    return false;

                }


                if (

                    duration.value === "1" &&

                    trail.days !== 1

                ) {

                    return false;

                }


                if (

                    duration.value === "2" &&

                    trail.days !== 2

                ) {

                    return false;

                }


                if (

                    duration.value === "3" &&

                    trail.days < 3

                ) {

                    return false;

                }

            }


            /* DISTANCE */

            if (distance.value !== "all") {

                if (trail.distance === null ||
                    trail.distance === undefined) {

                    return false;

                }


                if (

                    distance.value === "short" &&

                    trail.distance >= 10

                ) {

                    return false;

                }


                if (

                    distance.value === "medium" &&

                    (
                        trail.distance < 10 ||
                        trail.distance >= 30
                    )

                ) {

                    return false;

                }


                if (

                    distance.value === "long" &&

                    trail.distance < 30

                ) {

                    return false;

                }

            }


            return true;

        });

    }


    /* ======================================
       RENDER CATALOG
    ====================================== */

    function renderCatalog() {

        const filteredTrails = filterTrails();


        grid.replaceChildren();


        const fragment = document.createDocumentFragment();


        filteredTrails.forEach(trail => {

            fragment.appendChild(

                createCard(trail)

            );

        });


        grid.appendChild(fragment);


        count.textContent =

            `${String(filteredTrails.length).padStart(2, "0")} მარშრუტი`;


        empty.hidden = filteredTrails.length > 0;

        grid.hidden = filteredTrails.length === 0;

    }


    /* ======================================
       CATEGORY BUTTONS
    ====================================== */

    function updateCategoryButtons() {

        categoryButtons.forEach(button => {

            const isActive =

                button.dataset.category === activeCategory;


            button.classList.toggle("active", isActive);


            button.setAttribute(

                "aria-pressed",

                String(isActive)

            );

        });

    }


    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            activeCategory = button.dataset.category;

            updateCategoryButtons();

            renderCatalog();

        });

    });


    /* ======================================
       FILTER EVENTS
    ====================================== */

    search.addEventListener(

        "input",

        renderCatalog

    );


    [

        region,

        difficulty,

        duration,

        distance

    ].forEach(element => {

        element.addEventListener(

            "change",

            renderCatalog

        );

    });


    /* ======================================
       RESET FILTERS
    ====================================== */

    function resetAllFilters() {

        activeCategory = "all";

        search.value = "";

        region.value = "all";

        difficulty.value = "all";

        duration.value = "all";

        distance.value = "all";


        updateCategoryButtons();

        renderCatalog();

    }


    reset.addEventListener(

        "click",

        resetAllFilters

    );


    emptyReset.addEventListener(

        "click",

        resetAllFilters

    );


    /* ======================================
       INITIALIZATION
    ====================================== */

    populateRegions();

    renderCatalog();


    console.log(

        `NHF Catalog Ready: ${trails.length} trails`

    );

});