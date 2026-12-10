// ------------------------------
// DISEASE INFORMATION
// ------------------------------
// Text shown on ScannedScreenD and in its drawer, in English (en) and Filipino (fil).
// Taken from PiliCheck_Disease_Content.md. Disease names stay in English in both languages.
// Each key must match a class name of the AI model exactly (see model/metadata.json).

const DISEASE_INFO = {
    "Anthracnose": {
        en: {
            symptoms: "Dark brown, slightly sunken patches, often at the leaf tip or edges.",
            whatHappened: "PiliCheck saw dark, dead patches with uneven edges, a common sign of anthracnose. It is caused by a fungus (Colletotrichum) that spreads in rainy, humid weather and attacks young leaves and shoots first.",
            whatCanIDo: [
                "Cut off spotted leaves and dead shoot tips. Bury or burn them away from the tree.",
                "Water the soil, not the leaves.",
                "Seedling or Severe level: ask your agriculturist for a fungicide for anthracnose. Follow the label.",
                "Big tree with few spots: no spray needed. Watch the new leaves."
            ],
            prevent: "Space seedlings so leaves dry quickly. Clear fallen leaves, especially in the rainy season.",
            somethingElse: "Leaf Spot: also brown spots, but smaller, rounder, and scattered across the leaf instead of at the tip or edges."
        },
        fil: {
            symptoms: "Maitim na kayumangging bahagi na bahagyang lubog, madalas sa dulo o gilid ng dahon.",
            whatHappened: "Nakita ng PiliCheck ang maitim at patay na bahagi na may hindi pantay na gilid, isang karaniwang palatandaan ng anthracnose. Sanhi ito ng fungus (Colletotrichum) na kumakalat kapag maulan at maalinsangan, at inuuna nito ang mga batang dahon at usbong.",
            whatCanIDo: [
                "Putulin ang mga dahong may batik at ang mga patay na dulo ng usbong. Ibaon o sunugin ang mga ito malayo sa puno.",
                "Diligan ang lupa, hindi ang mga dahon.",
                "Kung punla o Malala ang antas: magtanong sa inyong agriculturist ng fungicide para sa anthracnose. Sundin ang nakasulat sa label.",
                "Malaking puno na kaunti lang ang batik: hindi kailangang mag-spray. Bantayan ang mga bagong dahon."
            ],
            prevent: "Bigyan ng pagitan ang mga punla para mabilis matuyo ang dahon. Linisin ang mga nalaglag na dahon, lalo na tuwing tag-ulan.",
            somethingElse: "Leaf Spot: kayumanggi rin ang batik, pero mas maliit, mas bilog, at nakakalat sa buong dahon sa halip na nasa dulo o gilid."
        },
        sources: [
            { title: "Partido State University – Pili NICER: Pests, diseases & treatments", url: "https://pili-nicer.parsu.edu.ph/bioecology/pests-diseases" },
            { title: "UF/IFAS EP659: Anthracnose Disease of Landscape Plants", url: "https://ask.ifas.ufl.edu/publication/EP659" },
            { title: "Business Queensland: Anthracnose", url: "https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/diseases/horticultural/anthracnose" }
        ]
    },

    "Algal Growth": {
        en: {
            symptoms: "Raised, fuzzy spots, gray-green at first and later orange to rust-brown, on top of the leaf.",
            whatHappened: "PiliCheck saw raised, velvety spots. These come from an alga (Cephaleuros), not a fungus. It grows when leaves stay wet in hot, rainy weather, mostly on weak trees and low, shaded branches. It is usually a minor problem.",
            whatCanIDo: [
                "Usually no spray is needed.",
                "Prune low and crowded branches so air and sunlight get in.",
                "Fertilize if the tree is growing poorly.",
                "Regular fungicides don't work on algae. For heavy cases, ask your agriculturist about a copper spray.",
                "If it is on the fruit, only the skin is affected, not the nut."
            ],
            prevent: "Keep the soil well-drained, remove weeds around the base, and avoid overcrowding.",
            somethingElse: "Leaf Rust: also orange. Rub the spot with your finger: rust leaves orange dust, while algal spots feel fuzzy and leave no dust."
        },
        fil: {
            symptoms: "Nakaumbok at malambot na batik, abuhing-berde sa simula at nagiging kahel o kulay-kalawang, sa ibabaw ng dahon.",
            whatHappened: "Nakita ng PiliCheck ang nakaumbok at malambot na batik. Gawa ito ng alga (Cephaleuros), hindi ng fungus. Tumutubo ito kapag laging basa ang dahon sa mainit at maulang panahon, lalo na sa mahinang puno at sa mababa at malilim na sanga. Kadalasan, hindi ito malubhang problema.",
            whatCanIDo: [
                "Kadalasan, hindi na kailangang mag-spray.",
                "Putulin ang mababa at siksik na sanga para makapasok ang hangin at sikat ng araw.",
                "Lagyan ng pataba kung mahina ang paglaki ng puno.",
                "Hindi tumatalab ang karaniwang fungicide sa alga. Kung malala, magtanong sa inyong agriculturist tungkol sa copper spray.",
                "Kung nasa bunga, balat lang ang apektado, hindi ang laman at buto."
            ],
            prevent: "Siguraduhing hindi binabaha ang lupa, alisin ang damo sa paligid ng puno, at iwasan ang sobrang siksikan ng mga puno.",
            somethingElse: "Leaf Rust: kulay-kahel din. Kuskusin ang batik gamit ang daliri: ang rust ay nag-iiwan ng kahel na pulbos, habang ang batik ng alga ay malambot at walang pulbos."
        },
        sources: [
            { title: "Partido State University – Pili NICER: Pests, diseases & treatments", url: "https://pili-nicer.parsu.edu.ph/bioecology/pests-diseases" },
            { title: "Mississippi State Extension IS1657: Algal Leaf Spot", url: "https://extension.msstate.edu/publications/algal-leaf-spot-southern-magnolia" },
            { title: "Pacific Pests, Pathogens & Weeds: Algal leaf spot (148)", url: "https://www.pestnet.org/fact_sheets/algal_leaf_spot_148.htm" }
        ]
    },

    "Leaf Spot": {
        en: {
            symptoms: "Many small, round brown or black spots, sometimes with a yellow ring.",
            whatHappened: "PiliCheck saw small round spots spread across the leaf. Leaf spot is caused by several kinds of fungi that spread through rain splash and wet leaves. If spots grow and join, that part of the leaf dies.",
            whatCanIDo: [
                "Remove badly spotted leaves and clear fallen leaves.",
                "Water the soil, not the leaves.",
                "If spots keep appearing on new leaves, ask your agriculturist for a fungicide. Follow the label."
            ],
            prevent: "Space seedlings apart. Keep the nursery clean and well-drained.",
            somethingElse: "Anthracnose: bigger, darker, sunken patches, often at the tip or edges. Algal Growth: spots are raised and fuzzy, not flat."
        },
        fil: {
            symptoms: "Maraming maliliit at bilog na batik na kayumanggi o itim, minsan may dilaw na singsing sa paligid.",
            whatHappened: "Nakita ng PiliCheck ang maliliit at bilog na batik na nakakalat sa dahon. Ang leaf spot ay sanhi ng iba't ibang uri ng fungus na kumakalat sa tilamsik ng ulan at sa basang dahon. Kapag lumaki at nagdugtong ang mga batik, namamatay ang bahaging iyon ng dahon.",
            whatCanIDo: [
                "Alisin ang mga dahong maraming batik at linisin ang mga nalaglag na dahon.",
                "Diligan ang lupa, hindi ang mga dahon.",
                "Kung patuloy na nagkakabatik ang mga bagong dahon, magtanong sa inyong agriculturist ng fungicide. Sundin ang nakasulat sa label."
            ],
            prevent: "Bigyan ng pagitan ang mga punla. Panatilihing malinis at hindi binabaha ang nursery.",
            somethingElse: "Anthracnose: mas malaki, mas maitim, at lubog na bahagi, madalas sa dulo o gilid. Algal Growth: nakaumbok at malambot ang batik, hindi patag."
        },
        sources: [
            { title: "UF/IFAS PP142: Leaf Spots and Leaf Blights of Palm", url: "https://ask.ifas.ufl.edu/publication/PP142" },
            { title: "UF/IFAS PP141: Pestalotiopsis Diseases of Palm", url: "https://ask.ifas.ufl.edu/publication/PP141" }
        ]
    },

    "Leaf Rust": {
        en: {
            symptoms: "Small, raised orange to brown bumps that leave orange dust when rubbed.",
            whatHappened: "PiliCheck saw orange-brown bumps that look like rust, a fungus whose powdery spores spread by wind and rain. Rust has not yet been officially recorded on pili, so have it checked.",
            whatCanIDo: [
                "Rub the spot first. Orange dust on your finger means it is likely rust. No dust and a fuzzy feel means it is likely Algal Growth.",
                "Remove infected leaves and clear fallen ones.",
                "Prune crowded branches so air can flow.",
                "Bring a sample leaf to your agriculturist before spraying."
            ],
            prevent: "Keep good airflow and clean ground under the tree.",
            somethingElse: "Algal Growth: a very common look-alike, also called \"red rust.\""
        },
        fil: {
            symptoms: "Maliliit at nakaumbok na butlig na kahel hanggang kayumanggi, na nag-iiwan ng kahel na pulbos kapag kinuskos.",
            whatHappened: "Nakita ng PiliCheck ang kahel-kayumangging butlig na kahawig ng rust (kalawang), isang fungus na ang mala-pulbos na spore ay kumakalat sa hangin at ulan. Wala pang opisyal na tala ng rust sa pili, kaya ipasuri ito.",
            whatCanIDo: [
                "Kuskusin muna ang batik. Kung may kahel na pulbos sa daliri, malamang ay rust. Kung walang pulbos at malambot ang batik, malamang ay Algal Growth.",
                "Alisin ang mga apektadong dahon at linisin ang mga nalaglag.",
                "Putulin ang siksik na sanga para makadaloy ang hangin.",
                "Magdala ng sample na dahon sa inyong agriculturist bago mag-spray."
            ],
            prevent: "Panatilihing mahangin ang paligid at malinis ang lupa sa ilalim ng puno.",
            somethingElse: "Algal Growth: karaniwang kahawig nito, tinatawag ding \"red rust.\""
        },
        sources: [
            { title: "Field Crop Diseases Victoria: Leaf rust", url: "https://extensionaus.com.au/FieldCropDiseasesVic/docs/victorian-guide-to-exotic-pests-and-diseases-of-grain-crops/cropsafe-program/leaf-rust-exotic-strains" },
            { title: "Univ. of Hawaii CTAHR: Cephaleuros (red rust) brochure", url: "https://www.ctahr.hawaii.edu/adap/ASCC_LandGrant/Dr_Brooks/BrochureNo5.pdf" },
            { title: "Manaaki Whenua – Landcare Research: Canarium fungus records", url: "https://biotanz.landcareresearch.co.nz/scientific-names/2925ecdc-65c1-4373-9206-f7db5c206242/associations" }
        ]
    }
};

