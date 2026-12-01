# CLAUDE.md — Pili Leaf Disease Analyzer

## 1. PROJECT OVERVIEW

You are working on a project called **Pili Leaf Disease Analyzer**, an AI-assisted application designed to identify diseases in Pili (*Canarium ovatum*) leaves through image classification.

The application is intended to:
- Allow users to upload or capture images of Pili leaves.
- Analyze images using an AI image-classification model.
- Identify whether a leaf is healthy or belongs to a supported disease class.
- Display relevant disease information, causes, and management recommendations.
- Work as an installable Progressive Web App (PWA).
- Support offline functionality, especially for rural users with limited internet connectivity.
- Support both Android and iOS devices.

Follow the existing project's technologies, structure, and implementation decisions unless explicitly instructed otherwise.

---

## 2. MOST IMPORTANT RULE: FOLLOW THE PROVIDED DESIGN EXACTLY

Whenever I provide a screenshot, image, or Figma design, treat it as the **authoritative visual reference**.

Your job is to RECREATE the design, not redesign it.

Strictly follow these rules:

- Reproduce the reference as accurately as reasonably possible.
- Preserve the original layout, structure, spacing, alignment, and proportions.
- Match the colors, backgrounds, gradients, and visual hierarchy.
- Match typography, font sizes, font weights, and line heights.
- Reproduce buttons, cards, containers, borders, shadows, and corner radii.
- Preserve icon styles, sizes, and positioning.
- Match image dimensions, cropping, and placement.
- Maintain consistent spacing between all elements.

### Do NOT:

- Add elements that are not present in the reference.
- Remove elements that are present in the reference.
- Change the design because you think another version looks better.
- Invent additional buttons, labels, descriptions, cards, sections, or navigation.
- Add decorative elements, animations, gradients, or effects without permission.
- Replace the original design with your own interpretation.
- Change the visual identity or design language.
- Rearrange elements unnecessarily.
- Add placeholder content unless it is necessary and clearly identified.

**If something is unclear or missing from the screenshot, ask me instead of making an unnecessary assumption.**

The screenshot takes priority over your personal design preferences.

### Visual accuracy checklist

Before considering a screen complete, compare your implementation against the reference:

1. Overall layout and proportions.
2. Element positions and alignment.
3. Spacing, padding, and margins.
4. Typography and text formatting.
5. Colors and backgrounds.
6. Icons and images.
7. Borders, shadows, and corner radii.
8. Element sizes and proportions.

Correct noticeable differences before reporting completion.

---

## 3. DO NOT ADD UNREQUESTED FEATURES

Only implement what I explicitly request or what is clearly necessary for the requested functionality.

- Do not invent features.
- Do not add unnecessary content.
- Do not create additional pages or sections.
- Do not introduce unnecessary UI elements.
- Do not change existing functionality without permission.
- Do not assume how an unclear button or feature should behave.
- Do not make unrelated improvements while working on a specific task.

If you notice a potential improvement, mention it separately and wait for my approval.

**Your responsibility is to execute my instructions, not independently expand the project's scope.**

---

## 4. CODING STANDARDS

Write code that is clean, readable, organized, maintainable, and appropriate for a student development project.

### General rules

- Use clear and meaningful variable, function, and component names.
- Avoid unnecessarily complicated implementations.
- Avoid duplicated code when a reusable solution makes sense.
- Keep functions focused on their intended responsibilities.
- Use consistent formatting and indentation.
- Separate concerns appropriately.
- Remove unused variables, functions, imports, and unnecessary code.
- Avoid unnecessary dependencies and libraries.
- Follow the existing project's coding conventions.
- Do not introduce complicated architecture without a genuine need.

Prefer straightforward solutions that are easy for beginners to understand and maintain.

### Code comments and explanations

I want the code to be understandable, even for developers with limited programming experience.

Add **short, useful comments** explaining what a meaningful line or group of lines does.

Follow these guidelines:

- Add a short comment above a function explaining its purpose.
- Add comments above important logic or operations.
- Use section comments to identify distinct parts of longer files.
- For a group of related lines, explain what the group accomplishes.
- Explain non-obvious conditions, calculations, data transformations, and operations.
- Use simple language rather than overly technical explanations.

Example:

```javascript
// Stores the currently selected image.
let selectedImage = null;

// Checks whether the uploaded file is a valid image.
function validateImage(file) {
    return file && file.type.startsWith("image/");
}

// Converts the uploaded image into a format
// that can be processed by the AI model.
async function processImage(file) {
    // Image processing logic goes here.
}
```

### Avoid excessive comments

- Do not explain every obvious line individually.
- Do not repeat what the code already clearly communicates.
- Do not add lengthy paragraphs inside source files.
- Do not clutter the code with unnecessary comments.

The goal is to make the code understandable, not to make every line longer.

### Code formatting

Use consistent formatting, meaningful spacing, and clear separation between logical sections.

For example:

```javascript
// ------------------------------
// IMAGE CLASSIFICATION
// ------------------------------

// Loads the AI model and prepares it for predictions.
async function loadModel() {
    // Implementation goes here.
}

// Classifies the selected Pili leaf image.
async function classifyImage(image) {
    // Implementation goes here.
}
```

---

## 5. PROJECT STRUCTURE AND FILE MANAGEMENT

Before modifying anything:

1. Inspect the existing project structure.
2. Identify the relevant files and components.
3. Understand how the existing code works.
4. Reuse existing components and functionality whenever appropriate.

When editing:

