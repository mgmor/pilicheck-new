// ------------------------------
// SERVICE WORKER: makes the app work offline
// ------------------------------

// Change this number every time you deploy changed files.
// A new number makes every user download a fresh, matching set of files.
const CACHE_VERSION = "v16";
const CACHE_NAME = "pilicheck-" + CACHE_VERSION;

// Files the app needs to run offline.
// Add new files here when new screens, images, or the AI model are added.
const APP_FILES = [
    "/",
    "/index.html",
    "/css/style.css",
    "/js/lib/tf.min.js",
    "/js/lib/teachablemachine-image.min.js",
    "/js/diseases.js",
    "/js/script.js",
    "/model/model.json",
    "/model/metadata.json",
    "/model/weights.bin",
    "/manifest.webmanifest",
    "/fonts/RobotoMono-Bold.ttf",
    "/fonts/RobotoMono-Regular.ttf",
    "/fonts/RobotoMono-Medium.ttf",
    "/fonts/RobotoMono-MediumItalic.ttf",
    "/fonts/Outfit-Bold.ttf",
    "/fonts/Outfit-SemiBold.ttf",
    "/fonts/Outfit-ExtraBold.ttf",
    "/fonts/Outfit-Black.ttf",
    "/fonts/Inter-Italic.ttf",
    "/media/logoTextNew.png",
    "/media/filiBtn.png",
    "/media/engBtn.png",
    "/media/engFlag.png",
    "/media/filFlag.png",
    "/media/rimu-hello.png",
    "/media/rimu-kumusta.png",
    "/media/rimu_peeking-S.png",
    "/media/rimu_peeking-L.png",
    "/media/goodImg_1.webp",
    "/media/goodImg_2.webp",
    "/media/goodImg_3.webp",
    "/media/badImg_1.webp",
    "/media/badImg_2.webp",
    "/media/badImg_3.webp",
    "/media/camera_icon.png",
    "/media/upload_photo.svg",
    "/media/potplant_icon.svg",
    "/media/download_icon.svg",
    "/media/search_icon.svg",
    "/media/x_icon-G.svg",
    "/media/check_icon.svg",
    "/media/tick_icon.svg",
    "/media/trash_icon.svg",
    "/media/save_photo_icon.svg",
    "/media/healthy_check_icon.svg",
    "/icons/icon-192.png",
    "/icons/icon-512.png",
    "/icons/apple-touch-icon.png",
    "/icons/favicon-32.png"
];

// ------------------------------
// INSTALL: download and save all app files
// ------------------------------

// If any file fails to download, the whole install fails,
// and the previous working version stays in use.
// Once every file is saved, the new version takes over right away
// (instead of waiting until the app is fully closed), so the update
// shows the next time the app is opened or reloaded.
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                // "reload" skips the browser's normal cache so we always save the newest files.
                const requests = APP_FILES.map((url) => new Request(url, { cache: "reload" }));
                return cache.addAll(requests);
            })
            .then(() => self.skipWaiting())
    );
});

// ------------------------------
// ACTIVATE: delete files from older versions
// ------------------------------

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            const oldCaches = cacheNames.filter(
                (name) => name.startsWith("pilicheck-") && name !== CACHE_NAME
            );
            return Promise.all(oldCaches.map((name) => caches.delete(name)));
        })
    );
});

// ------------------------------
// FETCH: answer requests from the saved files
// ------------------------------

// Strategy: "cache first" for app files.
// Saved files are used even when online, so all files always come
// from the same version. Anything else goes to the network and is not saved.
self.addEventListener("fetch", (event) => {
    const request = event.request;

    // Only handle normal downloads from our own website.
    if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) {
        return;
    }

    // Opening the app (or reloading it) always gets the saved main page.
    if (request.mode === "navigate") {
        const path = new URL(request.url).pathname;

        if (path === "/" || path === "/index.html") {
            event.respondWith(
                caches.match("/index.html", { cacheName: CACHE_NAME })
                    .then((savedPage) => savedPage || fetch(request))
            );
        } else {
            // Unknown address: try the internet, and if offline, go to the main page.
            event.respondWith(
                fetch(request).catch(() => Response.redirect("/", 302))
            );
        }
        return;
    }

    // Other files: use the saved copy, or download it if it was never saved.
    event.respondWith(
        caches.match(request, { cacheName: CACHE_NAME })
            .then((savedFile) => savedFile || fetch(request))
    );
});
