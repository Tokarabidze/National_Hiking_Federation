/* ==========================================
   NHF EDUCATION / FIELD GUIDE
========================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* ======================================
       STORAGE SETTINGS
    ====================================== */

    const equipmentKey = "nhf_equipment_checklist";

    const savedTrailsKey = "nhf_saved_trails";

    let storageAvailable = true;


    /* ======================================
       SAFE STORAGE FUNCTIONS
    ====================================== */

    function readStorage(key, fallback) {

        try {

            const value = localStorage.getItem(key);

            return value === null

                ? fallback

                : JSON.parse(value);

        } catch (error) {

            storageAvailable = false;

            return fallback;

        }

    }


    function writeStorage(key, value) {

        try {

            localStorage.setItem(

                key,

                JSON.stringify(value)

            );

            return true;

        } catch (error) {

            storageAvailable = false;

            return false;

        }

    }


    /* ======================================
       EQUIPMENT DATABASE
    ====================================== */

    const equipment = [

        {
            title: "ძირითადი აღჭურვილობა",

            items: [

                { id: "backpack", name: "სალაშქრო ზურგჩანთა" },

                { id: "boots", name: "სალაშქრო ფეხსაცმელი" },

                { id: "water", name: "წყალი" },

                { id: "food", name: "საკვები და ენერგეტიკული მარაგი" },

                { id: "poles", name: "სალაშქრო ჯოხები საჭიროების მიხედვით" },

                { id: "knife", name: "მულტიფუნქციური ხელსაწყო" }

            ]
        },

        {
            title: "ტანსაცმელი და დაცვა",

            items: [

                { id: "raincoat", name: "საწვიმარი" },

                { id: "warm", name: "თბილი ტანსაცმელი" },

                { id: "socks", name: "სათადარიგო წინდები" },

                { id: "hat", name: "ქუდი და ხელთათმანები" },

                { id: "sunglasses", name: "მზის სათვალე" },

                { id: "sunscreen", name: "მზისგან დამცავი საშუალება" }

            ]
        },

        {
            title: "უსაფრთხოება და ნავიგაცია",

            items: [

                { id: "firstaid", name: "პირველადი დახმარების ნაკრები" },

                { id: "headlamp", name: "თავის ფარანი" },

                { id: "batteries", name: "სათადარიგო ელემენტები" },

                { id: "map", name: "რუკა და კომპასი" },

                { id: "phone", name: "ტელეფონი და ოფლაინ რუკები" },

                { id: "powerbank", name: "დამატებითი ენერგიის წყარო" },

                { id: "whistle", name: "სასიგნალო სასტვენი" },

                { id: "blanket", name: "საგანგებო თერმული საბანი" }

            ]
        },

        {
            title: "მრავალდღიანი ლაშქრობისთვის",

            items: [

                { id: "tent", name: "კარავი" },

                { id: "sleepingbag", name: "საძილე ტომარა" },

                { id: "mat", name: "საძილე საფენი" },

                { id: "stove", name: "საჭმლის მოსამზადებელი აღჭურვილობა" }

            ]
        }

    ];


    /* ======================================
       CHECKLIST ELEMENTS
    ====================================== */

    const equipmentList =
        document.getElementById("equipmentList");

    const equipmentPercent =
        document.getElementById("equipmentPercent");

    const equipmentCount =
        document.getElementById("equipmentCount");

    const equipmentProgress =
        document.getElementById("equipmentProgress");

    const equipmentProgressBar =
        document.getElementById("equipmentProgressBar");

    const resetEquipment =
        document.getElementById("resetEquipment");

    const equipmentStorageNote =
        document.getElementById("equipmentStorageNote");


    const allEquipment = equipment.flatMap(

        group => group.items

    );


    const storedEquipment = readStorage(

        equipmentKey,

        []

    );


    let checkedEquipment = new Set(

        Array.isArray(storedEquipment)

            ? storedEquipment.filter(id =>

                allEquipment.some(item => item.id === id)

            )

            : []

    );


    /* ======================================
       CHECKLIST PROGRESS
    ====================================== */

    function updateEquipmentProgress() {

        const total = allEquipment.length;

        const checked = checkedEquipment.size;

        const percentage = total > 0

            ? Math.round(checked / total * 100)

            : 0;


        equipmentPercent.textContent =

            `${percentage}%`;


        equipmentCount.textContent =

            `${checked} / ${total} ნივთი`;


        equipmentProgressBar.style.width =

            `${percentage}%`;


        equipmentProgress.setAttribute(

            "aria-valuenow",

            String(percentage)

        );

    }


    /* ======================================
       SAVE EQUIPMENT
    ====================================== */

    function saveEquipment() {

        const success = writeStorage(

            equipmentKey,

            [...checkedEquipment]

        );


        if (!success) {

            equipmentStorageNote.textContent =

                "ბრაუზერში შენახვა მიუწვდომელია. მონიშვნები მხოლოდ მიმდინარე გვერდზე დარჩება.";

        }

    }


    /* ======================================
       RENDER CHECKLIST
    ====================================== */

    function renderEquipment() {

        equipmentList.replaceChildren();

        let number = 0;


        equipment.forEach(group => {

            const section = document.createElement("section");

            section.className = "equipment-group";


            const title = document.createElement("h3");

            title.className = "equipment-group-title";

            title.textContent = group.title;


            section.appendChild(title);


            group.items.forEach(item => {

                number++;


                const row = document.createElement("label");

                row.className = "equipment-item";


                const index = document.createElement("span");

                index.className = "equipment-item-number";

                index.textContent = String(number).padStart(2, "0");


                const name = document.createElement("span");

                name.className = "equipment-item-name";

                name.textContent = item.name;


                const checkbox = document.createElement("input");

                checkbox.type = "checkbox";

                checkbox.id = `equipment-${item.id}`;

                checkbox.checked = checkedEquipment.has(item.id);


                row.classList.toggle(

                    "is-checked",

                    checkbox.checked

                );


                checkbox.addEventListener("change", () => {

                    if (checkbox.checked) {

                        checkedEquipment.add(item.id);

                    } else {

                        checkedEquipment.delete(item.id);

                    }


                    row.classList.toggle(

                        "is-checked",

                        checkbox.checked

                    );


                    saveEquipment();

                    updateEquipmentProgress();

                });


                row.append(index, name, checkbox);

                section.appendChild(row);

            });


            equipmentList.appendChild(section);

        });


        updateEquipmentProgress();

    }


    /* ======================================
       RESET CHECKLIST
    ====================================== */

    resetEquipment.addEventListener("click", () => {

        checkedEquipment.clear();

        saveEquipment();

        renderEquipment();

    });


    /* ======================================
       SAVED TRAILS DATABASE
    ====================================== */

    const trails = Array.isArray(window.NHF_TRAILS)

        ? window.NHF_TRAILS

        : [];


    const savedTrailsGrid =
        document.getElementById("savedTrailsGrid");

    const savedTrailsEmpty =
        document.getElementById("savedTrailsEmpty");

    const savedTrailsCount =
        document.getElementById("savedTrailsCount");

    const savedTrailsStatus =
        document.getElementById("savedTrailsStatus");


    function getSavedTrailIds() {

        const saved = readStorage(

            savedTrailsKey,

            []

        );

        return Array.isArray(saved)

            ? saved

            : [];

    }


    /* ======================================
       CREATE SAVED TRAIL CARD
    ====================================== */

    function createSavedTrailCard(trail) {

        const card = document.createElement("article");

        card.className = "saved-trail-card";


        const image = document.createElement("img");

        image.src = trail.image;

        image.alt = trail.title;

        image.loading = "lazy";

        image.className = "saved-trail-image";


        const content = document.createElement("div");

        content.className = "saved-trail-content";


        const title = document.createElement("h3");

        title.textContent = trail.title;


        const region = document.createElement("p");

        region.textContent =

            trail.region || "რეგიონი დასაზუსტებელია";


        const actions = document.createElement("div");

        actions.className = "saved-trail-actions";


        const details = document.createElement("a");

        details.className = "saved-trail-link";

        details.href =

            `trail-details.html?route=${encodeURIComponent(trail.id)}`;

        details.textContent = "დეტალები ↗";


        const remove = document.createElement("button");

        remove.type = "button";

        remove.className = "saved-trail-remove";

        remove.textContent = "წაშლა ×";

        remove.setAttribute(

            "aria-label",

            `${trail.title} — შენახულებიდან წაშლა`

        );


        remove.addEventListener("click", () => {

            const updated = getSavedTrailIds().filter(

                id => id !== trail.id

            );


            const success = writeStorage(

                savedTrailsKey,

                updated

            );


            if (success) {

                savedTrailsStatus.textContent =

                    `${trail.title} წაიშალა შენახული მარშრუტებიდან.`;

                renderSavedTrails();

            } else {

                savedTrailsStatus.textContent =

                    "მარშრუტის წაშლა ვერ მოხერხდა.";

            }

        });


        actions.append(details, remove);

        content.append(title, region, actions);

        card.append(image, content);


        return card;

    }


    /* ======================================
       RENDER SAVED TRAILS
    ====================================== */

    function renderSavedTrails() {

        const savedIds = getSavedTrailIds();


        const savedTrails = trails.filter(

            trail => savedIds.includes(trail.id)

        );


        savedTrailsGrid.replaceChildren();


        savedTrails.forEach(trail => {

            savedTrailsGrid.appendChild(

                createSavedTrailCard(trail)

            );

        });


        savedTrailsCount.textContent =

            `${String(savedTrails.length).padStart(2, "0")} / SAVED`;


        savedTrailsEmpty.hidden =

            savedTrails.length > 0;


        savedTrailsGrid.hidden =

            savedTrails.length === 0;

    }


    /* ======================================
       SYNC BETWEEN TABS
    ====================================== */

    window.addEventListener("storage", event => {

        if (event.key === savedTrailsKey) {

            renderSavedTrails();

        }

        if (event.key === equipmentKey) {

            const updated = readStorage(

                equipmentKey,

                []

            );

            checkedEquipment = new Set(

                Array.isArray(updated)

                    ? updated.filter(id =>

                        allEquipment.some(item => item.id === id)

                    )

                    : []

            );

            renderEquipment();

        }

    });


    window.addEventListener("pageshow", () => {

        renderSavedTrails();

    });


    /* ======================================
       INITIALIZATION
    ====================================== */

    renderEquipment();

    renderSavedTrails();


    if (!storageAvailable) {

        equipmentStorageNote.textContent =

            "ამ ბრაუზერში ლოკალური შენახვა მიუწვდომელია.";

        savedTrailsStatus.textContent =

            "შენახული მარშრუტების მონაცემებზე წვდომა შეზღუდულია.";

    }


    console.log("NHF Education Ready");

});