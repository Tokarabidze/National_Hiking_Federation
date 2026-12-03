/* ==========================================
   NHF TRAIL DETAILS
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ======================================
       DATABASE
    ====================================== */

    const trails = Array.isArray(window.NHF_TRAILS)

        ? window.NHF_TRAILS

        : [];


    const parameters = new URLSearchParams(
        window.location.search
    );

    const routeId = parameters.get("route");


    const trail = trails.find(

        item => item.id === routeId

    );


    const content = document.getElementById(
        "trailContent"
    );

    const notFound = document.getElementById(
        "trailNotFound"
    );


    if (!trail) {

        notFound.hidden = false;

        return;

    }


    /* ======================================
       CONSTANTS
    ====================================== */

    const svgNamespace =
        "http://www.w3.org/2000/svg";

    const storageKey = "nhf_saved_trails";


    const difficultyNames = {

        easy: "მარტივი",

        moderate: "საშუალო",

        hard: "რთული",

        expert: "ძალიან რთული"

    };


    const categoryNames = {

        mountain: "მთის ბილიკი",

        valley: "ხეობები და ტბები",

        night: "ღამის მარშრუტი"

    };


    /* ======================================
       HELPER FUNCTIONS
    ====================================== */

    function getElement(id) {

        return document.getElementById(id);

    }


    function setText(id, value) {

        const element = getElement(id);

        if (element) {

            element.textContent = value ?? "—";

        }

    }


    function formatValue(value, unit = "") {

        if (value === null ||
            value === undefined ||
            value === "") {

            return "—";

        }

        return unit

            ? `${value} ${unit}`

            : String(value);

    }


    /* ======================================
       LOAD BASIC INFORMATION
    ====================================== */

    document.title =

        `${trail.title} | National Hiking Federation`;


    const heroImage = getElement("detailsHeroImage");

    heroImage.src = trail.image;

    heroImage.alt = trail.title;


    setText("detailsTitle", trail.title);

    setText("detailsNumber", trail.number);

    setText("detailsDescription", trail.description);

    setText(

        "detailsFullDescription",

        trail.fullDescription || trail.description

    );


    setText(

        "detailsCategory",

        `${trail.number} / ${
            trail.region ||
            categoryNames[trail.category] ||
            "ბილიკი"
        }`

    );


    /* ======================================
       MAIN STATISTICS
    ====================================== */

    setText(

        "detailsDays",

        formatValue(trail.days, "დღე")

    );


    setText(

        "detailsDistance",

        formatValue(trail.distance, "კმ")

    );


    setText(

        "detailsAscent",

        formatValue(trail.ascent, "მ")

    );


    setText(

        "detailsDifficulty",

        difficultyNames[trail.difficulty] ||
        "დასაზუსტებელი"

    );


    setText(

        "detailsMinAltitude",

        formatValue(trail.minAltitude, "მ")

    );


    setText(

        "detailsMaxAltitude",

        formatValue(trail.maxAltitude, "მ")

    );


    setText(

        "detailsDescent",

        formatValue(trail.descent, "მ")

    );


    /* ======================================
       SIDEBAR INFORMATION
    ====================================== */

    setText("planTrailName", trail.title);

    setText("planRegion", trail.region);

    setText("planStart", trail.startPoint);

    setText("planEnd", trail.endPoint);

    setText("planSeason", trail.season);


    /* ======================================
       DECORATIVE CONTOUR BACKGROUND
    ====================================== */

    function createContours() {

        const group = getElement("detailsContours");

        group.replaceChildren();


        for (let i = 0; i < 25; i++) {

            const path = document.createElementNS(

                svgNamespace,

                "path"

            );


            const radiusX = 20 + i * 18;

            const radiusY = 12 + i * 12;

            const points = [];


            for (let j = 0; j <= 100; j++) {

                const angle = j / 100 * Math.PI * 2;

                const distortion =

                    1 +

                    Math.sin(angle * 3) * 0.09 +

                    Math.cos(angle * 5) * 0.04;


                const x =

                    400 +

                    Math.cos(angle) *

                    radiusX *

                    distortion;


                const y =

                    220 +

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

                "rotate(-25 400 220)"

            );


            group.appendChild(path);

        }

    }


    /* ======================================
       VALID GPS POINTS
    ====================================== */

    const track = Array.isArray(trail.track)

        ? trail.track.filter(point =>

            Number.isFinite(point.lat) &&

            Number.isFinite(point.lon) &&

            Math.abs(point.lat) <= 90 &&

            Math.abs(point.lon) <= 180

        )

        : [];


    /* ======================================
       DRAW GPS ROUTE SCHEMATIC
    ====================================== */

    function renderMap() {

        if (track.length < 2) {

            createContours();

            return;

        }


        getElement("mapEmpty").hidden = true;


        const averageLatitude =

            track.reduce(

                (sum, point) => sum + point.lat,

                0

            ) / track.length;


        const longitudeScale = Math.cos(

            averageLatitude * Math.PI / 180

        );


        const projected = track.map(point => ({

            x: point.lon * longitudeScale,

            y: point.lat

        }));


        const minX = Math.min(

            ...projected.map(point => point.x)

        );

        const maxX = Math.max(

            ...projected.map(point => point.x)

        );

        const minY = Math.min(

            ...projected.map(point => point.y)

        );

        const maxY = Math.max(

            ...projected.map(point => point.y)

        );


        const rangeX = Math.max(maxX - minX, 0.000001);

        const rangeY = Math.max(maxY - minY, 0.000001);


        const scale = Math.min(

            720 / rangeX,

            360 / rangeY

        );


        const offsetX = (800 - rangeX * scale) / 2;

        const offsetY = (440 - rangeY * scale) / 2;


        const points = projected.map(point => ({

            x: offsetX + (point.x - minX) * scale,

            y: offsetY + (maxY - point.y) * scale

        }));


        const path = points.map((point, index) =>

            `${index === 0 ? "M" : "L"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`

        ).join(" ");


        getElement("detailsMapPath").setAttribute(

            "d",

            path

        );


        function placeMarker(id, point) {

            const marker = getElement(id);

            marker.setAttribute("cx", point.x);

            marker.setAttribute("cy", point.y);

            marker.setAttribute("visibility", "visible");

        }


        placeMarker("detailsMapStart", points[0]);

        placeMarker(

            "detailsMapEnd",

            points[points.length - 1]

        );

    }


    /* ======================================
       GPS DISTANCE FUNCTION
    ====================================== */

    function calculateDistance(pointA, pointB) {

        const radius = 6371000;

        const radians = value =>

            value * Math.PI / 180;


        const latitudeA = radians(pointA.lat);

        const latitudeB = radians(pointB.lat);

        const deltaLatitude = radians(

            pointB.lat - pointA.lat

        );

        const deltaLongitude = radians(

            pointB.lon - pointA.lon

        );


        const a =

            Math.sin(deltaLatitude / 2) ** 2 +

            Math.cos(latitudeA) *

            Math.cos(latitudeB) *

            Math.sin(deltaLongitude / 2) ** 2;


        return radius * 2 * Math.asin(

            Math.sqrt(Math.min(1, Math.max(0, a)))

        );

    }


    /* ======================================
       ELEVATION PROFILE
    ====================================== */

    function renderElevation() {

        if (

            track.length < 2 ||

            !track.every(point =>

                Number.isFinite(point.ele)

            )

        ) {

            return;

        }


        let totalDistance = 0;


        const elevationData = track.map((point, index) => {

            if (index > 0) {

                totalDistance += calculateDistance(

                    track[index - 1],

                    point

                );

            }


            return {

                distance: totalDistance,

                elevation: point.ele

            };

        });


        if (totalDistance <= 0) return;


        getElement("elevationEmpty").hidden = true;


        const minElevation = Math.min(

            ...elevationData.map(item => item.elevation)

        );


        const maxElevation = Math.max(

            ...elevationData.map(item => item.elevation)

        );


        const elevationRange = Math.max(

            maxElevation - minElevation,

            1

        );


        const points = elevationData.map(item => ({

            x: 15 + item.distance / totalDistance * 770,

            y: 180 -

                (item.elevation - minElevation) /

                elevationRange * 160

        }));


        const linePath = points.map((point, index) =>

            `${index === 0 ? "M" : "L"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`

        ).join(" ");


        const areaPath =

            linePath +

            ` L${points[points.length - 1].x} 195` +

            ` L${points[0].x} 195 Z`;


        getElement("elevationLine").setAttribute(

            "d",

            linePath

        );


        getElement("elevationArea").setAttribute(

            "d",

            areaPath

        );


        if (trail.minAltitude == null) {

            setText(

                "detailsMinAltitude",

                `${Math.round(minElevation)} მ`

            );

        }


        if (trail.maxAltitude == null) {

            setText(

                "detailsMaxAltitude",

                `${Math.round(maxElevation)} მ`

            );

        }

    }


    /* ======================================
       RENDER ROUTE STAGES
    ====================================== */

    function renderStages() {

        const container = getElement("detailsStages");


        const stages = Array.isArray(trail.stages)

            ? trail.stages

            : [];


        container.replaceChildren();


        if (!stages.length) {

            const paragraph = document.createElement("p");

            paragraph.className = "details-pending";

            paragraph.textContent =

                "მარშრუტის დეტალური ეტაპები მოგვიანებით დაემატება.";


            container.appendChild(paragraph);

            return;

        }


        stages.forEach((stage, index) => {

            const row = document.createElement("div");

            row.className = "details-stage";


            const number = document.createElement("span");

            number.className = "details-stage-number";

            number.textContent = String(

                index + 1

            ).padStart(2, "0");


            const content = document.createElement("div");

            content.className = "details-stage-content";


            const title = document.createElement("h3");

            title.textContent = stage.title;


            const description = document.createElement("p");

            description.textContent =

                stage.description || "";


            const meta = document.createElement("span");

            meta.className = "details-stage-meta";


            meta.textContent = [

                stage.distance != null

                    ? `${stage.distance} კმ`

                    : null,

                stage.ascent != null

                    ? `↑ ${stage.ascent} მ`

                    : null

            ].filter(Boolean).join(" / ");


            content.append(title, description, meta);

            row.append(number, content);

            container.appendChild(row);

        });

    }


    /* ======================================
       PRACTICAL INFORMATION
    ====================================== */

    function renderPracticalInformation() {

        const container = getElement("detailsPractical");

        const practical = trail.practical || {};


        const sections = [

            {
                title: "საჭირო აღჭურვილობა",

                value: practical.equipment
            },

            {
                title: "წყლის წყაროები",

                value: practical.water
            },

            {
                title: "ღამის გასათევი ადგილები",

                value: practical.accommodation
            },

            {
                title: "უსაფრთხოება",

                value: practical.safety
            },

            {
                title: "ტრანსპორტი",

                value: practical.transport
            }

        ];


        container.replaceChildren();


        sections.forEach(section => {

            const details = document.createElement("details");

            const summary = document.createElement("summary");

            const paragraph = document.createElement("p");


            summary.textContent = section.title;


            paragraph.textContent =

                section.value ||

                "ინფორმაცია ჯერ დასამატებელია.";


            details.append(summary, paragraph);

            container.appendChild(details);

        });

    }


    /* ======================================
       GPX DOWNLOAD
    ====================================== */

    const downloadButton = getElement("downloadGpx");

    const gpxUnavailable = getElement("gpxUnavailable");


    if (trail.gpx) {

        downloadButton.href = trail.gpx;

        downloadButton.download = `${trail.id}.gpx`;

        downloadButton.hidden = false;

        gpxUnavailable.hidden = true;

    }


    /* ======================================
       SAVE TRAIL — LOCAL STORAGE
    ====================================== */

    const saveButton = getElement("saveTrail");

    const saveStatus = getElement("saveStatus");


    function getSavedTrails() {

        const saved = JSON.parse(

            localStorage.getItem(storageKey) || "[]"

        );


        return Array.isArray(saved)

            ? saved

            : [];

    }


    function updateSaveButton() {

        try {

            const saved = getSavedTrails();

            const isSaved = saved.includes(trail.id);


            saveButton.textContent = isSaved

                ? "✓ მარშრუტი შენახულია"

                : "მარშრუტის შენახვა";


            saveButton.classList.toggle(

                "is-saved",

                isSaved

            );


            saveButton.setAttribute(

                "aria-pressed",

                String(isSaved)

            );

        } catch (error) {

            saveStatus.textContent =

                "ბრაუზერში შენახვის ფუნქცია მიუწვდომელია.";

        }

    }


    saveButton.addEventListener("click", () => {

        try {

            let saved = getSavedTrails();


            if (saved.includes(trail.id)) {

                saved = saved.filter(

                    id => id !== trail.id

                );


                saveStatus.textContent =

                    "მარშრუტი წაიშალა შენახულებიდან.";

            } else {

                saved.push(trail.id);


                saveStatus.textContent =

                    "მარშრუტი შენახულია ამ ბრაუზერში.";

            }


            localStorage.setItem(

                storageKey,

                JSON.stringify(saved)

            );


            updateSaveButton();

        } catch (error) {

            saveStatus.textContent =

                "მარშრუტის შენახვა ვერ მოხერხდა.";

        }

    });


    /* ======================================
       NEXT TRAIL
    ====================================== */

    function renderNextTrail() {

        if (trails.length < 2) return;


        const index = trails.findIndex(

            item => item.id === trail.id

        );


        const nextTrail = trails[

            (index + 1) % trails.length

        ];


        getElement("nextTrailLink").href =

            `trail-details.html?route=${encodeURIComponent(nextTrail.id)}`;


        setText(

            "nextTrailTitle",

            nextTrail.title

        );


        getElement("nextTrailSection").hidden = false;

    }


    /* ======================================
       INITIALIZATION
    ====================================== */

    renderMap();

    renderElevation();

    renderStages();

    renderPracticalInformation();

    updateSaveButton();

    renderNextTrail();


    content.hidden = false;


    console.log(

        `NHF Trail Details Ready: ${trail.id}`

    );

});