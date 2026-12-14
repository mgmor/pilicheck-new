// ------------------------------
// ELEMENTS
// ------------------------------

const languageScreen = document.getElementById("languageScreen");
const continueScreen = document.getElementById("continueScreen");
const permsScreen = document.getElementById("permsScreen");
const homeScreen = document.getElementById("homeScreen");
const snapTipsScreen1 = document.getElementById("snapTipsScreen1");
const snapTipsScreen2 = document.getElementById("snapTipsScreen2");
const captureScreen = document.getElementById("captureScreen");
const scanScreen = document.getElementById("scanScreen");
const scanningScreen = document.getElementById("scanningScreen");
const scannedScreenH = document.getElementById("scannedScreenH");
const scannedScreenD = document.getElementById("scannedScreenD");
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
const captureBackBtn = document.getElementById("captureBackBtn");
const helpBtn = document.getElementById("helpBtn");
const takePhotoBtn = document.getElementById("takePhotoBtn");
const pickPhotoBtn = document.getElementById("pickPhotoBtn");
const takePhotoText = takePhotoBtn.querySelector("span");
const scanBackBtn = document.getElementById("scanBackBtn");
const analyzeBtn = document.getElementById("analyzeBtn");
const downloadBtn = document.getElementById("downloadBtn");
const cancelScanBtn = document.getElementById("cancelScanBtn");
const scanningDots = document.querySelectorAll(".scanning-dot");
const myLeavesBackBtn = document.getElementById("myLeavesBackBtn");
const leafList = document.getElementById("leafList");
const noLeavesText = document.getElementById("noLeavesText");
const resultPhotoH = document.getElementById("resultPhotoH");
const resultDownloadBtnH = document.getElementById("resultDownloadBtnH");
const healthyPercent = document.getElementById("healthyPercent");
const scanAnotherBtnH = document.getElementById("scanAnotherBtnH");
const resultBackBtnD = document.getElementById("resultBackBtnD");
const resultPhotoD = document.getElementById("resultPhotoD");
const resultDownloadBtnD = document.getElementById("resultDownloadBtnD");
const diseasePercent = document.getElementById("diseasePercent");
const diseaseName = document.getElementById("diseaseName");
const severityText = document.getElementById("severityLevel");
const keySymptoms = document.getElementById("keySymptoms");
const drawerWhatHappened = document.getElementById("drawerWhatHappened");
const drawerAboutResult = document.getElementById("drawerAboutResult");
const drawerWhatCanIDo = document.getElementById("drawerWhatCanIDo");
const drawerPrevent = document.getElementById("drawerPrevent");
const drawerSomethingElse = document.getElementById("drawerSomethingElse");
const drawerExpertIntro = document.getElementById("drawerExpertIntro");
const drawerExpertPoints = document.getElementById("drawerExpertPoints");
const drawerExpertBring = document.getElementById("drawerExpertBring");
const sourcesBtn = document.getElementById("sourcesBtn");
const sourcesBox = document.getElementById("sourcesBox");
const sourcesList = document.getElementById("sourcesList");
const learnMoreBtn = document.getElementById("learnMoreBtn");
const diseaseDrawer = document.getElementById("diseaseDrawer");
const drawerCloseBtn = document.getElementById("drawerCloseBtn");
const drawerScroll = document.getElementById("drawerScroll");
const drawerScrollThumb = document.getElementById("drawerScrollThumb");
const leafPopup = document.getElementById("leafPopup");
const leafPopupContent = document.getElementById("leafPopupContent");
const leafPopupCloseBtn = document.getElementById("leafPopupCloseBtn");
const deleteConfirmPopup = document.getElementById("deleteConfirmPopup");
const deleteConfirmText = document.getElementById("deleteConfirmText");
const deleteCancelBtn = document.getElementById("deleteCancelBtn");
const deleteConfirmBtn = document.getElementById("deleteConfirmBtn");
const downloadOrText = document.getElementById("downloadOrText");
const cameraPreview = document.getElementById("cameraPreview");
const scanPhoto = document.getElementById("scanPhoto");
const photoInput = document.getElementById("photoInput");
const allowBtn = document.getElementById("allowBtn");
const allowText = document.getElementById("allowText");
const allowCheck = document.getElementById("allowCheck");
const languageButtons = document.querySelectorAll(".lang-btn");
const chooseLanguageButtons = document.querySelectorAll(".choose-lang-btn");

const installPopup = document.getElementById("installPopup");
const iosSteps = document.getElementById("iosSteps");
const firefoxSteps = document.getElementById("firefoxSteps");
const installNotSupported = document.getElementById("installNotSupported");
const installMaybeInstalled = document.getElementById("installMaybeInstalled");
const popupCloseBtn = document.getElementById("popupCloseBtn");

