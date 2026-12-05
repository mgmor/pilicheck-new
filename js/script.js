// ------------------------------
// ELEMENTS
// ------------------------------

const continueScreen = document.getElementById("continueScreen");
const homeScreen = document.getElementById("homeScreen");
const snapTipsScreen1 = document.getElementById("snapTipsScreen1");
const snapTipsScreen2 = document.getElementById("snapTipsScreen2");
const cameraScreen = document.getElementById("cameraScreen");
const uploadScreen = document.getElementById("uploadScreen");
const myLeavesScreen = document.getElementById("myLeavesScreen");

const continueBtn = document.getElementById("continueBtn");
const captureBtn = document.getElementById("captureBtn");
const uploadBtn = document.getElementById("uploadBtn");
const myLeavesBtn = document.getElementById("myLeavesBtn");
const installAppBtn = document.getElementById("installAppBtn");
const snapTipsBackBtn = document.getElementById("snapTipsBackBtn");
const seeExamplesBtn = document.getElementById("seeExamplesBtn");
const snapTips2BackBtn = document.getElementById("snapTips2BackBtn");
const startBtn = document.getElementById("startBtn");
const languageButtons = document.querySelectorAll(".lang-btn");

const installPopup = document.getElementById("installPopup");
const iosSteps = document.getElementById("iosSteps");
const firefoxSteps = document.getElementById("firefoxSteps");
const installNotSupported = document.getElementById("installNotSupported");
const installMaybeInstalled = document.getElementById("installMaybeInstalled");
const popupCloseBtn = document.getElementById("popupCloseBtn");

const installPromptPopup = document.getElementById("installPromptPopup");
const promptCancelBtn = document.getElementById("promptCancelBtn");
const promptInstallBtn = document.getElementById("promptInstallBtn");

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
        rimuPeeking: "media/rimu_peeking-S.png",
        stepsTitle: "Add PiliCheck to your Home Screen",
        iosStep1: "Tap the Share button (or ••• then Share).",
        iosStep2: "Tap \"Add to Home Screen\".",
        iosStep3: "Tap \"Add\".",
        firefoxStep1: "Tap the menu button (⋮).",
        firefoxStep2: "Tap \"Add to Home screen\" (or \"Install\").",
        firefoxStep3: "Tap \"Add\".",
        notSupported: "This browser can't install the app. Please open this website in Chrome (Android) or Safari (iPhone).",
        maybeInstalled: "PiliCheck may already be installed on this device. Look for it in your apps.",
        ok: "OK",
        installPromptText: "Add PiliCheck to your home screen for a better experience!",
        cancel: "CANCEL",
        install: "INSTALL",
        snapTipsTitle: "SNAP TIPS!",
        tip1: "USE ONLY ONE PILI LEAF",
        tip2: "USE SUFFICIENT LIGHTING",
        tip3: "KEEP THE LEAF IN FOCUS",
        tip4: "FILL MOST OF THE FRAME",
        tip5: "AVOID BLURRY OR HEAVILY\nOBSTRUCTED LEAVES",
        tipsNote: "ignoring these tips may result\nin weird and bad results",
        seeExamples: "SEE EXAMPLES",
        snapTips2Title: "MORE SNAP TIPS!",
        goodExamples: "GOOD EXAMPLES",
        badExamples: "AVOID THESE PICTURES",
        start: "START",
        startIcon: "media/camera_icon.png"
    },
    fil: {
        continue: "Magpatuloy",
        capture: "KUHANAN",
        or: "o",
        upload: "MAG-UPLOAD",
        myLeaves: "MY PILI LEAVES",
        installApp: "I-Install ang APP",
        rimuImage: "media/rimu-kumusta.png",
        rimuPeeking: "media/rimu_peeking-L.png",
        stepsTitle: "Idagdag ang PiliCheck sa iyong Home Screen",
        iosStep1: "Pindutin ang Share button (o ••• tapos Share).",
        iosStep2: "Pindutin ang \"Add to Home Screen\".",
        iosStep3: "Pindutin ang \"Add\".",
        firefoxStep1: "Pindutin ang menu button (⋮).",
        firefoxStep2: "Pindutin ang \"Add to Home screen\" (o \"Install\").",
        firefoxStep3: "Pindutin ang \"Add\".",
        notSupported: "Hindi ma-install ang app sa browser na ito. Buksan ang website na ito sa Chrome (Android) o Safari (iPhone).",
        maybeInstalled: "Maaaring naka-install na ang PiliCheck sa device na ito. Hanapin ito sa iyong mga app.",
        ok: "OK",
        installPromptText: "Idagdag ang PiliCheck sa iyong home screen para sa mas magandang karanasan!",
        cancel: "KANSELA",
        install: "I-INSTALL",
        snapTipsTitle: "PAYO SA PAGKUHA",
        tip1: "GUMAMIT LAMANG NG\nISANG DAHON PILI",
        tip2: "GUMAMIT NG SAPAT NA\nILAW",
        tip3: "PANATILIHING MALINAW\nAT NAKATUTOK ANG DAHON",
        tip4: "PUNUIN ANG MALAKING\nBAHAGI NG FRAME",
        tip5: "IWASAN ANG MALABO O\nNAKAHARANG SA DAHON",
        tipsNote: "ang hindi pagsunod ng mga payo na\nito ay maaring magdulot ng kakaiba\nat hindi magandang resulta.",
        seeExamples: "HALIMBAWA",
        snapTips2Title: "PAYO SA PAGKUHA",
        goodExamples: "MAGANDANG HALIMBAWA",
        badExamples: "IWASAN ANG MGA LARAWAN NA ITO",
        start: "SIMULAN",
        startIcon: "media/camera_icon.png"
    }
};

