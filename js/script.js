// ------------------------------
// ELEMENTS
// ------------------------------

const continueScreen = document.getElementById("continueScreen");
const nextScreen = document.getElementById("nextScreen");
const continueBtn = document.getElementById("continueBtn");
const filBtn = document.getElementById("filBtn");
const engBtn = document.getElementById("engBtn");

// ------------------------------
// TRANSLATIONS
// ------------------------------

// Text for each language. Elements with data-text="key" use these.
const translations = {
    en: { continue: "Continue" },
    fil: { continue: "Magpatuloy" }
};

// Fade durations in milliseconds (must match style.css).
const SCREEN_FADE_TIME = 400;
const LANGUAGE_FADE_TIME = 150;

// Prevents clicks while a transition is still running.
let isTransitioning = false;

// ------------------------------
// HELPERS
// ------------------------------

// Waits for the given number of milliseconds.
function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Puts the matching translation into every element with data-text.
function applyLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-text]").forEach((element) => {
        element.textContent = translations[language][element.dataset.text];
    });

    // Show the button for the OTHER language.
    filBtn.hidden = language === "fil";
    engBtn.hidden = language === "en";
}

// ------------------------------
// LANGUAGE SWITCH
// ------------------------------

// Quickly fades out, changes the language, then fades back in.
async function switchLanguage(language) {
    if (isTransitioning) return;
    isTransitioning = true;

    continueScreen.classList.add("quick-fade", "faded");
    await wait(LANGUAGE_FADE_TIME);

    applyLanguage(language);

    continueScreen.classList.remove("faded");
    await wait(LANGUAGE_FADE_TIME);

    continueScreen.classList.remove("quick-fade");
    isTransitioning = false;
}

filBtn.addEventListener("click", () => switchLanguage("fil"));
engBtn.addEventListener("click", () => switchLanguage("en"));

// ------------------------------
// CONTINUE BUTTON
// ------------------------------

// Fades out the current screen, then fades in the next one.
async function goToNextScreen() {
    if (isTransitioning) return;
    isTransitioning = true;

    continueScreen.classList.add("faded");
    await wait(SCREEN_FADE_TIME);
    continueScreen.hidden = true;

    // Show the next screen while invisible, then fade it in.
    nextScreen.classList.add("faded");
    nextScreen.hidden = false;
    nextScreen.offsetHeight; // Forces the browser to apply the starting opacity.
    nextScreen.classList.remove("faded");
    await wait(SCREEN_FADE_TIME);

    isTransitioning = false;
}

continueBtn.addEventListener("click", goToNextScreen);

// ------------------------------
// OFFLINE SUPPORT (SERVICE WORKER)
// ------------------------------

// Registers sw.js, which saves the app's files so it can open offline.
// Updates download in the background and are used the next time the app is reopened.
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").catch((error) => {
            console.error("Offline support could not be turned on:", error);
        });
    });
}