const cameraPerm = document.getElementById("cameraPerm");
const cameraPermIcon = document.getElementById("cameraPermIcon");
const cameraBlockedPopup = document.getElementById("cameraBlockedPopup");
const iosBlockedSteps = document.getElementById("iosBlockedSteps");
const otherBlockedSteps = document.getElementById("otherBlockedSteps");
const cameraDoneBtn = document.getElementById("cameraDoneBtn");
const cameraErrorPopup = document.getElementById("cameraErrorPopup");
const noCameraMessage = document.getElementById("noCameraMessage");
const attachCameraMessage = document.getElementById("attachCameraMessage");
const cameraNotSupportedMessage = document.getElementById("cameraNotSupportedMessage");
const cameraErrorOkBtn = document.getElementById("cameraErrorOkBtn");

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
        startIcon: "media/camera_icon.png",
        permsTitle: "Please allow all of the\nfollowing permissions\nfor PiliCheck to work\nproperly!",
        cameraAccess: "Camera Access",
        cameraDesc: "To be able to\ntake pictures.",
        galleryAccess: "Gallery Access",
        galleryDesc: "To be able to\nupload your own\nPili leaf pictures.",
        allow: "ALLOW",
        cameraBlockedTitle: "Camera access is blocked",
        blockedStep1: "Tap the lock (or ⓘ) icon beside the website address.",
        blockedStep2: "Tap \"Permissions\" or \"Site settings\".",
        blockedStep3: "Set Camera to \"Allow\", then tap DONE.",
        iosBlockedStep1: "Open the Settings app, then go to Safari (Apps → Safari on newer iPhones).",
        iosBlockedStep2: "Tap \"Camera\" and choose \"Allow\".",
        iosBlockedStep3: "Come back here and tap DONE.",
        done: "DONE",
        help: "? Help",
        next: "NEXT",
        analyze: "ANALYZE",
        analyzing: "ANALYZING",
        cancelScan: "CANCEL",
        myLeavesTitle: "my pili leaves.",
        leafName: "Pili Leaf #",
        healthy: "HEALTHY",
        diseased: "DISEASED",
        noLeaves: "No scanned Pili leaf yet...",
        deleteLeaf: "delete",
        deleteQuestion: "Delete ",
        deleteConfirm: "DELETE",
        noDisease: "No Disease Detected.",
        cleanSurface: "Normal and clean\nleaf surface.",
        recommendedAction: "Recommended Action:",
        healthyAction: "Continue regular watering,\nsunlight exposure, and\nstandard soil fertilization.",
        scanAnother: "SCAN ANOTHER",
        lowConfidence: "PiliCheck is not sure about this result.",
        severityLevel: "Severity Level:",
        keySymptoms: "Key Symptoms:",
        learnMore: "LEARN MORE",
        close: "CLOSE",
        whatHappened: "WHAT HAPPENED?",
        whatCanIDo: "WHAT CAN I DO?",
        aboutResult: "About this result:",
        prevent: "How to prevent it",
        somethingElse: "COULD IT BE SOMETHING ELSE?",
        expertHelp: "WHEN TO GET EXPERT HELP",
        showSources: "SHOW SOURCES",
        downloadImage: "DOWNLOAD IMAGE",
        noCamera: "No camera was found on this device. You can still upload photos.",
        attachCamera: "Attach a camera first then click \"OKAY\" below and click \"CAPTURE\" button again.",
        okay: "OKAY",
        retake: "RETAKE",
        notSuitableTitle: "IMAGE IS NOT\nSUITABLE!",
        notSuitableMessage: "Only Pili Leaf\ncan be scanned!",
        invalidTitle: "IMAGE IS\nINVALID",
        invalidMessage: "The image is not a\nleaf nor a plant!",
        cameraNotSupported: "This browser can't use the camera. Please open PiliCheck in Chrome (Android) or Safari (iPhone)."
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
        startIcon: "media/camera_icon.png",
        permsTitle: "Pakipayagan ang lahat ng\nsumusunod na pahintulot\npara gumana nang maayos\nang PiliCheck!",
        cameraAccess: "Access sa Camera",
        cameraDesc: "Para makakuha ng\nmga larawan.",
        galleryAccess: "Access sa Gallery",
        galleryDesc: "Para makapag-upload\nng sarili mong mga\nlarawan ng dahon\nng Pili.",
        allow: "PAYAGAN",
        cameraBlockedTitle: "Naka-block ang access sa camera",
        blockedStep1: "I-tap ang icon ng kandado (o ⓘ) sa tabi ng address ng website.",
        blockedStep2: "I-tap ang \"Permissions\" o \"Site settings\".",
        blockedStep3: "Gawing \"Allow\" ang Camera, saka i-tap ang TAPOS NA.",
        iosBlockedStep1: "Buksan ang Settings, saka pumunta sa Safari (Apps → Safari sa mas bagong iPhone).",
        iosBlockedStep2: "I-tap ang \"Camera\" at piliin ang \"Allow\".",
        iosBlockedStep3: "Bumalik dito at i-tap ang TAPOS NA.",
        done: "TAPOS NA",
        help: "? Tulong",
        next: "SUSUNOD",
        analyze: "SURIIN",
        analyzing: "SINUSURI",
        cancelScan: "I-KANSELA",
        myLeavesTitle: "my pili leaves.",
        leafName: "Dahong Pili #",
        healthy: "MALUSOG",
        diseased: "MAY SAKIT",
        noLeaves: "Wala pang na-scan na dahon ng Pili...",
        deleteLeaf: "tanggalin",
        deleteQuestion: "Tanggalin ang ",
        deleteConfirm: "TANGGALIN",
        noDisease: "Walang Nakitang Sakit.",
        cleanSurface: "Normal at malinis ang\nibabaw ng dahon.",
        recommendedAction: "Inirerekomendang Gawin:",
        healthyAction: "Ipagpatuloy ang regular na\npagdidilig, pagpapaaraw, at\nkaraniwang pag-aabono ng lupa.",
        scanAnother: "MAG-SCAN MULI",
        lowConfidence: "Hindi sigurado ang PiliCheck sa resultang ito.",
        // ScannedScreenD (from PiliCheck_Disease_Content.md).
        severityLevel: "Antas ng Sakit:",
        keySymptoms: "Pangunahing Sintomas:",
        learnMore: "ALAMIN PA",
        close: "ISARA",
        whatHappened: "ANO ANG NANGYARI?",
        whatCanIDo: "ANO ANG MAGAGAWA KO?",
        aboutResult: "Tungkol sa resultang ito:",
        prevent: "Paano ito maiiwasan?",
        somethingElse: "MAAARI KAYANG IBANG SAKIT ITO?",
        expertHelp: "KAILAN HIHINGI NG TULONG SA EKSPERTO?",
        showSources: "TINGNAN ANG PINAGKUNAN",
        downloadImage: "I-DOWNLOAD",
        noCamera: "Walang nakitang camera sa device na ito. Maaari ka pa ring mag-upload ng mga larawan.",
        attachCamera: "Magkabit muna ng camera, saka pindutin ang \"SIGE\" sa ibaba at pindutin muli ang \"KUHANAN\".",
        okay: "SIGE",
        retake: "KUHANAN ULIT",
        notSuitableTitle: "HINDI ANGKOP\nANG LARAWAN!",
        notSuitableMessage: "Dahon ng Pili lang ang maaaring i-scan!",
        invalidTitle: "HINDI WASTO\nANG LARAWAN",
        invalidMessage: "Ang larawan ay hindi dahon o halaman!",
        cameraNotSupported: "Hindi magamit ng browser na ito ang camera. Buksan ang PiliCheck sa Chrome (Android) o Safari (iPhone)."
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
        startIcon: "media/upload_photo.svg"
    },
    fil: {
        snapTipsTitle: "PAYO SA PAG-UPLOAD",
        snapTips2Title: "PAYO SA PAG-UPLOAD",
        tip1: "ISANG DAHON PILI LAMANG\nANG NASA LARAWAN",
        tip2: "SAPAT ANG ILAW\nSA LARAWAN",
        tip3: "MALINAW AT NAKATUTOK\nANG DAHON",
        tip4: "PUNO NG DAHON ANG\nKARAMIHAN NG FRAME",
        tip5: "HINDI MALABO O\nNAHAHARANGAN ANG DAHON",
        start: "MAG-UPLOAD",
        startIcon: "media/upload_photo.svg"
    }
};

// Which texts the SnapTips screens show: "capture" or "upload".
// Saved for this visit so a refresh keeps the same texts.
let tipsMode = sessionStorage.getItem("tipsMode") || "capture";

// Which button opened the SnapTips screens: "capture" or "upload" (HomeScreen),
// or "help" (helpBtn on CaptureScreen, which shows the tips in a different order).
let tipsFlow = sessionStorage.getItem("tipsFlow") || "capture";

// Fade duration in milliseconds.
const FADE_TIME = 150;

// Slower fade used when PermsScreen leaves on its own.
const SLOW_FADE_TIME = 600;

// How long the green tick stays visible before PermsScreen leaves.
const ALLOWED_PAUSE = 1500;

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

// How long a popup's closing animation takes (same as in the CSS).
const POPUP_CLOSE_TIME = 180;

// Shows a popup; its opening animation (in the CSS) plays by itself.
function showPopup(popup) {
    // If the popup is still closing, hide it fully first so the opening animation starts over.
    if (popup.classList.contains("closing")) {
        popup.hidden = true;
        popup.classList.remove("closing");
        popup.offsetHeight; // Makes the browser notice the popup was hidden.
    }
    popup.hidden = false;
}

// Plays a popup's closing animation, then hides it.
function hidePopup(popup) {
    if (popup.hidden) return;

    popup.classList.add("closing");
    setTimeout(() => {
        // Only hide it if it wasn't opened again in the meantime.
        if (popup.classList.contains("closing")) {
            popup.hidden = true;
            popup.classList.remove("closing");
        }
    }, POPUP_CLOSE_TIME);
}

// ------------------------------
// ANIMATION SWITCHES
// ------------------------------

// Each extra animation can be turned off here by changing true to false.
//   buttonPress:     buttons shrink a little while pressed and spring back
//   screenSlide:     screens slide a little while fading (up = forward, down = back)
//   contentSequence: a screen's parts (and the leaf cards) appear one after another
//   smallTouches:    the percent counts up, bottom buttons rise in,
//                    the round download button pops, deleted leaf cards shrink away
const ANIMATIONS = {
    buttonPress: true,
    screenSlide: true,
    contentSequence: true,
    smallTouches: true
};

// Phones set to "reduce motion" get none of the extra animations.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Adds a class like "anim-buttonPress" to the page for each animation that is on,
// so the CSS only plays the animations that are switched on.
Object.keys(ANIMATIONS).forEach((name) => {
    document.documentElement.classList.toggle("anim-" + name, ANIMATIONS[name] && !reduceMotion);
});

// True when the given animation is switched on.
function isAnimationOn(name) {
    return document.documentElement.classList.contains("anim-" + name);
}

// iPhones only show the pressed look (:active in the CSS) when the page listens for touches.
document.addEventListener("touchstart", () => {}, { passive: true });

// Makes the visible children of an element fade and rise in one after another
// (each waits a little longer, set by --order in the CSS).
function revealChildren(parent) {
    if (!isAnimationOn("contentSequence")) return;

    const items = [...parent.children].filter((child) => getComputedStyle(child).display !== "none");
    items.forEach((child, index) => {
        // After 8 items, the rest appear together so long lists don't take too long.
        child.style.setProperty("--order", Math.min(index, 8));
    });

    // Start hidden, then let the CSS transition bring each child in.
    parent.classList.remove("revealing");
    parent.classList.add("reveal-start");
    parent.offsetHeight; // Makes the browser apply the hidden starting look first.
    parent.classList.replace("reveal-start", "revealing");
    setTimeout(() => parent.classList.remove("revealing"), 1200);
}

