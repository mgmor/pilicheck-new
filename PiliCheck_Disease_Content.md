# PiliCheck – Disease Result Content (English + Filipino)

Handoff for implementation. The same content is in `pilicheck_disease_content.json` (machine-readable). Keep all text bundled inside the app so it works offline; only the Sources links need internet.

## Screen layout

- **Result screen (frame 1):** disease name + confidence %, **Severity Level**, **Key Symptoms**, "Learn more" button.
- **Drawer (frame 2), in this order:**
  1. What happened? → sub-section **About this result**
  2. What can I do? → sub-section **How to prevent it**
  3. Could it be something else?
  4. When to get expert help
  5. Sources (clickable links, compact)
- Classes with no drawer: **Healthy**, **Not Pili Leaf** ("Only Pili Leaf can be scanned!"), **Not a Leaf** ("The image is not a leaf nor a plant!").
- Disease names stay in English in both languages.

## Severity level (computed, not from the model)

percent_affected = diseased_leaf_pixels / leaf_pixels * 100 (leaf pixel = non-background; healthy = HSV hue ~60-170 deg, saturation > ~20%, value > ~20%; everything else on the leaf = diseased). Mild < 10, Moderate 10-25, Severe > 25. If a disease is detected but percent ~0, show Mild. Thresholds must be tuned on our own photos.

**Severity Level (English)**

- **Mild:** A few spots, less than 10% of the leaf.
- **Moderate:** Spots cover 10–25% of the leaf.
- **Severe:** More than 25% of the leaf, or spots joining into big dead patches.

**Antas ng Sakit (Filipino)**

- **Banayad:** Kaunting batik, wala pang 10% ng dahon.
- **Katamtaman:** May batik sa 10–25% ng dahon.
- **Malala:** Higit 25% ng dahon, o nagdudugtong na ang mga batik at bumubuo ng malalaking patay na bahagi.

## Shared sections (same for all 4 diseases)

### English

**About this result**
> The % shows how closely your photo matches what PiliCheck has learned. It does not show how bad the disease is, and it is not a lab test. Not sure? Retake the photo in daylight, with one leaf, up close.

**When to get expert help**
> Ask your Municipal or City Agriculturist, or the DA Regional Field Office 5 (Bicol), if:
> • the level is Severe
> • new leaves get spots after 1–2 weeks
> • many trees have it
> • you plan to use any spray
>
> Bring a sample leaf in a paper bag.

### Filipino

**Tungkol sa resultang ito**
> Ipinapakita ng % kung gaano kahawig ang iyong litrato sa mga natutunan ng PiliCheck. Hindi nito sinasabi kung gaano kalala ang sakit, at hindi ito pagsusuri sa laboratoryo. Hindi sigurado? Kumuha ulit ng litrato sa liwanag ng araw, isang dahon lang, at malapitan.

**Kailan hihingi ng tulong sa eksperto?**
> Lumapit sa inyong Municipal o City Agriculturist, o sa DA Regional Field Office 5 (Bicol), kung:
> • Malala ang antas
> • may bagong batik pa rin ang mga bagong dahon pagkalipas ng 1–2 linggo
> • maraming puno ang may sakit
> • balak mong gumamit ng anumang spray
>
> Magdala ng sample na dahon sa supot na papel.

### Section titles

| Key | English | Filipino |
|---|---|---|
| severity | Severity Level | Antas ng Sakit |
| key_symptoms | Key Symptoms | Pangunahing Sintomas |
| what_happened | What happened? | Ano ang nangyari? |
| about_result | About this result | Tungkol sa resultang ito |
| what_can_i_do | What can I do? | Ano ang magagawa ko? |
| prevent | How to prevent it | Paano ito maiiwasan? |
| something_else | Could it be something else? | Maaari kayang ibang sakit ito? |
| expert_help | When to get expert help | Kailan hihingi ng tulong sa eksperto? |
| sources | Sources | Mga Pinagkunan |

