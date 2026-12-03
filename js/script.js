// ------------------------------
// ELEMENTS
// ------------------------------

const continueScreen = document.getElementById("continueScreen");
const homeScreen = document.getElementById("homeScreen");
const captureScreen = document.getElementById("captureScreen");
const uploadScreen = document.getElementById("uploadScreen");
const myLeavesScreen = document.getElementById("myLeavesScreen");

const continueBtn = document.getElementById("continueBtn");
const captureBtn = document.getElementById("captureBtn");
const uploadBtn = document.getElementById("uploadBtn");
const myLeavesBtn = document.getElementById("myLeavesBtn");
const installAppBtn = document.getElementById("installAppBtn");
const languageButtons = document.querySelectorAll(".lang-btn");
const rimuImage = document.getElementById("rimuImage");

const installPopup = document.getElementById("installPopup");
const iosSteps = document.getElementById("iosSteps");
const installNotSupported = document.getElementById("installNotSupported");
const popupCloseBtn = document.getElementById("popupCloseBtn");

// ------------------------------
// TRANSLATIONS
// ------------------------------

// Text for each language. Elements with data-text="key" use these.
const translations = {
    en: {
        continue: "Continue",
        capture: "CAPTURE",
        or: "or",
        upload: "UPLOAD",
        myLeaves: "MY PILI LEAVES",
        installApp: "Install APP",
        rimuImage: "media/rimu-hello.png",
        iosTitle: "Add PiliCheck to your Home Screen",
        iosStep1: "Tap the Share button (or ••• then Share).",
        iosStep2: "Tap \"Add to Home Screen\".",
        iosStep3: "Tap \"Add\".",
        notSupported: "This browser can't install the app. Please open this website in Chrome (Android) or Safari (iPhone).",
        ok: "OK"
    },
    fil: {
        continue: "Magpatuloy",
        capture: "KUHANAN",
        or: "o",
        upload: "MAG-UPLOAD",
        myLeaves: "MY PILI LEAVES",
        installApp: "I-INSTALL ANG APP",
        rimuImage: "media/rimu-kumusta.png",
        iosTitle: "Idagdag ang PiliCheck sa iyong Home Screen",
        iosStep1: "Pindutin ang Share button (o ••• tapos Share).",
        iosStep2: "Pindutin ang \"Add to Home Screen\".",
        iosStep3: "Pindutin ang \"Add\".",
        notSupported: "Hindi ma-install ang app sa browser na ito. Buksan ang website na ito sa Chrome (Android) o Safari (iPhone).",
        ok: "OK"
    }
};

// Fade duration in milliseconds (must match .screen in style.css).
const FADE_TIME = 150;

// The screen currently shown.
let currentScreen = continueScreen;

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

    // Rimu's greeting is part of his picture, so swap the picture.
    rimuImage.src = translations[language].rimuImage;

    // Show only the flag for the OTHER language.
    languageButtons.forEach((button) => {
        button.hidden = button.dataset.language === language;
    });
}

// ------------------------------
// SCREEN SWITCHING
// ------------------------------

// Quickly fades out the current screen, runs an optional change
// (like switching to another screen), then fades back in.
async function fadeAndChange(changeWhileHidden) {
    if (isTransitioning) return;
    isTransitioning = true;

    currentScreen.classList.add("faded");
    await wait(FADE_TIME);

    changeWhileHidden();

    // Start invisible, then fade in.
    currentScreen.classList.add("faded");
    currentScreen.offsetHeight; // Forces the browser to apply the starting opacity.
    currentScreen.classList.remove("faded");
    await wait(FADE_TIME);

    isTransitioning = false;
}

// Fades from the current screen to another screen.
function goToScreen(nextScreen) {
    fadeAndChange(() => {
        currentScreen.hidden = true;
        nextScreen.hidden = false;
        currentScreen = nextScreen;
        window.scrollTo(0, 0);
    });
}

// Fades the current screen while changing the language.
function switchLanguage(language) {
    fadeAndChange(() => applyLanguage(language));
}

// ------------------------------
// BUTTONS
// ------------------------------

continueBtn.addEventListener("click", () => goToScreen(homeScreen));

// These open blank screens for now, until their designs are ready.
captureBtn.addEventListener("click", () => goToScreen(captureScreen));
uploadBtn.addEventListener("click", () => goToScreen(uploadScreen));
myLeavesBtn.addEventListener("click", () => goToScreen(myLeavesScreen));

languageButtons.forEach((button) => {
    button.addEventListener("click", () => switchLanguage(button.dataset.language));
});

// ------------------------------
// INSTALL APP BUTTON
// ------------------------------

// Saved install prompt from the browser (Android / desktop Chrome and Edge).
let installPrompt = null;

// True when the app was opened from the Home Screen (already installed).
const isInstalledApp =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

// iPhones and iPads (newer iPads report themselves as a Mac with a touch screen).
const isIOS =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);

// No install button inside the installed app.
if (isInstalledApp) {
    installAppBtn.hidden = true;
}

// The browser says the app can be installed: keep its prompt for our button.
window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
});

// Hide the button once the app has been installed.
window.addEventListener("appinstalled", () => {
    installAppBtn.hidden = true;
    installPrompt = null;
});

// Shows the popup with either the iPhone steps or the "not supported" message.
function showInstallPopup(showIosSteps) {
    iosSteps.hidden = !showIosSteps;
    installNotSupported.hidden = showIosSteps;
    installPopup.hidden = false;
}

// Shows the browser's install prompt, the iPhone steps, or a message.
async function installApp() {
    if (installPrompt) {
        try {
            installPrompt.prompt();
            await installPrompt.userChoice;
        } catch (error) {
            // The browser refused to show its prompt.
            showInstallPopup(false);
        }
        installPrompt = null; // A prompt can only be used once.
    } else if (isIOS) {
        showInstallPopup(true);
    } else {
        showInstallPopup(false);
    }
}

installAppBtn.addEventListener("click", installApp);

// Close the popup with the OK button or by tapping outside the card.
popupCloseBtn.addEventListener("click", () => {
    installPopup.hidden = true;
});
installPopup.addEventListener("click", (event) => {
    if (event.target === installPopup) {
        installPopup.hidden = true;
    }
});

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