// Counts a percent text up from 0% to the given number.
function countUp(element, target) {
    if (!isAnimationOn("smallTouches")) return;

    const duration = 900;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        // Starts fast and slows down near the end.
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(eased * target) + "%";
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

// Plays a quick "pop" on a button (see .popping in the CSS).
function popButton(button) {
    if (!isAnimationOn("smallTouches")) return;

    button.classList.remove("popping");
    button.offsetHeight; // Lets the pop restart if tapped again quickly.
    button.classList.add("popping");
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

    // In the Help tips, the first SnapTips screen has "NEXT" instead of "SEE EXAMPLES".
    seeExamplesBtn.dataset.text = tipsFlow === "help" && tipsMode === "capture" ? "next" : "seeExamples";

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

    // The disease result's texts come from js/diseases.js, so they are changed separately.
    if (shownDisease) {
        showDiseaseTexts();
    }

    // Longer or shorter texts can change whether the screen fits.
    fitScreenHeight(currentScreen);
}

// ------------------------------
// SCREEN SWITCHING
// ------------------------------

// Fades out the current screen, runs an optional change
// (like switching to another screen), then fades back in.
// fadeTime is optional; the normal quick fade is used without it.
// slide is "forward", "back" or "none" (used by the screenSlide animation).
async function fadeAndChange(changeWhileHidden, fadeTime = FADE_TIME, slide = "none") {
    if (isTransitioning) return;
    isTransitioning = true;

    // Tells the CSS how long the fade should take and which way to slide.
    document.documentElement.style.setProperty("--fade-time", fadeTime + "ms");
    document.documentElement.dataset.slide = slide;

    currentScreen.classList.add("faded");
    await wait(fadeTime);

    changeWhileHidden();

    // Start invisible (and, when sliding, a little off to the side it comes from), then fade in.
    currentScreen.classList.add("faded", "entering");
    currentScreen.offsetHeight; // Forces the browser to apply the starting look.
    currentScreen.classList.remove("faded", "entering");
    await wait(fadeTime);

    isTransitioning = false;
}

// Which way the next screen change slides: back arrows set "back".
let nextSlide = "forward";

// Runs before the back arrows' own click code, so the change after it slides back.
document.addEventListener("click", (event) => {
    if (event.target.closest(".back-btn")) {
        nextSlide = "back";
    }
}, true);

// Shows a screen right away (no fade) and remembers it for this visit,
// so refreshing the page stays on the same screen.
function showScreen(screen) {
    // The camera only runs while CaptureScreen is shown.
    if (screen === captureScreen) {
        startCamera();
    } else {
        stopCamera();
    }

    // The AI model starts loading when a photo is shown, so ANALYZE is quicker.
    // It waits until ScanScreen is fully shown, because loading briefly freezes the page.
    if (screen === scanScreen) {
        waitUntilShown().then(() => {
            if (currentScreen !== scanScreen) return;
            loadModel().catch((error) => console.warn("The AI model could not be loaded yet:", error));
        });
    }

    // The loading animation and timer only run while ScanningScreen is shown.
    if (screen === scanningScreen) {
        startScanning();
    } else {
        stopScanning();
    }

    // MyPiliLeaves loads the saved leaves every time it is opened (the cards appear one by one).
    if (screen === myLeavesScreen) {
        showLeafList(true);
    }

    // During a screen change, the new screen starts faded out
    // (and, when sliding, a little off to the side it comes from).
    if (isTransitioning) {
        screen.classList.add("faded", "entering");
    }

    currentScreen.hidden = true;
    screen.hidden = false;
    currentScreen = screen;
    fitScreenHeight(screen);
    window.scrollTo(0, 0);
    sessionStorage.setItem("currentScreen", screen.id);
}

// Waits until the screen that is fading in is fully shown and drawn
// (the fade time, then two drawn frames). Heavy work started after this
// can no longer leave the screen blank.
async function waitUntilShown() {
    await wait(FADE_TIME);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

// ------------------------------
// FITTING SCREENS TO SHORT PHONES
// ------------------------------

// If a screen is taller than the visible area (for example inside a phone browser
// with its address bar), the empty gaps between its parts (--g in the CSS) are made
// smaller, just enough for everything to fit without scrolling.
// MyPiliLeaves is left alone because its list is meant to scroll.
function fitScreenHeight(screen) {
    if (!screen || screen === myLeavesScreen) return;

    // Measures the screen with full gaps, and with no gaps at all.
    // ("measuring" lets the screen be only as tall as its parts.)
    document.documentElement.classList.add("measuring");
    screen.style.removeProperty("--g");
    const heightWithGaps = screen.offsetHeight;
    const visibleHeight = window.innerHeight;

    if (heightWithGaps > visibleHeight) {
        screen.style.setProperty("--g", "0px");
        const heightWithoutGaps = screen.offsetHeight;
        const gapsHeight = heightWithGaps - heightWithoutGaps;

        // How much of each gap can stay (between 0 = no gaps and 1 = full gaps).
        const gapShare = gapsHeight > 0
            ? Math.min(1, Math.max(0, (visibleHeight - heightWithoutGaps) / gapsHeight))
            : 1;
        screen.style.setProperty("--g", "calc(var(--u) * " + gapShare.toFixed(4) + ")");
    }

    document.documentElement.classList.remove("measuring");
}

// Checks again when the visible area changes (like the address bar hiding or
// the phone turning) and once the fonts have loaded (they change text heights).
window.addEventListener("resize", () => fitScreenHeight(currentScreen));
document.fonts.ready.then(() => fitScreenHeight(currentScreen));

// Gives the slide direction for this screen change and resets it to "forward".
function takeSlide() {
    const slide = nextSlide;
    nextSlide = "forward";
    return slide;
}

// Shows a screen (while it is faded out) and starts its entrance animations.
function enterScreen(screen) {
    showScreen(screen);

    // The screen's parts appear one after another
    // (MyPiliLeaves does this for its cards instead, in showLeafList).
    if (screen !== myLeavesScreen) {
        revealChildren(screen);
    }

    // Lets the bottom buttons (SCAN ANOTHER, LEARN MORE) rise into place.
    if (isAnimationOn("smallTouches")) {
        screen.classList.add("rising");
        setTimeout(() => screen.classList.remove("rising"), 1000);
    }
}

// Fades from the current screen to another screen.
async function goToScreen(nextScreen, fadeTime = FADE_TIME) {
    await fadeAndChange(() => enterScreen(nextScreen), fadeTime, takeSlide());
    showInstallPromptOnce();
}

// Fades the current screen while changing the language.
function switchLanguage(language) {
    rememberLanguage(language);
    fadeAndChange(() => applyLanguage(language));
}

// Saves the chosen language for the next visit.
// (Until one is saved, the app starts at LanguageScreen.)
function rememberLanguage(language) {
    localStorage.setItem("language", language);
}

// Sets which tips flow and texts the SnapTips screens use, and updates the texts.
function setTips(flow, mode) {
    tipsFlow = flow;
    tipsMode = mode;
    sessionStorage.setItem("tipsFlow", flow);
    sessionStorage.setItem("tipsMode", mode);
    applyLanguage(document.documentElement.lang);
}

// Fades to a SnapTips screen with the given flow and texts.
function goToTips(screen, flow, mode) {
    fadeAndChange(() => {
        setTips(flow, mode);
        enterScreen(screen);
    }, FADE_TIME, takeSlide());
}

// Opens SnapTipsScreen_1 with the texts for capturing ("capture")
// or for uploading ("upload") a photo.
function openSnapTips(mode) {
    goToTips(snapTipsScreen1, mode, mode);
}

// The SnapTips screens only open by themselves until the user has gone through
// them once (tapped START or UPLOAD). Each button remembers this separately,
// and it is kept on the device until the browser's site data is cleared.
function hasSeenTips(mode) {
    return localStorage.getItem(mode + "TipsSeen") === "yes";
}

// True when CaptureScreen was opened from the tips, so its back arrow returns there.
let captureFromTips = sessionStorage.getItem("captureFromTips") === "yes";

function setCaptureFromTips(fromTips) {
    captureFromTips = fromTips;
    sessionStorage.setItem("captureFromTips", fromTips ? "yes" : "no");
}

// HomeScreen's CAPTURE: the tips the first time, then straight to CaptureScreen.
function openCaptureFlow() {
    if (hasSeenTips("capture")) {
        setCaptureFromTips(false);
        goToScreen(captureScreen);
    } else {
        openSnapTips("capture");
    }
}

// ------------------------------
// BUTTONS
// ------------------------------

// Continue skips PermsScreen when the camera is already allowed.
continueBtn.addEventListener("click", async () => {
    const cameraState = await getCameraPermission();
    goToScreen(cameraState === "granted" ? homeScreen : permsScreen);
});

// HomeScreen's UPLOAD: the upload tips the first time, then straight to the photo picker.
uploadBtn.addEventListener("click", () => {
    if (hasSeenTips("upload")) {
        openPhotoPicker("home");
    } else {
        openSnapTips("upload");
    }
});

// Help order: capture tips (NEXT) -> upload tips (SEE EXAMPLES) -> examples (START).
// Each back arrow goes one step back; the first one returns to CaptureScreen.
helpBtn.addEventListener("click", () => goToTips(snapTipsScreen1, "help", "capture"));

snapTipsBackBtn.addEventListener("click", () => {
    if (tipsFlow === "help" && tipsMode === "upload") {
        goToTips(snapTipsScreen1, "help", "capture");
    } else if (tipsFlow === "help") {
        goToScreen(captureScreen);
    } else {
        goToScreen(homeScreen);
    }
});

seeExamplesBtn.addEventListener("click", () => {
    if (tipsFlow === "help" && tipsMode === "capture") {
        goToTips(snapTipsScreen1, "help", "upload");
    } else if (tipsFlow === "help") {
        // The examples screen uses the capture texts, since START returns to the camera.
        goToTips(snapTipsScreen2, "help", "capture");
    } else {
        goToScreen(snapTipsScreen2);
    }
});

snapTips2BackBtn.addEventListener("click", () => {
    if (tipsFlow === "help") {
        goToTips(snapTipsScreen1, "help", "upload");
    } else {
        goToScreen(snapTipsScreen1);
    }
});

// START opens CaptureScreen; from HomeScreen's UPLOAD it opens the photo picker instead.
// Reaching START also means this set of tips has been gone through.
startBtn.addEventListener("click", () => {
    if (tipsFlow === "upload") {
        localStorage.setItem("uploadTipsSeen", "yes");
        openPhotoPicker("uploadFlow");
    } else {
        if (tipsFlow === "capture") {
            localStorage.setItem("captureTipsSeen", "yes");
            setCaptureFromTips(true);
        }
        goToScreen(captureScreen);
    }
});

// Back from CaptureScreen: to the tips if it was opened from them, otherwise HomeScreen.
captureBackBtn.addEventListener("click", () => {
    setRetake(false);
    if (captureFromTips) {
        goToTips(snapTipsScreen2, "capture", "capture");
    } else {
        goToScreen(homeScreen);
    }
});
takePhotoBtn.addEventListener("click", takePhoto);
pickPhotoBtn.addEventListener("click", () => openPhotoPicker("picked"));

// Back from ScanScreen: to the tips or HomeScreen if the photo came from HomeScreen's UPLOAD,
// otherwise to the camera.
scanBackBtn.addEventListener("click", () => {
    if (photoSource === "uploadFlow") {
        goToScreen(snapTipsScreen2);
    } else if (photoSource === "home") {
        goToScreen(homeScreen);
    } else {
        goToScreen(captureScreen);
    }
});
downloadBtn.addEventListener("click", downloadPhoto);

analyzeBtn.addEventListener("click", () => goToScreen(scanningScreen));
myLeavesBtn.addEventListener("click", () => goToScreen(myLeavesScreen));

languageButtons.forEach((button) => {
    button.addEventListener("click", () => switchLanguage(button.dataset.language));
});

// LanguageScreen's English and Filipino: use that language, then go to E.ContinueScreen.
chooseLanguageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        rememberLanguage(button.dataset.language);
        fadeAndChange(() => {
            applyLanguage(button.dataset.language);
            enterScreen(continueScreen);
        }, FADE_TIME, takeSlide());
    });
});