// Text that is the same for all four diseases.
const SHARED_DISEASE_TEXT = {
    en: {
        aboutResult: "The % shows how closely your photo matches what PiliCheck has learned. It does not show how bad the disease is, and it is not a lab test. Not sure? Retake the photo in daylight, with one leaf, up close.",
        expertIntro: "Ask your Municipal or City Agriculturist, or the DA Regional Field Office 5 (Bicol), if:",
        expertPoints: [
            "the level is Severe",
            "new leaves get spots after 1–2 weeks",
            "many trees have it",
            "you plan to use any spray"
        ],
        expertBring: "Bring a sample leaf in a paper bag."
    },
    fil: {
        aboutResult: "Ipinapakita ng % kung gaano kahawig ang iyong litrato sa mga natutunan ng PiliCheck. Hindi nito sinasabi kung gaano kalala ang sakit, at hindi ito pagsusuri sa laboratoryo. Hindi sigurado? Kumuha ulit ng litrato sa liwanag ng araw, isang dahon lang, at malapitan.",
        expertIntro: "Lumapit sa inyong Municipal o City Agriculturist, o sa DA Regional Field Office 5 (Bicol), kung:",
        expertPoints: [
            "Malala ang antas",
            "may bagong batik pa rin ang mga bagong dahon pagkalipas ng 1–2 linggo",
            "maraming puno ang may sakit",
            "balak mong gumamit ng anumang spray"
        ],
        expertBring: "Magdala ng sample na dahon sa supot na papel."
    }
};

// Names of the severity levels (computed from the photo's colors, see measureSeverity in script.js).
const SEVERITY_NAMES = {
    en: { mild: "Mild", moderate: "Moderate", severe: "Severe" },
    fil: { mild: "Banayad", moderate: "Katamtaman", severe: "Malala" }
};
