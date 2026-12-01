/* =========================
   HTML ELEMENTS
========================= */

const languageButton =
    document.getElementById("languageButton");

const languageMenu =
    document.getElementById("languageMenu");

const currentLanguage =
    document.getElementById("currentLanguage");

const languageOptions =
    document.querySelectorAll("[data-lang]");

const searchInput =
    document.getElementById("searchInput");

const searchForm =
    document.getElementById("searchForm");

const searchResults =
    document.getElementById("searchResults");

const mobileMenuButton =
    document.getElementById("mobileMenuButton");

const headerNav =
    document.getElementById("headerNav");


let activeLanguage = "ka";


/* =========================
   CHANGE LANGUAGE
========================= */

function changeLanguage(language) {

    if (!translations[language]) {

        language = "ka";

    }

    activeLanguage = language;

    const dictionary = translations[language];


    // Translate text

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            if (dictionary[key]) {

                element.textContent = dictionary[key];

            }

        });


    // Translate input placeholders

    document.querySelectorAll("[data-i18n-placeholder]")
        .forEach(element => {

            const key = element.dataset.i18nPlaceholder;

            if (dictionary[key]) {

                element.placeholder = dictionary[key];

            }

        });


    // Translate accessible labels

    document.querySelectorAll("[data-i18n-aria]")
        .forEach(element => {

            const key = element.dataset.i18nAria;

            if (dictionary[key]) {

                element.setAttribute(
                    "aria-label",
                    dictionary[key]
                );

            }

        });


    // Update language

    document.documentElement.lang = language;

    currentLanguage.textContent =
        language.toUpperCase();


    // Save language

    try {

        localStorage.setItem("nhfLanguage", language);

    } catch (error) {

        console.log("Language storage unavailable");

    }


    // Highlight active language

    languageOptions.forEach(option => {

        option.classList.toggle(
            "active",
            option.dataset.lang === language
        );

    });

    searchResults.hidden = true;

}


/* =========================
   LANGUAGE MENU
========================= */

function closeLanguageMenu() {

    languageMenu.classList.remove("show");

    languageButton.setAttribute(
        "aria-expanded",
        "false"
    );

}


languageButton.addEventListener("click", () => {

    const isOpen =
        languageMenu.classList.toggle("show");

    languageButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


languageOptions.forEach(option => {

    option.addEventListener("click", () => {

        changeLanguage(option.dataset.lang);

        closeLanguageMenu();

        languageButton.focus();

    });

});


/* =========================
   WEBSITE SEARCH
========================= */

function performSearch() {

    const query =
        searchInput.value.trim().toLowerCase();

    searchResults.replaceChildren();

    if (query === "") {

        searchResults.hidden = true;

        return;

    }

    const categories =
        headerNav.querySelectorAll("a");

    let found = false;


    categories.forEach(category => {

        const text =
            category.textContent.trim();

        if (text.toLowerCase().includes(query)) {

            found = true;

            const result =
                document.createElement("a");

            result.textContent = text;

            result.href =
                category.getAttribute("href");

            result.addEventListener("click", () => {

                searchResults.hidden = true;

            });

            searchResults.appendChild(result);

        }

    });


    // No results

    if (!found) {

        const message =
            document.createElement("p");

        message.textContent =
            translations[activeLanguage].noResults;

        searchResults.appendChild(message);

    }

    searchResults.hidden = false;

}


/* =========================
   LIVE SEARCH
========================= */

searchInput.addEventListener(
    "input",
    performSearch
);


searchForm.addEventListener("submit", event => {

    event.preventDefault();

    performSearch();

});


/* =========================
   MOBILE MENU
========================= */

mobileMenuButton.addEventListener("click", () => {

    const isOpen =
        headerNav.classList.toggle("show");

    mobileMenuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


function closeMobileMenu() {

    headerNav.classList.remove("show");

    mobileMenuButton.setAttribute(
        "aria-expanded",
        "false"
    );

}


/* =========================
   CLOSE OUTSIDE ELEMENTS
========================= */

document.addEventListener("click", event => {

    if (!event.target.closest(".language-selector")) {

        closeLanguageMenu();

    }

    if (!event.target.closest(".header-search")) {

        searchResults.hidden = true;

    }

    if (
        !event.target.closest(".header-nav") &&
        !event.target.closest(".mobile-menu-button")
    ) {

        closeMobileMenu();

    }

});


/* =========================
   ESCAPE KEY
========================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeLanguageMenu();

        closeMobileMenu();

        searchResults.hidden = true;

    }

});


/* =========================
   LOAD SAVED LANGUAGE
========================= */

let savedLanguage = "ka";

try {

    savedLanguage =
        localStorage.getItem("nhfLanguage") || "ka";

} catch (error) {

    console.log("Language storage unavailable");

}

changeLanguage(savedLanguage);


/* =========================
   WEBSITE READY
========================= */

console.log("NHF website loaded successfully");