// ------------------------------
// CAMERA PERMISSION (PERMSSCREEN AND CAPTUREBTN)
// ------------------------------

// What happens once the camera is allowed. It depends on the button that asked:
// allowBtn shows the tick on PermsScreen, captureBtn opens the SnapTips screens.
let afterCameraAllowed = showCameraAllowed;

// Returns the camera permission without asking the user:
// "granted", "denied", or "prompt" (not decided yet).
async function getCameraPermission() {
    // Most browsers can report the camera permission directly.
    try {
        const status = await navigator.permissions.query({ name: "camera" });
        return status.state;
    } catch (error) {
        // Some older browsers can't, so the backup check below is used.
    }

    // Backup check: camera names are only shown after the camera was allowed.
    try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameraAllowed = devices.some((device) => device.kind === "videoinput" && device.label);
        return cameraAllowed ? "granted" : "prompt";
    } catch (error) {
        return "prompt";
    }
}

// Shows the browser's camera permission popup.
// The camera is turned off right away; only the permission is needed here.
async function requestCamera() {
    // Some browsers (like some apps' built-in browsers) can't use the camera at all.
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showCameraErrorPopup("notSupported");
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach((track) => track.stop());
        afterCameraAllowed();
    } catch (error) {
        // "NotAllowedError" means the user (or the browser settings) blocked the camera.
        if (error.name === "NotAllowedError" || error.name === "SecurityError") {
            showCameraBlockedPopup();
        } else if (error.name === "NotFoundError" || error.name === "OverconstrainedError") {
            // The device has no camera, so the browser skips its permission popup.
            showCameraErrorPopup("noCamera");
        } else {
            // Any other problem means the camera can't be used in this browser.
            console.error("The camera could not be opened:", error);
            showCameraErrorPopup("notSupported");
        }
    }
}

// Changes allowBtn's look:
// "ready" (blue ALLOW), "waiting" (gray, while the browser asks),
// or "allowed" (green with a check). Only "ready" can be clicked.
function setAllowBtn(state) {
    allowBtn.classList.toggle("waiting", state === "waiting");
    allowBtn.classList.toggle("allowed", state === "allowed");
    allowBtn.disabled = state !== "ready";
    allowText.hidden = state === "allowed";
    allowCheck.hidden = state !== "allowed";
}

// Shows the tick, the green outline and the green allowBtn,
// then slowly fades to HomeScreen after a short pause.
async function showCameraAllowed() {
    cameraPermIcon.src = "media/tick_icon.svg";
    cameraPermIcon.classList.add("tick-icon");
    cameraPerm.classList.add("allowed");
    setAllowBtn("allowed");

    await wait(ALLOWED_PAUSE);
    goToScreen(homeScreen, SLOW_FADE_TIME);
}

// Shows the "camera is blocked" popup with the steps for this device.
function showCameraBlockedPopup() {
    iosBlockedSteps.hidden = !isIOS;
    otherBlockedSteps.hidden = isIOS;
    showPopup(cameraBlockedPopup);
}

// Shows the camera error popup with one of its messages: "noCamera" or "notSupported".
// On HomeScreen, the "no camera" message also says to attach one and try CAPTURE again.
function showCameraErrorPopup(message) {
    noCameraMessage.hidden = message !== "noCamera";
    attachCameraMessage.hidden = message !== "noCamera" || currentScreen !== homeScreen;
    cameraNotSupportedMessage.hidden = message !== "notSupported";
    showPopup(cameraErrorPopup);
}

// Checks the camera again after the user changed the settings.
async function checkCameraAgain() {
    const cameraState = await getCameraPermission();

    if (cameraState === "granted") {
        afterCameraAllowed();
    } else if (cameraState === "prompt") {
        // The block was removed but not set to "Allow", so ask again.
        requestCamera();
    } else {
        showCameraBlockedPopup();
    }
}

allowBtn.addEventListener("click", async () => {
    afterCameraAllowed = showCameraAllowed;
    setAllowBtn("waiting");
    await requestCamera();

    // If the camera wasn't allowed (blocked or no camera), ALLOW can be tapped again.
    if (!cameraPerm.classList.contains("allowed")) {
        setAllowBtn("ready");
    }
});

// CAPTURE opens the SnapTips screens (or CaptureScreen) right away if the camera is allowed.
// If not (for example no camera was found earlier), it asks for the camera first.
captureBtn.addEventListener("click", async () => {
    const cameraState = await getCameraPermission();

    if (cameraState === "granted") {
        openCaptureFlow();
    } else {
        afterCameraAllowed = openCaptureFlow;
        requestCamera();
    }
});

// DONE closes the popup and checks again (the popup comes back if still blocked).
cameraDoneBtn.addEventListener("click", () => {
    hidePopup(cameraBlockedPopup);
    checkCameraAgain();
});

// OKAY closes the popup. On PermsScreen it also slowly moves on to HomeScreen,
// because the camera can't be used there.
cameraErrorOkBtn.addEventListener("click", () => {
    hidePopup(cameraErrorPopup);

    if (currentScreen === permsScreen) {
        goToScreen(homeScreen, SLOW_FADE_TIME);
    }
});

// ------------------------------
// CAPTURESCREEN (CAMERA)
// ------------------------------

// The camera's live video while CaptureScreen is open (null when off).
let cameraStream = null;

// Turns on the camera (the back camera on phones) and shows it in the preview box.
// If it can't start, the box just stays gray.
async function startCamera() {
    if (cameraStream || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1920 } },
            audio: false
        });

        // The user may have left CaptureScreen while the camera was starting.
        if (currentScreen !== captureScreen || cameraStream) {
            stream.getTracks().forEach((track) => track.stop());
            return;
        }

        cameraStream = stream;
        cameraPreview.srcObject = stream;
    } catch (error) {
        console.error("The camera preview could not start:", error);
    }
}

// Turns off the camera so it doesn't keep running in the background.
function stopCamera() {
    if (!cameraStream) return;

    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
    cameraPreview.srcObject = null;
}

// Phones pause the camera when the app is hidden, so turn it off
// and start it again when the user comes back to CaptureScreen.
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopCamera();
    } else if (currentScreen === captureScreen) {
        startCamera();
    }
});