// Text that is different when the SnapTips screens are opened from uploadBtn.
// The photo was already taken, so the tips are written in the past tense.
// Any key not listed here uses the normal text above.
const uploadTranslations = {
    en: {
        tip1: "PHOTO HAS ONLY\n1 PILI LEAF",
        tip2: "USED SUFFICIENT\nLIGHTING",
        tip3: "KEPT THE LEAF\nIN FOCUS",
        tip4: "FILLED MOST OF\nTHE FRAME",
        tip5: "LEAF IS NOT BLURRY OR\nHEAVILY OBSTRUCTED",
        start: "UPLOAD",
        startIcon: "media/upload_photo.png"
    },
    fil: {
        snapTipsTitle: "PAYO SA PAG-UPLOAD",
        snapTips2Title: "PAYO SA PAG-UPLOAD",
        tip1: "ISANG DAHON PILI LAMANG\nANG NASA LARAWAN",
        tip2: "SAPAT ANG ILAW\nSA LARAWAN",
        tip3: "MALINAW AT NAKATUTOK\nANG DAHON",
        tip4: "PUNO NG DAHON ANG\nKARAMIHAN NG FRAME",
        tip5: "HINDI MALABO O\nNAKAHARANG ANG DAHON",
        start: "MAG-UPLOAD",
        startIcon: "media/upload_photo.png"
    }
};

// Which button opened the SnapTips screens: "capture" or "upload".
// Saved for this visit so a refresh keeps the same texts.
let tipsMode = sessionStorage.getItem("tipsMode") || "capture";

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

// Returns the text (or picture path) for a key in the given language.
// In upload mode, the upload version is used if there is one.
function getTranslation(language, key) {
    const uploadValue = tipsMode === "upload" ? uploadTranslations[language][key] : undefined;
    return uploadValue || translations[language][key];
}

// Puts the matching translation into every element with data-text.
// In upload mode, the upload texts are used where they exist.
function applyLanguage(language) {
    document.documentElement.lang = language;

    // Lets the CSS style upload mode differently (like the smaller bubble text).
    document.documentElement.dataset.mode = tipsMode;

    document.querySelectorAll("[data-text]").forEach((element) => {
        element.textContent = getTranslation(language, element.dataset.text);
    });

    // Some pictures differ per language or mode (like Rimu's greeting), so swap them too.
    document.querySelectorAll("[data-image]").forEach((image) => {
        image.src = getTranslation(language, image.dataset.image);
    });

    // Show only the flag for the OTHER language.
    languageButtons.forEach((button) => {
        button.hidden = button.dataset.language === language;
    });

    // Remember the language for the next visit.
    localStorage.setItem("language", language);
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

// Shows a screen right away (no fade) and remembers it for this visit,
// so refreshing the page stays on the same screen.
function showScreen(screen) {
    currentScreen.hidden = true;
    screen.hidden = false;
    currentScreen = screen;
    window.scrollTo(0, 0);
    sessionStorage.setItem("currentScreen", screen.id);
}

// Fades from the current screen to another screen.
async function goToScreen(nextScreen) {
    await fadeAndChange(() => showScreen(nextScreen));
    showInstallPromptOnce();
}

// Fades the current screen while changing the language.
function switchLanguage(language) {
    fadeAndChange(() => applyLanguage(language));
}

// Opens SnapTipsScreen_1 with the texts for capturing ("capture")
// or for uploading ("upload") a photo.
function openSnapTips(mode) {
    fadeAndChange(() => {
        tipsMode = mode;
        sessionStorage.setItem("tipsMode", mode);
        applyLanguage(document.documentElement.lang);
        showScreen(snapTipsScreen1);
    });
}

// ------------------------------
// BUTTONS
// ------------------------------

continueBtn.addEventListener("click", () => goToScreen(homeScreen));

// Both buttons show the SnapTips screens, with texts for capturing or uploading.
captureBtn.addEventListener("click", () => openSnapTips("capture"));
uploadBtn.addEventListener("click", () => openSnapTips("upload"));

snapTipsBackBtn.addEventListener("click", () => goToScreen(homeScreen));
seeExamplesBtn.addEventListener("click", () => goToScreen(snapTipsScreen2));
snapTips2BackBtn.addEventListener("click", () => goToScreen(snapTipsScreen1));

// These open blank screens for now, until their designs are ready.
// startBtn leads to the camera or to uploading, depending on which button opened the tips.
startBtn.addEventListener("click", () => {
    goToScreen(tipsMode === "upload" ? uploadScreen : cameraScreen);
});
myLeavesBtn.addEventListener("click", () => goToScreen(myLeavesScreen));

languageButtons.forEach((button) => {
    button.addEventListener("click", () => switchLanguage(button.dataset.language));
});

// ------------------------------
// INSTALL APP BUTTON
// ------------------------------

// Saved install prompt from the browser (Android / desktop Chrome and Edge).
let installPrompt = null;

// True when the app is installed: either it was opened as the installed app,
// or (checked below) the browser reports that it is installed.
let isInstalledApp =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

// iPhones and iPads (newer iPads report themselves as a Mac with a touch screen).
const isIOS =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);