---

## Anthracnose

### English

**Key Symptoms:** Dark brown, slightly sunken patches, often at the leaf tip or edges.

**What happened?**
> PiliCheck saw dark, dead patches with uneven edges, a common sign of anthracnose. It is caused by a fungus (Colletotrichum) that spreads in rainy, humid weather and attacks young leaves and shoots first.
>
> *About this result: (shared text)*

**What can I do?**
> • Cut off spotted leaves and dead shoot tips. Bury or burn them away from the tree.
> • Water the soil, not the leaves.
> • Seedling or Severe level: ask your agriculturist for a fungicide for anthracnose. Follow the label.
> • Big tree with few spots: no spray needed. Watch the new leaves.
>
> **How to prevent it** Space seedlings so leaves dry quickly. Clear fallen leaves, especially in the rainy season.

**Could it be something else?**
> Leaf Spot: also brown spots, but smaller, rounder, and scattered across the leaf instead of at the tip or edges.

**When to get expert help** *(shared text)*

### Filipino

**Pangunahing Sintomas:** Maitim na kayumangging bahagi na bahagyang lubog, madalas sa dulo o gilid ng dahon.

**Ano ang nangyari?**
> Nakita ng PiliCheck ang maitim at patay na bahagi na may hindi pantay na gilid, isang karaniwang palatandaan ng anthracnose. Sanhi ito ng fungus (Colletotrichum) na kumakalat kapag maulan at maalinsangan, at inuuna nito ang mga batang dahon at usbong.
>
> *Tungkol sa resultang ito: (shared text)*

**Ano ang magagawa ko?**
> • Putulin ang mga dahong may batik at ang mga patay na dulo ng usbong. Ibaon o sunugin ang mga ito malayo sa puno.
> • Diligan ang lupa, hindi ang mga dahon.
> • Kung punla o Malala ang antas: magtanong sa inyong agriculturist ng fungicide para sa anthracnose. Sundin ang nakasulat sa label.
> • Malaking puno na kaunti lang ang batik: hindi kailangang mag-spray. Bantayan ang mga bagong dahon.
>
> **Paano ito maiiwasan?** Bigyan ng pagitan ang mga punla para mabilis matuyo ang dahon. Linisin ang mga nalaglag na dahon, lalo na tuwing tag-ulan.

**Maaari kayang ibang sakit ito?**
> Leaf Spot: kayumanggi rin ang batik, pero mas maliit, mas bilog, at nakakalat sa buong dahon sa halip na nasa dulo o gilid.

**Kailan hihingi ng tulong sa eksperto?** *(shared text)*

### Sources (same for both languages)