// Takes a photo of exactly what is shown in the preview box.
function takePhoto() {
    // Nothing to take if the camera isn't showing anything yet.
    if (!cameraStream || !cameraPreview.videoWidth) return;

    // The preview fills the box and cuts off the sides (or top and bottom)
    // of the camera image, so the same part is cut off here.
    const boxRatio = cameraPreview.clientWidth / cameraPreview.clientHeight;
    let width = cameraPreview.videoWidth;
    let height = cameraPreview.videoHeight;

    if (width / height > boxRatio) {
        width = Math.round(height * boxRatio);
    } else {
        height = Math.round(width / boxRatio);
    }

    const left = (cameraPreview.videoWidth - width) / 2;
    const top = (cameraPreview.videoHeight - height) / 2;

    // Draws that part of the video onto a canvas and saves it as a JPEG picture.
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(cameraPreview, left, top, width, height, 0, 0, width, height);

    showPhoto(canvas.toDataURL("image/jpeg", 0.92), "camera");
    goToScreen(scanScreen);
}

// ------------------------------
// PICKING A PHOTO (UPLOAD BUTTONS)
// ------------------------------

// Uploaded photos are made smaller than this (in pixels) so they load quickly
// and can be kept for this visit.
const MAX_PHOTO_SIZE = 1600;

// Where the photo on ScanScreen came from:
// "camera" (CAPTURE), "picked" (UPLOAD on CaptureScreen),
// "uploadFlow" (UPLOAD at the end of the tips), or "home" (HomeScreen's UPLOAD after the tips were seen).
let photoSource = sessionStorage.getItem("photoSource") || "camera";

// Remembers which UPLOAD button opened the file picker.
let pickerSource = "picked";

// Opens the device's gallery or files so the user can pick one photo.
function openPhotoPicker(source) {
    pickerSource = source;
    photoInput.value = ""; // Lets the same photo be picked again.
    photoInput.click();
}

// Loads the picked image and makes it smaller if it is very big.
// Gives back the picture as text (a "data URL") that an <img> can show.
function loadPickedPhoto(file) {
    return new Promise((resolve, reject) => {
        const fileUrl = URL.createObjectURL(file);
        const image = new Image();

        image.onload = () => {
            const scale = Math.min(1, MAX_PHOTO_SIZE / Math.max(image.naturalWidth, image.naturalHeight));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(image.naturalWidth * scale);
            canvas.height = Math.round(image.naturalHeight * scale);

            // A white background, so see-through parts (in some PNGs) don't turn black.
            const context = canvas.getContext("2d");
            context.fillStyle = "#FFFFFF";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0, canvas.width, canvas.height);

            URL.revokeObjectURL(fileUrl);
            resolve(canvas.toDataURL("image/jpeg", 0.92));
        };

        image.onerror = () => {
            URL.revokeObjectURL(fileUrl);
            reject(new Error("This file could not be opened as a picture."));
        };

        image.src = fileUrl;
    });
}

// A photo was picked: show it on ScanScreen.
// True while a picked photo is still being prepared (extra picks are ignored).
let isPreparingPhoto = false;

photoInput.addEventListener("change", async () => {
    const file = photoInput.files[0];

    // Only pictures can be used (the picker may still allow other files).
    if (!file || !file.type.startsWith("image/") || isPreparingPhoto) return;

    isPreparingPhoto = true;
    try {
        const photo = await loadPickedPhoto(file);
        showPhoto(photo, pickerSource);
        goToScreen(scanScreen);
    } catch (error) {
        console.error(error);
    } finally {
        isPreparingPhoto = false;
    }
});

// ------------------------------
// SCANSCREEN
// ------------------------------

// Puts the photo on ScanScreen and remembers it for this visit (so a refresh keeps it).
// DOWNLOAD IMAGE only shows for camera photos; picked photos are already on the device.
function showPhoto(photo, source) {
    scanPhoto.src = photo;

    // A new photo was taken or picked, so CaptureScreen's button says CAPTURE again.
    setRetake(false);
    photoSource = source;

    const canDownload = source === "camera";
    downloadBtn.style.visibility = canDownload ? "visible" : "hidden";
    downloadOrText.style.visibility = canDownload ? "visible" : "hidden";

    sessionStorage.setItem("photoSource", source);
    try {
        sessionStorage.setItem("photo", photo);
    } catch (error) {
        // Too big to keep: the photo just won't survive a refresh.
        sessionStorage.removeItem("photo");
    }
}

// Turns the photo's data URL back into a file.
// (Done without waiting, because iPhones only open the share menu right after a tap.)
function photoToFile(photo, fileName) {
    const bytes = atob(photo.split(",")[1]);
    const data = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
        data[i] = bytes.charCodeAt(i);
    }
    return new File([data], fileName, { type: "image/jpeg" });
}

// Makes a file name with the date and time, like "PiliCheck_2026-12-05_14-30-05.jpg".
function makePhotoFileName() {
    const now = new Date();
    const twoDigits = (number) => String(number).padStart(2, "0");
    const date = now.getFullYear() + "-" + twoDigits(now.getMonth() + 1) + "-" + twoDigits(now.getDate());
    const time = twoDigits(now.getHours()) + "-" + twoDigits(now.getMinutes()) + "-" + twoDigits(now.getSeconds());
    return "PiliCheck_" + date + "_" + time + ".jpg";
}

// Saves the photo to the device.
// iPhone: opens the share menu, where "Save Image" puts it in Photos.
// Others: downloads it to the Downloads folder.
async function downloadPhoto() {
    const file = photoToFile(scanPhoto.src, makePhotoFileName());

    if (isIOS && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
            await navigator.share({ files: [file] });
        } catch (error) {
            // The user closed the share menu; nothing else to do.
        }
        return;
    }

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();

    // Frees the temporary link later; doing it too soon cancels the download.
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

// ------------------------------
// SCANNINGSCREEN
// ------------------------------

// The loading screen stays at least this long (in milliseconds),
// so it doesn't just flash when the AI model answers very quickly.
const MIN_SCAN_TIME = 1000;

// How fast the dots after "ANALYZING" change (in milliseconds).
const DOT_TIME = 550;

let dotTimer = null;

// Counts the analyses. A result is only used if nothing newer started
// (and the user didn't cancel) while the model was still working.
let scanNumber = 0;

// Shows 0, 1, 2 or 3 dots after "ANALYZING".
function showDots(count) {
    scanningDots.forEach((dot, index) => {
        dot.classList.toggle("off", index >= count);
    });
}

// Starts the dots animation and lets the AI model analyze the photo.
async function startScanning() {
    stopScanning();
    const thisScan = scanNumber;

    // Goes 0 → 1 → 2 → 3 dots, then back to 0.
    let dotCount = 0;
    showDots(dotCount);
    dotTimer = setInterval(() => {
        dotCount = (dotCount + 1) % 4;
        showDots(dotCount);
    }, DOT_TIME);

    const photo = sessionStorage.getItem("photo");
    try {
        // The model only starts once the loading screen is fully shown,
        // so the screen is never left blank while the model works.
        await waitUntilShown();
        if (thisScan !== scanNumber) return;

        // Waits for the model's answer and for the minimum loading time.
        const [result] = await Promise.all([analyzePhoto(photo), wait(MIN_SCAN_TIME)]);

        // Cancelled (or left the screen) while the model was working: ignore the result.
        if (thisScan !== scanNumber) return;
        showScanResult(photo, result);
    } catch (error) {
        // For example, the model files could not be loaded. Go back to the photo.
        console.error("The photo could not be analyzed:", error);
        if (thisScan === scanNumber) goToScreen(scanScreen);
    }
}

// Stops the dots, and makes an analysis that is still running be ignored.
function stopScanning() {
    clearInterval(dotTimer);
    scanNumber++;
}

// "Cancel" stops the analyzing and goes back to ScanScreen, where the photo is still shown.
cancelScanBtn.addEventListener("click", () => goToScreen(scanScreen));

// ------------------------------
// AI MODEL (made with Teachable Machine)
// ------------------------------

// The model files exported from Teachable Machine.
const MODEL_URL = "model/model.json";
const METADATA_URL = "model/metadata.json";

// The model's class for healthy leaves (written exactly as in model/metadata.json).
// The disease classes are the names used in DISEASE_INFO (js/diseases.js).
const HEALTHY_CLASS = "Healthy";

// The two "wrong photo" classes (also written exactly as in model/metadata.json).
const NOT_PILI_LEAF_CLASS = "Not Pili Lea...";
const NOT_LEAF_CLASS = "Not a Leaf";

// Results below this confidence (in %) are shown in gray with a "not sure" note.
const LOW_CONFIDENCE_PERCENT = 60;

// The model is only loaded once; later scans reuse it.
let modelLoading = null;

// Loads the AI model (the first time only).
function loadModel() {
    if (!modelLoading) {
        modelLoading = tmImage.load(MODEL_URL, METADATA_URL)
            .then(warmUpModel)
            .catch((error) => {
                modelLoading = null; // Lets the next scan try loading again.
                throw error;
            });
    }
    return modelLoading;
}