// Firefox on Android can install the app, but only through its own menu.
const isFirefoxAndroid =
    navigator.userAgent.includes("Android") && navigator.userAgent.includes("Firefox/");

// Chrome, Edge, Samsung Internet, etc. (but not apps' built-in browsers).
const brands = navigator.userAgentData ? navigator.userAgentData.brands.map((b) => b.brand) : [];
const isChromiumBrowser = brands.includes("Chromium") && !brands.includes("Android WebView");

// Hides the install button and prompt because the app is already installed.
function markAsInstalled() {
    isInstalledApp = true;
    installAppBtn.hidden = true;
    installPromptPopup.hidden = true;
}

if (isInstalledApp) {
    markAsInstalled();
}

// In a normal browser tab, ask the browser whether the app is installed.
// (Supported by Chrome and Edge; other browsers skip this check.)
if (!isInstalledApp && "getInstalledRelatedApps" in navigator) {
    navigator.getInstalledRelatedApps()
        .then((apps) => {
            if (apps.length > 0) {
                markAsInstalled();
            }
        })
        .catch(() => {
            // If the check fails, just keep showing the button.
        });
}

// The browser says the app can be installed: keep its prompt for our buttons.
window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    showInstallPromptOnce(); // In case HomeScreen is already open.
});

// Hide the install button and prompt once the app has been installed.
window.addEventListener("appinstalled", () => {
    markAsInstalled();
    installPrompt = null;
});

// Shows the popup with one of its messages:
// "ios" or "firefox" (steps), "maybeInstalled", or "notSupported".
function showInstallPopup(message) {
    iosSteps.hidden = message !== "ios";
    firefoxSteps.hidden = message !== "firefox";
    installMaybeInstalled.hidden = message !== "maybeInstalled";
    installNotSupported.hidden = message !== "notSupported";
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
            showInstallPopup("notSupported");
        }
        installPrompt = null; // A prompt can only be used once.
    } else if (isIOS) {
        showInstallPopup("ios");
    } else if (isFirefoxAndroid) {
        showInstallPopup("firefox");
    } else if (isChromiumBrowser) {
        // Chrome/Edge can install, so no prompt usually means it's already installed.
        showInstallPopup("maybeInstalled");
    } else {
        showInstallPopup("notSupported");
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
// INSTALL PROMPT POPUP
// ------------------------------

// Asks the user to install the app, once per visit, when HomeScreen is open.
// Only shown where installing can work, and never inside the installed app.
function showInstallPromptOnce() {
    const canInstall = installPrompt !== null || isIOS || isFirefoxAndroid;

    if (currentScreen !== homeScreen || isInstalledApp || !canInstall) return;
    if (sessionStorage.getItem("installPromptShown")) return;

    sessionStorage.setItem("installPromptShown", "yes");
    installPromptPopup.hidden = false;
}

promptCancelBtn.addEventListener("click", () => {
    installPromptPopup.hidden = true;
});

// "Install" does the same as installAppBtn.
promptInstallBtn.addEventListener("click", () => {
    installPromptPopup.hidden = true;
    installApp();
});

// ------------------------------
// STARTING THE APP
// ------------------------------

// Use the language chosen on the last visit (saved in localStorage),
// or English on the first visit. This also applies the upload texts after a refresh.
const savedLanguage = localStorage.getItem("language");
applyLanguage(savedLanguage === "fil" ? "fil" : "en");

// After a refresh, return to the screen the user was on.
// sessionStorage is cleared when the site is closed, so a new visit
// always starts at E.ContinueScreen.
let savedScreen = document.getElementById(sessionStorage.getItem("currentScreen"));

// For now, the blank screens go back to HomeScreen after a refresh.
// Remove a screen from this list once it has real content.
const placeholderScreens = [cameraScreen, uploadScreen, myLeavesScreen];
if (placeholderScreens.includes(savedScreen)) {
    savedScreen = homeScreen;
}

if (savedScreen && savedScreen.classList.contains("screen")) {
    showScreen(savedScreen);
    showInstallPromptOnce();
}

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