- [Partido State University – Pili NICER: Pests, diseases & treatments](https://pili-nicer.parsu.edu.ph/bioecology/pests-diseases)
- [UF/IFAS EP659: Anthracnose Disease of Landscape Plants](https://ask.ifas.ufl.edu/publication/EP659)
- [Business Queensland: Anthracnose](https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/diseases/horticultural/anthracnose)

---

## Algal Growth

### English

**Key Symptoms:** Raised, fuzzy spots, gray-green at first and later orange to rust-brown, on top of the leaf.

**What happened?**
> PiliCheck saw raised, velvety spots. These come from an alga (Cephaleuros), not a fungus. It grows when leaves stay wet in hot, rainy weather, mostly on weak trees and low, shaded branches. It is usually a minor problem.
>
> *About this result: (shared text)*

**What can I do?**
> • Usually no spray is needed.
> • Prune low and crowded branches so air and sunlight get in.
> • Fertilize if the tree is growing poorly.
> • Regular fungicides don't work on algae. For heavy cases, ask your agriculturist about a copper spray.
> • If it is on the fruit, only the skin is affected, not the nut.
>
> **How to prevent it** Keep the soil well-drained, remove weeds around the base, and avoid overcrowding.

**Could it be something else?**
> Leaf Rust: also orange. Rub the spot with your finger: rust leaves orange dust, while algal spots feel fuzzy and leave no dust.

**When to get expert help** *(shared text)*

### Filipino

**Pangunahing Sintomas:** Nakaumbok at malambot na batik, abuhing-berde sa simula at nagiging kahel o kulay-kalawang, sa ibabaw ng dahon.

**Ano ang nangyari?**
> Nakita ng PiliCheck ang nakaumbok at malambot na batik. Gawa ito ng alga (Cephaleuros), hindi ng fungus. Tumutubo ito kapag laging basa ang dahon sa mainit at maulang panahon, lalo na sa mahinang puno at sa mababa at malilim na sanga. Kadalasan, hindi ito malubhang problema.
>
> *Tungkol sa resultang ito: (shared text)*

**Ano ang magagawa ko?**
> • Kadalasan, hindi na kailangang mag-spray.
> • Putulin ang mababa at siksik na sanga para makapasok ang hangin at sikat ng araw.
> • Lagyan ng pataba kung mahina ang paglaki ng puno.
> • Hindi tumatalab ang karaniwang fungicide sa alga. Kung malala, magtanong sa inyong agriculturist tungkol sa copper spray.
> • Kung nasa bunga, balat lang ang apektado, hindi ang laman at buto.
>
> **Paano ito maiiwasan?** Siguraduhing hindi binabaha ang lupa, alisin ang damo sa paligid ng puno, at iwasan ang sobrang siksikan ng mga puno.

**Maaari kayang ibang sakit ito?**
> Leaf Rust: kulay-kahel din. Kuskusin ang batik gamit ang daliri: ang rust ay nag-iiwan ng kahel na pulbos, habang ang batik ng alga ay malambot at walang pulbos.

**Kailan hihingi ng tulong sa eksperto?** *(shared text)*

### Sources (same for both languages)

- [Partido State University – Pili NICER: Pests, diseases & treatments](https://pili-nicer.parsu.edu.ph/bioecology/pests-diseases)
- [Mississippi State Extension IS1657: Algal Leaf Spot](https://extension.msstate.edu/publications/algal-leaf-spot-southern-magnolia)
- [Pacific Pests, Pathogens & Weeds: Algal leaf spot (148)](https://www.pestnet.org/fact_sheets/algal_leaf_spot_148.htm)

---

## Leaf Spot

### English

**Key Symptoms:** Many small, round brown or black spots, sometimes with a yellow ring.

**What happened?**
> PiliCheck saw small round spots spread across the leaf. Leaf spot is caused by several kinds of fungi that spread through rain splash and wet leaves. If spots grow and join, that part of the leaf dies.
>
> *About this result: (shared text)*

**What can I do?**
> • Remove badly spotted leaves and clear fallen leaves.
> • Water the soil, not the leaves.
> • If spots keep appearing on new leaves, ask your agriculturist for a fungicide. Follow the label.
>
> **How to prevent it** Space seedlings apart. Keep the nursery clean and well-drained.

**Could it be something else?**
> Anthracnose: bigger, darker, sunken patches, often at the tip or edges. Algal Growth: spots are raised and fuzzy, not flat.

**When to get expert help** *(shared text)*

### Filipino

**Pangunahing Sintomas:** Maraming maliliit at bilog na batik na kayumanggi o itim, minsan may dilaw na singsing sa paligid.

**Ano ang nangyari?**
> Nakita ng PiliCheck ang maliliit at bilog na batik na nakakalat sa dahon. Ang leaf spot ay sanhi ng iba't ibang uri ng fungus na kumakalat sa tilamsik ng ulan at sa basang dahon. Kapag lumaki at nagdugtong ang mga batik, namamatay ang bahaging iyon ng dahon.
>
> *Tungkol sa resultang ito: (shared text)*

**Ano ang magagawa ko?**
> • Alisin ang mga dahong maraming batik at linisin ang mga nalaglag na dahon.
> • Diligan ang lupa, hindi ang mga dahon.
> • Kung patuloy na nagkakabatik ang mga bagong dahon, magtanong sa inyong agriculturist ng fungicide. Sundin ang nakasulat sa label.
>
> **Paano ito maiiwasan?** Bigyan ng pagitan ang mga punla. Panatilihing malinis at hindi binabaha ang nursery.

**Maaari kayang ibang sakit ito?**
> Anthracnose: mas malaki, mas maitim, at lubog na bahagi, madalas sa dulo o gilid. Algal Growth: nakaumbok at malambot ang batik, hindi patag.

**Kailan hihingi ng tulong sa eksperto?** *(shared text)*

### Sources (same for both languages)

- [UF/IFAS PP142: Leaf Spots and Leaf Blights of Palm](https://ask.ifas.ufl.edu/publication/PP142)
- [UF/IFAS PP141: Pestalotiopsis Diseases of Palm](https://ask.ifas.ufl.edu/publication/PP141)

---

## Leaf Rust

### English

**Key Symptoms:** Small, raised orange to brown bumps that leave orange dust when rubbed.

**What happened?**
> PiliCheck saw orange-brown bumps that look like rust, a fungus whose powdery spores spread by wind and rain. Rust has not yet been officially recorded on pili, so have it checked.
>
> *About this result: (shared text)*

**What can I do?**
> • Rub the spot first. Orange dust on your finger means it is likely rust. No dust and a fuzzy feel means it is likely Algal Growth.
> • Remove infected leaves and clear fallen ones.
> • Prune crowded branches so air can flow.
> • Bring a sample leaf to your agriculturist before spraying.
>
> **How to prevent it** Keep good airflow and clean ground under the tree.

**Could it be something else?**
> Algal Growth: a very common look-alike, also called "red rust."

**When to get expert help** *(shared text)*

### Filipino

**Pangunahing Sintomas:** Maliliit at nakaumbok na butlig na kahel hanggang kayumanggi, na nag-iiwan ng kahel na pulbos kapag kinuskos.

**Ano ang nangyari?**
> Nakita ng PiliCheck ang kahel-kayumangging butlig na kahawig ng rust (kalawang), isang fungus na ang mala-pulbos na spore ay kumakalat sa hangin at ulan. Wala pang opisyal na tala ng rust sa pili, kaya ipasuri ito.
>
> *Tungkol sa resultang ito: (shared text)*

**Ano ang magagawa ko?**
> • Kuskusin muna ang batik. Kung may kahel na pulbos sa daliri, malamang ay rust. Kung walang pulbos at malambot ang batik, malamang ay Algal Growth.
> • Alisin ang mga apektadong dahon at linisin ang mga nalaglag.
> • Putulin ang siksik na sanga para makadaloy ang hangin.
> • Magdala ng sample na dahon sa inyong agriculturist bago mag-spray.
>
> **Paano ito maiiwasan?** Panatilihing mahangin ang paligid at malinis ang lupa sa ilalim ng puno.

**Maaari kayang ibang sakit ito?**
> Algal Growth: karaniwang kahawig nito, tinatawag ding "red rust."

**Kailan hihingi ng tulong sa eksperto?** *(shared text)*

### Sources (same for both languages)

- [Field Crop Diseases Victoria: Leaf rust](https://extensionaus.com.au/FieldCropDiseasesVic/docs/victorian-guide-to-exotic-pests-and-diseases-of-grain-crops/cropsafe-program/leaf-rust-exotic-strains)
- [Univ. of Hawaii CTAHR: Cephaleuros (red rust) brochure](https://www.ctahr.hawaii.edu/adap/ASCC_LandGrant/Dr_Brooks/BrochureNo5.pdf)
- [Manaaki Whenua – Landcare Research: Canarium fungus records](https://biotanz.landcareresearch.co.nz/scientific-names/2925ecdc-65c1-4373-9206-f7db5c206242/associations)