// The model's very first answer is much slower (the phone prepares it first),
// so it answers one blank picture right after loading.
// That way the user's first real scan is quick too.
async function warmUpModel(model) {
    const blankImage = document.createElement("canvas");
    blankImage.width = 224;
    blankImage.height = 224;
    await model.predict(blankImage);
    return model;
}

// Only one photo is analyzed at a time. If scans are started quickly one after
// another, each one waits for the one before it instead of all running at once.
let lastAnalysis = Promise.resolve();

// Turns the photo (a data URL) into an image that the model can read.
function loadImage(source) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error("The photo could not be opened."));
        image.src = source;
    });
}

// Asks the model what the photo shows. Gives back the most likely class,
// how sure the model is, and (for diseases) the severity from the photo's colors.
function analyzePhoto(photo) {
    const analysis = lastAnalysis.then(() => runAnalysis(photo));
    lastAnalysis = analysis.catch(() => {}); // A failed scan doesn't block the next ones.
    return analysis;
}

// Does the actual analysis for analyzePhoto.
async function runAnalysis(photo) {
    const model = await loadModel();
    const image = await loadImage(photo);
    const predictions = await model.predict(image);

    // The class with the highest probability is the answer.
    const best = predictions.reduce((top, prediction) =>
        prediction.probability > top.probability ? prediction : top);

    return {
        label: best.className,
        confidence: best.probability,
        percent: Math.round(best.probability * 100),
        severity: DISEASE_INFO[best.className] ? measureSeverity(image) : null
    };
}

// ------------------------------
// SEVERITY (measured from the photo's colors, not by the AI model)
// ------------------------------

// Starting numbers from PiliCheck_Disease_Content.md. They still need tuning on real photos.
const SEVERITY_SETTINGS = {
    sampleSize: 200,       // The photo is shrunk to 200x200 pixels before counting (faster).
    minSaturation: 0.20,   // Grayer pixels (white, gray, black) count as background.
    minBrightness: 0.20,   // Darker pixels count as background.
    healthyHueFrom: 60,    // Green colors (hue, in degrees on the color wheel)
    healthyHueTo: 170,     //   count as healthy leaf.
    backgroundHueTo: 330,  // Blue to pink colors (from 170 to 330, like the sky) count as background.
    moderateFrom: 10,      // 10% to 25% of the leaf diseased = Moderate
    severeFrom: 25         // more than 25% = Severe (less than 10% = Mild)
};

// Converts a red, green, blue color (0-255) into hue (0-360), saturation and brightness (0-1).
function rgbToHsv(red, green, blue) {
    const r = red / 255, g = green / 255, b = blue / 255;
    const max = Math.max(r, g, b);
    const range = max - Math.min(r, g, b);

    let hue = 0;
    if (range > 0) {
        if (max === r) hue = ((g - b) / range) % 6;
        else if (max === g) hue = (b - r) / range + 2;
        else hue = (r - g) / range + 4;
        hue = (hue * 60 + 360) % 360;
    }
    return [hue, max === 0 ? 0 : range / max, max];
}

// Measures how much of the leaf is not green.
// Gives the level ("mild", "moderate" or "severe") and the diseased percent.
function measureSeverity(image) {
    const settings = SEVERITY_SETTINGS;

    // Uses the same middle square of the photo that the model looks at.
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = settings.sampleSize;
    canvas.height = settings.sampleSize;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image,
        (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side,
        0, 0, settings.sampleSize, settings.sampleSize);
    const pixels = context.getImageData(0, 0, settings.sampleSize, settings.sampleSize).data;

    // Counts the leaf pixels, and the leaf pixels that are not green.
    let leafPixels = 0;
    let diseasedPixels = 0;
    for (let i = 0; i < pixels.length; i += 4) {
        const [hue, saturation, brightness] = rgbToHsv(pixels[i], pixels[i + 1], pixels[i + 2]);

        const isGrayOrDark = saturation < settings.minSaturation || brightness < settings.minBrightness;
        const isBackgroundColor = hue > settings.healthyHueTo && hue < settings.backgroundHueTo;
        if (isGrayOrDark || isBackgroundColor) continue;

        leafPixels++;
        const isGreen = hue >= settings.healthyHueFrom && hue <= settings.healthyHueTo;
        if (!isGreen) diseasedPixels++;
    }

    const percent = leafPixels > 0 ? (diseasedPixels / leafPixels) * 100 : 0;

    // A detected disease with almost no visible spots still counts as Mild.
    let level = "mild";
    if (percent > settings.severeFrom) level = "severe";
    else if (percent >= settings.moderateFrom) level = "moderate";

    return { level: level, percent: Math.round(percent) };
}

// ------------------------------
// SHOWING THE RESULT
// ------------------------------

// The disease result on ScannedScreenD (kept so its texts can change language).
let shownDisease = null;

// Opens the right screen for the model's answer, and saves real leaf results.
function showScanResult(photo, result) {
    // Remembered for this visit, so a refresh shows the same result.
    sessionStorage.setItem("scanResult", JSON.stringify(result));

    // Not a Pili leaf, or not a leaf at all: back to CaptureScreen with an error popup (not saved).
    if (result.label === NOT_PILI_LEAF_CLASS) {
        showScanError(notPiliLeafPopup);
        return;
    }
    if (result.label === NOT_LEAF_CLASS) {
        showScanError(notLeafPopup);
        return;
    }

    saveScan(photo, result.label);

    if (result.label === HEALTHY_CLASS) {
        showHealthyResult(photo, result);
        countUp(healthyPercent, result.percent);
        goToScreen(scannedScreenH);
    } else {
        showDiseasedResult(photo, result);
        countUp(diseasePercent, result.percent);
        goToScreen(scannedScreenD);
    }
}

// ------------------------------
// ERRORCAPTUREDSCREEN (wrong photo popups)
// ------------------------------

const notPiliLeafPopup = document.getElementById("notPiliLeafPopup");
const notLeafPopup = document.getElementById("notLeafPopup");

// Fades to CaptureScreen with the error popup already showing (no opening animation),
// and CAPTURE becomes RETAKE.
function showScanError(popup) {
    sessionStorage.removeItem("scanResult");
    setRetake(true);

    // The popup is opened while the screen is faded out, so it fades in together with it.
    fadeAndChange(() => {
        enterScreen(captureScreen);
        popup.classList.add("no-intro");
        showPopup(popup);
    }, FADE_TIME, takeSlide());
}

// OKAY closes the popup with the normal closing animation.
document.querySelectorAll(".scan-error-ok").forEach((okButton) => {
    okButton.addEventListener("click", () => {
        const popup = okButton.closest(".popup-overlay");
        popup.classList.remove("no-intro");
        hidePopup(popup);
    });
});

// Switches the CaptureScreen button between CAPTURE and RETAKE.
function setRetake(isRetake) {
    takePhotoText.dataset.text = isRetake ? "retake" : "capture";
    takePhotoText.textContent = getTranslation(document.documentElement.lang, takePhotoText.dataset.text);
}

// ------------------------------
// LOW CONFIDENCE (both result screens)
// ------------------------------

const healthyTitle = document.getElementById("healthyTitle");
const diseasedTitle = document.getElementById("diseasedTitle");
const lowConfidenceH = document.getElementById("lowConfidenceH");
const lowConfidenceD = document.getElementById("lowConfidenceD");

// When the model is not sure, the result title turns gray
// and the "not sure" note shows under it.
function showConfidenceLook(title, note, percent) {
    const isLowConfidence = percent < LOW_CONFIDENCE_PERCENT;
    title.classList.toggle("low-confidence", isLowConfidence);
    note.hidden = !isLowConfidence;
}

// ------------------------------
// SCANNEDSCREENH (healthy result)
// ------------------------------

// Puts the analyzed photo and the model's confidence on ScannedScreenH.
function showHealthyResult(photo, result) {
    resultPhotoH.src = photo;
    healthyPercent.textContent = result.percent + "%";
    showConfidenceLook(healthyTitle, lowConfidenceH, result.percent);
}

// The round button on the photo saves it to the device (same as DOWNLOAD IMAGE).
resultDownloadBtnH.addEventListener("click", () => {
    popButton(resultDownloadBtnH);
    downloadPhoto();
});

// SCAN ANOTHER opens the camera; its back arrow then goes to HomeScreen.
scanAnotherBtnH.addEventListener("click", () => {
    setCaptureFromTips(false);
    goToScreen(captureScreen);
});

// ------------------------------
// SCANNEDSCREEND (disease detected)
// ------------------------------

// Puts the photo, the confidence and the disease's information on ScannedScreenD.
function showDiseasedResult(photo, result) {
    resultPhotoD.src = photo;
    diseasePercent.textContent = result.percent + "%";
    showConfidenceLook(diseasedTitle, lowConfidenceD, result.percent);
    shownDisease = result;
    showDiseaseTexts();
}