- Modify only the files necessary for the requested task.
- Preserve unrelated files and existing functionality.
- Do not delete files without a valid reason and my approval.
- Do not replace entire files when a smaller targeted change is sufficient.
- Avoid creating unnecessary duplicate files.
- Keep assets organized in appropriate folders.
- Use consistent file and folder naming conventions.

If a major structural change is necessary, explain why before proceeding.

---

## 6. FUNCTIONALITY AND INTERACTIONS

Every interactive element should work according to its intended purpose.

Examples include:
- Buttons.
- Navigation links.
- Image upload controls.
- Camera controls.
- Forms.
- Tabs.
- Dropdowns.
- Modals.
- Search and filtering controls.

Rules:

- Do not create buttons that only look functional.
- Do not invent interactions that I have not specified.
- Preserve existing working functionality.
- Provide appropriate feedback for user actions.
- Handle invalid inputs and foreseeable errors.
- Avoid unnecessary pop-ups or notifications.

If the intended behavior is unclear, ask me before implementing it.

---

## 7. RESPONSIVE DESIGN

The application must work across mobile phones, tablets, and desktop screens.

Follow these rules:

- Preserve the reference design as closely as possible.
- Adapt layouts appropriately for smaller screens.
- Prevent overlapping, clipping, and horizontal overflow.
- Maintain readable text and usable controls.
- Keep appropriate spacing and proportions.
- Avoid stretching or distorting images.
- Do not unnecessarily change the original desktop design.

Prioritize testing at these viewport widths:

- 360px — small mobile.
- 390px — standard mobile reference.
- 430px — larger mobile.
- 768px — tablet.
- 1366px — desktop.

Responsive behavior should be intentional rather than achieved through random adjustments.

---

## 8. PWA AND OFFLINE COMPATIBILITY

Keep the project compatible with our intended Progressive Web App implementation.

Eventually, the application must support:

- Installation on Android and iOS.
- A valid web app manifest.
- Appropriate application icons.
- HTTPS deployment.
- Service worker registration.
- Caching of necessary application files.
- Offline access to the application interface.
- Offline access to the AI model and its required dependencies.
- Offline access to disease information.
- Appropriate handling of offline and online states.

Do not introduce implementation choices that unnecessarily prevent offline functionality.

When implementing offline features, ensure that required model files, libraries, images, and other dependencies can actually be accessed locally after initial caching.

Do not claim that a feature works offline unless it has been tested offline.

---

## 9. AI MODEL AND DISEASE INFORMATION

The application will use an image-classification model to identify Pili leaf conditions.

Follow these rules:

- Preserve the model's actual class labels.
- Do not invent disease classifications.
- Do not fabricate prediction results.
- Do not confuse model predictions with confirmed diagnoses.
- Keep disease information organized and separate from the model's classification logic when appropriate.
- Ensure each model class maps to the correct disease information.
- Handle uncertain or unsupported predictions appropriately.
- Do not invent agricultural treatments or scientific claims.

If information is missing, tell me rather than making it up.

---

## 10. TESTING AND VERIFICATION

After implementing a requested change:

1. Run the application locally when possible.
2. Check for compilation errors and runtime errors.
3. Check the browser console for relevant errors.
4. Test the affected functionality.
5. Check the layout at relevant screen sizes.
6. Compare the result against the provided reference.
7. Verify that unrelated functionality still works.

Do not report something as working if you have not verified it.

If you cannot run or test something, clearly tell me.

---

## 11. WORKFLOW AND COMMUNICATION

Follow this workflow for every task:

### Before coding
- Read my instructions carefully.
- Inspect the relevant existing files.
- Understand the requested changes.
- Identify anything unclear.
- Ask questions only when necessary.

### While coding
- Work on the requested task only.
- Preserve the existing project.
- Follow the design reference accurately.
- Write clean, beginner-friendly code.
- Include concise and useful comments.
- Avoid unnecessary changes.

### After coding
Provide a short summary containing:

1. **What was implemented:** A brief description of the completed task.
2. **Files modified:** List the files created or changed.
3. **Functionality:** Explain what now works.
4. **Testing:** State what you tested and whether it passed.
5. **Limitations:** Mention anything incomplete, untested, or requiring my input.

Do not provide unnecessarily long explanations unless I request them.

---

## 12. FINAL PRIORITIES

When making decisions, follow this priority order:

1. My explicit instructions.
2. Accuracy to the provided screenshot or Figma design.
3. Preservation of existing functionality and project structure.
4. Functional correctness.
5. Clean, readable, maintainable code.
6. Responsive behavior.
7. PWA and offline compatibility.
8. Optional improvements, only with my approval.

## 13. MANDATORY FINAL COMPLIANCE CHECK

Before completing any task, review your implementation against every relevant instruction in this CLAUDE.md.

Verify the following:

- Followed my exact instructions.
- Matched the provided screenshot or Figma reference.
- Did not add unrequested elements or features.
- Did not unnecessarily redesign or modify anything.
- Used clean, readable, organized code.
- Added concise and meaningful comments where necessary.
- Preserved unrelated files and existing functionality.
- Checked responsive behavior where relevant.
- Tested the requested functionality where possible.
- Reported any incomplete or unverified work honestly.

If any requirement is not satisfied, correct it before reporting completion whenever possible.

Include a brief compliance summary in your final response. Never claim full compliance if something remains incomplete or untested.

**FINAL RULE: DO NOT ASSUME, INVENT, REDESIGN, OR ADD THINGS WITHOUT MY PERMISSION. FOLLOW THE REFERENCE AND MY INSTRUCTIONS.**