// Fills ScannedScreenD and its drawer with the shown disease's texts
// in the current language (also called after a language change).
function showDiseaseTexts() {
    const language = document.documentElement.lang;
    const info = DISEASE_INFO[shownDisease.label][language];
    const shared = SHARED_DISEASE_TEXT[language];

    // Disease names stay in English in both languages.
    diseaseName.textContent = shownDisease.label.toUpperCase();
    severityText.textContent = SEVERITY_NAMES[language][shownDisease.severity.level];
    keySymptoms.textContent = info.symptoms;

    // The drawer's sections.
    drawerWhatHappened.textContent = info.whatHappened;
    drawerAboutResult.textContent = shared.aboutResult;
    fillList(drawerWhatCanIDo, info.whatCanIDo);
    drawerPrevent.textContent = info.prevent;
    drawerSomethingElse.textContent = info.somethingElse;
    drawerExpertIntro.textContent = shared.expertIntro;
    fillList(drawerExpertPoints, shared.expertPoints);
    drawerExpertBring.textContent = shared.expertBring;

    // The source links (the same in both languages); they open in a new tab.
    sourcesList.replaceChildren(...DISEASE_INFO[shownDisease.label].sources.map((source) => {
        const link = document.createElement("a");
        link.href = source.url;
        link.textContent = source.title;
        link.target = "_blank";
        link.rel = "noopener";
        const item = document.createElement("li");
        item.append(link);
        return item;
    }));
}

// Replaces a list's items with the given texts (one bullet point each).
function fillList(list, texts) {
    list.replaceChildren(...texts.map((text) => {
        const item = document.createElement("li");
        item.textContent = text;
        return item;
    }));
}

resultDownloadBtnD.addEventListener("click", () => {
    popButton(resultDownloadBtnD);
    downloadPhoto();
});

// The scan is already saved in MyPiliLeaves, so back goes to HomeScreen.
resultBackBtnD.addEventListener("click", () => goToScreen(homeScreen));

// ------------------------------
// DISEASE DRAWER (slides up from the bottom of ScannedScreenD)
// ------------------------------

// Opens the drawer at the top of its text.
function openDrawer() {
    setSourcesOpen(false);
    showPopup(diseaseDrawer);
    drawerScroll.scrollTop = 0;
    updateDrawerScrollbar();
}

// Opens or closes the box with the source links under SHOW SOURCES.
function setSourcesOpen(open) {
    sourcesBox.classList.toggle("open", open);
    sourcesBtn.setAttribute("aria-expanded", open);
}

// SHOW SOURCES: the first tap opens the links, the next tap closes them.
sourcesBtn.addEventListener("click", () => {
    setSourcesOpen(!sourcesBox.classList.contains("open"));
});

// When the box has finished opening or closing, the scroll line is updated,
// and an opened box is scrolled into view.
sourcesBox.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "grid-template-rows") return;
    updateDrawerScrollbar();
    if (sourcesBox.classList.contains("open")) {
        drawerScroll.scrollTo({ top: drawerScroll.scrollHeight, behavior: "smooth" });
    }
});

// Moves and sizes the thin scroll line to match how far the text is scrolled.
// (Phones hide or ignore styled scrollbars, so the design's line is drawn by hand.)
function updateDrawerScrollbar() {
    const visible = drawerScroll.clientHeight;
    const total = drawerScroll.scrollHeight;
    const track = drawerScrollThumb.parentElement.clientHeight;

    // The thumb is as tall as the visible part is compared to all the text.
    const thumbHeight = track * Math.min(1, visible / total);
    const maxScroll = total - visible;
    const scrolled = maxScroll > 0 ? drawerScroll.scrollTop / maxScroll : 0;

    drawerScrollThumb.style.height = thumbHeight + "px";
    drawerScrollThumb.style.transform = "translateY(" + scrolled * (track - thumbHeight) + "px)";
}

learnMoreBtn.addEventListener("click", openDrawer);
drawerCloseBtn.addEventListener("click", () => hidePopup(diseaseDrawer));
drawerScroll.addEventListener("scroll", updateDrawerScrollbar);
window.addEventListener("resize", () => {
    if (!diseaseDrawer.hidden) updateDrawerScrollbar();
});

// ------------------------------
// SAVED SCANS (stored on the device)
// ------------------------------

// The scans are kept in IndexedDB, the browser's built-in database.
// It stays on this device (also offline) until the site's data is cleared.
const HISTORY_DB_NAME = "pilicheck";
const HISTORY_STORE = "scans";

// Opens the database. The first time, it also creates the "scans" table,
// where every scan gets an id number automatically (1, 2, 3...).
function openHistory() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(HISTORY_DB_NAME, 1);
        request.onupgradeneeded = () => {
            request.result.createObjectStore(HISTORY_STORE, { keyPath: "id", autoIncrement: true });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Saves one scan: the photo, when it was scanned, and the result
// (the model's class name, like "Healthy" or "Leaf Spot").
async function saveScan(photo, result) {
    if (!photo) return;

    try {
        const database = await openHistory();
        const transaction = database.transaction(HISTORY_STORE, "readwrite");
        transaction.objectStore(HISTORY_STORE).add({ photo: photo, date: Date.now(), result: result });
        askToKeepScans();
    } catch (error) {
        console.warn("The scan could not be saved:", error);
    }
}

// Asks the browser to keep the saved scans even when the phone is low on space.
// Chrome decides by itself (no popup); Firefox may ask the user once.
// Asked only after a scan is saved, and only if the data isn't kept already.
async function askToKeepScans() {
    if (!navigator.storage || !navigator.storage.persist) return;

    try {
        const alreadyKept = await navigator.storage.persisted();
        if (!alreadyKept) {
            await navigator.storage.persist();
        }
    } catch (error) {
        // Not a problem: the scans are still saved, just not protected.
        console.warn("Could not ask to keep the saved scans:", error);
    }
}

// Gets all saved scans, oldest first. Gives an empty list if saving isn't possible.
async function getSavedScans() {
    try {
        const database = await openHistory();
        return await new Promise((resolve, reject) => {
            const request = database.transaction(HISTORY_STORE).objectStore(HISTORY_STORE).getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.warn("The saved scans could not be loaded:", error);
        return [];
    }
}

// Deletes one saved scan by its id number.
async function deleteScan(id) {
    const database = await openHistory();
    await new Promise((resolve, reject) => {
        const transaction = database.transaction(HISTORY_STORE, "readwrite");
        transaction.objectStore(HISTORY_STORE).delete(id);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
    });
}

// ------------------------------
// MYPILILEAVES
// ------------------------------

// TEST CARDS (temporary; switched off now that the AI model gives real results):
// "both" shows a healthy and a diseased test card as the oldest leaves,
// "healthy" or "diseased" shows only that one,
// "none" hides them (to see the "No scanned Pili leaf yet..." message).
const TEST_CARDS = "none";

// How many test cards are switched on. Saved scans are numbered after them.
const TEST_CARD_COUNT = { both: 2, healthy: 1, diseased: 1, none: 0 }[TEST_CARDS];

// Makes a test leaf with the test photo, the given result and its number.
function makeTestScan(result, number) {
    return { photo: "media/goodImg_1.webp", date: Date.now(), result: result, number: number, isTest: true };
}

// Test cards that were deleted. They are not really saved, so they
// only stay gone until the page is refreshed.
const deletedTestResults = [];

// Gives the test leaves to show, oldest first (healthy is #1, diseased is #2).
function getTestScans() {
    const testScans = [];
    if (TEST_CARDS === "both" || TEST_CARDS === "healthy") {
        testScans.push(makeTestScan("Healthy", 1));
    }
    if (TEST_CARDS === "both" || TEST_CARDS === "diseased") {
        testScans.push(makeTestScan("[disease name]", TEST_CARD_COUNT));
    }
    return testScans.filter((scan) => !deletedTestResults.includes(scan.result));
}

// Month names for the dates, like "August 08, 2026" or "Agosto 08, 2026".
const MONTHS = {
    en: ["January", "February", "March", "April", "May", "June", "July",
        "August", "September", "October", "November", "December"],
    fil: ["Enero", "Pebrero", "Marso", "Abril", "Mayo", "Hunyo", "Hulyo",
        "Agosto", "Setyembre", "Oktubre", "Nobyembre", "Disyembre"]
};

// Turns a saved time into a date like "August 08, 2026" in the current language.
function formatDate(time) {
    const date = new Date(time);
    const month = MONTHS[document.documentElement.lang][date.getMonth()];
    const day = String(date.getDate()).padStart(2, "0");
    return month + " " + day + ", " + date.getFullYear();
}

// Makes an element with a class and (optionally) a translated text.
function makeElement(tag, className, textKey) {
    const element = document.createElement(tag);
    element.className = className;
    if (textKey) {
        element.dataset.text = textKey;
        element.textContent = getTranslation(document.documentElement.lang, textKey);
    }
    return element;
}

// Makes the white result box: "HEALTHY", or "DISEASED" with the disease name.
// Gives nothing when the scan has no result yet.
function makeStatusBox(result) {
    if (!result) return null;

    if (result === "Healthy") {
        return makeElement("span", "leaf-status", "healthy");
    }

    const box = makeElement("span", "leaf-status diseased");
    const diseaseName = makeElement("span", "disease-name");
    diseaseName.textContent = "• " + result;
    box.append(makeElement("span", "diseased-label", "diseased"), diseaseName);
    return box;
}

// Makes the photo and the details (name, result, date) of one leaf.
// Used by both the list cards and the popup.
function makeLeafDetails(scan) {
    const photoFrame = makeElement("span", "leaf-photo");
    const photo = document.createElement("img");
    photo.src = scan.photo;
    photo.alt = "Photo of the Pili leaf";
    if (scan.isTest) photo.classList.add("test-photo");
    photoFrame.append(photo);

    const info = makeElement("span", "leaf-info");
    const name = makeElement("span", "leaf-name");
    name.append(makeElement("span", "", "leafName"), String(scan.number));
    info.append(name);

    const statusBox = makeStatusBox(scan.result);
    if (statusBox) info.append(statusBox);

    const date = makeElement("span", "leaf-date");
    date.textContent = formatDate(scan.date);
    info.append(date);

    return [photoFrame, info];
}

// Fills MyPiliLeaves with a card for every saved leaf, newest at the top.
// revealCards makes the cards appear one after another (when the screen is opened).
async function showLeafList(revealCards = false) {
    const savedScans = await getSavedScans();

    // Each leaf keeps its number, even after other leaves are deleted.
    // The saved id is never reused, so it works as the number
    // (moved up past the test cards while they are switched on).
    savedScans.forEach((scan) => {
        scan.number = scan.id + TEST_CARD_COUNT;
    });

    // The test leaves go first, so they count as the oldest.
    const scans = getTestScans().concat(savedScans);

    leafList.replaceChildren();
    noLeavesText.hidden = scans.length > 0;

    // Newest at the top, so the list is gone through from the end.
    for (let index = scans.length - 1; index >= 0; index--) {
        const scan = scans[index];
        const card = document.createElement("button");
        card.className = "leaf-card";
        card.type = "button";
        // Lets deleteLeaf find this card again.
        card.dataset.key = getLeafKey(scan);
        card.append(...makeLeafDetails(scan));
        card.addEventListener("click", () => openLeafPopup(scan));
        leafList.append(card);
    }

    if (revealCards) {
        revealChildren(leafList);
    }
    updateLeafListFade();
}

// ------------------------------
// MYPILILEAVES BOTTOM FADE
// ------------------------------

const leafListFade = document.querySelector(".leaf-list-fade");

// The bottom fade slowly disappears during the last part of scrolling
// (as long as the fade is tall), so at the very end the last card isn't covered.
function updateLeafListFade() {
    if (currentScreen !== myLeavesScreen) return;

    const spaceLeftBelow = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    const fadeOpacity = Math.min(1, Math.max(0, spaceLeftBelow / leafListFade.offsetHeight));
    leafListFade.style.setProperty("--fade-opacity", fadeOpacity);
}

window.addEventListener("scroll", updateLeafListFade, { passive: true });
window.addEventListener("resize", updateLeafListFade);

// A name that is different for every leaf (test leaves have no saved id).
function getLeafKey(scan) {
    return scan.isTest ? "test-" + scan.result : "saved-" + scan.id;
}

// Shows the popup with a bigger view of one leaf,
// with a "delete" button below the result box.
function openLeafPopup(scan) {
    const [photoFrame, info] = makeLeafDetails(scan);

    const deleteBtn = makeElement("button", "leaf-delete-btn");
    deleteBtn.type = "button";
    const trashIcon = document.createElement("img");
    trashIcon.src = "media/trash_icon.svg";
    trashIcon.alt = "";
    deleteBtn.append(trashIcon, makeElement("span", "", "deleteLeaf"));
    deleteBtn.addEventListener("click", () => askToDeleteLeaf(scan));

    // The date is the last line, so the button goes just above it.
    info.insertBefore(deleteBtn, info.lastElementChild);

    leafPopupContent.replaceChildren(photoFrame, info);
    leafPopup.classList.remove("closing");
    leafPopup.hidden = false;
}

// The leaf waiting for the user to confirm deleting it.
let leafToDelete = null;

// Asks "Delete Pili Leaf #2?" before deleting anything.
function askToDeleteLeaf(scan) {
    leafToDelete = scan;
    const language = document.documentElement.lang;
    deleteConfirmText.textContent = getTranslation(language, "deleteQuestion")
        + getTranslation(language, "leafName") + scan.number + "?";
    showPopup(deleteConfirmPopup);
}

// "Cancel": closes the question and keeps the leaf.
deleteCancelBtn.addEventListener("click", () => {
    hidePopup(deleteConfirmPopup);
    leafToDelete = null;
});

// "Delete": closes the question, then deletes the leaf.
deleteConfirmBtn.addEventListener("click", () => {
    hidePopup(deleteConfirmPopup);
    deleteLeaf(leafToDelete);
    leafToDelete = null;
});

// Deletes a leaf, closes the popup and updates the list.
async function deleteLeaf(scan) {
    try {
        if (scan.isTest) {
            deletedTestResults.push(scan.result);
        } else {
            await deleteScan(scan.id);
        }
    } catch (error) {
        console.warn("The scan could not be deleted:", error);
    }

    closeLeafPopup();

    // The card shrinks away first (see .leaf-card.removing in the CSS), then the list updates.
    const card = leafList.querySelector('[data-key="' + getLeafKey(scan) + '"]');
    if (card && isAnimationOn("smallTouches")) {
        await wait(POPUP_CLOSE_TIME); // Lets the popup finish closing so the card can be seen.
        card.style.height = card.offsetHeight + "px";
        card.offsetHeight; // Makes the browser use this height as the starting point.
        card.classList.add("removing");
        await wait(LEAF_REMOVE_TIME);
    }

    showLeafList();
}

// How long a deleted card takes to shrink away (same as in the CSS).
const LEAF_REMOVE_TIME = 450;

// Plays the closing animation, then hides the popup.
function closeLeafPopup() {
    leafPopup.classList.add("closing");
    setTimeout(() => {
        leafPopup.hidden = true;
        leafPopup.classList.remove("closing");
    }, 180);
}

leafPopupCloseBtn.addEventListener("click", closeLeafPopup);

// Tapping the blurred background (outside the card) also closes the popup.
leafPopup.addEventListener("click", (event) => {
    if (event.target === leafPopup) closeLeafPopup();
});

myLeavesBackBtn.addEventListener("click", () => goToScreen(homeScreen));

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
    hidePopup(installPromptPopup);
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
    showPopup(installPopup);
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
    hidePopup(installPopup);
});
installPopup.addEventListener("click", (event) => {
    if (event.target === installPopup) {
        hidePopup(installPopup);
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
    showPopup(installPromptPopup);
}

promptCancelBtn.addEventListener("click", () => {
    hidePopup(installPromptPopup);
});

// "Install" does the same as installAppBtn.
promptInstallBtn.addEventListener("click", () => {
    hidePopup(installPromptPopup);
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
// starts at E.ContinueScreen (or LanguageScreen if no language was chosen yet).
let savedScreen = document.getElementById(sessionStorage.getItem("currentScreen"));

if (!savedScreen && savedLanguage === null) {
    savedScreen = languageScreen;
}

// A refresh stops the analyzing, so go back to ScanScreen with the photo.
if (savedScreen === scanningScreen) {
    savedScreen = scanScreen;
}

// ScanScreen needs its photo back; without it, go to HomeScreen instead.
if (savedScreen === scanScreen) {
    const savedPhoto = sessionStorage.getItem("photo");
    if (savedPhoto) {
        showPhoto(savedPhoto, photoSource);
    } else {
        savedScreen = homeScreen;
    }
}

// The result screens also need their photo and the model's answer back.
if (savedScreen === scannedScreenH || savedScreen === scannedScreenD) {
    const savedPhoto = sessionStorage.getItem("photo");
    const savedResult = JSON.parse(sessionStorage.getItem("scanResult") || "null");
    if (savedPhoto && savedResult) {
        showPhoto(savedPhoto, photoSource);
        if (savedScreen === scannedScreenH) {
            showHealthyResult(savedPhoto, savedResult);
        } else {
            showDiseasedResult(savedPhoto, savedResult);
        }
    } else {
        savedScreen = homeScreen;
    }
}

if (savedScreen && savedScreen.classList.contains("screen")) {
    showScreen(savedScreen);
    showInstallPromptOnce();
}

// After a refresh on PermsScreen, leave it if the camera was allowed meanwhile.
if (currentScreen === permsScreen) {
    getCameraPermission().then((cameraState) => {
        if (cameraState === "granted") {
            showCameraAllowed();
        }
    });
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