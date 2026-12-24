# Portfolio redesign

Make the first screen answer two questions quickly. Who is Besher, and what has he built? Let visitors see a real app before asking them to scroll through a biography.

Keep the site on GitHub Pages with plain HTML, CSS, and a little JavaScript for optional demos. Keep all seven projects and the current public URLs. No build step.

## 1. Design the opening and Fireworks together

Build this first in `index.html` and `index.css`. Review it at phone and desktop sizes before styling the remaining projects.

- [x] Replace the full-height MacBook photo, Impact heading, and oversized social icons with a left-aligned introduction on warm white. Use the system font stack, near-black text, and a generous left margin shared with the work below.
- [x] Set “Besher Al Maleh” as the only H1. Try this opening copy and edit it for voice before release.

  > I’m an iOS engineer. I’ve built a Mac app that writes Swift code and a math game that reads handwriting.

- [x] Use small, underlined GitHub, LinkedIn, and Medium links. Keep Work and Contact easy to reach. Preserve the existing fragment IDs so saved links still work.
- [x] Lead with Fireworks. Place a short explanation alongside the editor screenshot on a near-black background. Use the second screenshot to show the result. Keep the particles and Swift output legible, with no fake window chrome or decorative glow.
- [x] Size the introduction by its content. At 390 × 844 and 1440 × 900, aim to show the start of the Fireworks artwork on initial load. Let text grow naturally at larger accessibility settings.

**Review checkpoint** — Hide the project names. The screenshots and writing should still make the page recognizable as Besher’s work. If the opening could belong to any developer, revise the copy or the framing of the editor.

## 2. Curate the rest of the page

Use the following as the proposed reading order. Give the first four projects space to tell a story. Keep the last three easy to scan.

| Section | Project | Presentation |
| --- | --- | --- |
| Selected Work | Fireworks | Show how a visual effect becomes reusable Swift code. Link to the product site. |
| Selected Work | Draw with Math | Pair a pale blue field with the handwritten answer screen. Explain the model trained on 60,000 digits. |
| Selected Work | InstantWeather | Let the rainy Sydney screen supply the color. Explain how the user chooses backgrounds for different conditions. |
| Selected Work | Classic Barjees | Show the two landscape iPad screens together on a warm neutral background. Describe local and online play. |
| Open Source | QuickTicker | Use the existing example with links to the repository and development article. Reserve space for the optional demo. |
| Earlier Work | Find My Latte | Pair the street view with a short ARKit caption and a muted green accent. Keep the App Store badge and ID `1435110287` through republication. |
| Earlier Work | Lion Search | Pair a compact Mac screenshot with the story of building a first Swift app for an IT support job. Keep the repository and article links. |

- [x] Use one shared alignment grid. Alternate the placement of text and art where it helps the composition. Stack heading, image, description, and action in that order on phones.
- [x] Keep paragraphs around 55–65 characters wide. Give each project one clear primary action. Preserve supporting articles as quieter text links.
- [x] Inspect images at their intended size. The portrait screenshots are only 300 pixels wide. Keep them modest or capture higher-resolution originals before enlarging them.
- [x] Finish with a simple contact footer containing all existing profile links. Avoid repeating the opening at full size.

## 3. Add polish after the static layout works

- [x] Define shared CSS colors for backgrounds, text, links, and focus states. Add a dark appearance with `prefers-color-scheme`. Preserve the original colors of screenshots and App Store badges.
- [x] Use hover and keyboard focus to clarify what opens. Keep links apparent on touchscreens. Avoid scroll reveals, gradient headlines, glass panels, decorative badges, and repeated floating cards.
- [x] Try a small, user-triggered QuickTicker demo that changes a number inside a sentence. Label it as a web preview and keep the static example available without JavaScript.
- [x] Consider a Fireworks preview only if it demonstrates something the screenshots cannot. Start it on request, stop it offscreen, and show a still image for reduced motion. Skip it if it delays the first render or distracts from the editor.

The first release can ship after steps 1 and 2 and the checks below. Demos and dark mode can ship independently.

## Release checks

- [x] Review at 320, 390, 768, 1024, and 1440 pixels wide, including Safari on iPhone and Chrome on desktop. Check wrapping, image sharpness, and anchor destinations at normal size and 200% zoom.
- [x] Tab through the page. Verify visible focus, logical reading order, descriptive links, and readable contrast on every project background.
- [x] Disable JavaScript and enable reduced motion. Confirm every project, screenshot, and destination remains accessible.
- [x] Reserve image dimensions, load the first visible artwork promptly, and lazy-load later screenshots. Compare initial network transfer and layout shifts with the current page.
- [ ] Verify store, product, article, repository, and profile links. The Find My Latte listing may return 404 until republication. Recheck it when the app is live.
- [x] Run `git diff --check` and review the final mobile and desktop screenshots side by side. Preserve `CNAME`, canonical URL, and analytics configuration.

### Local review

- Chrome and iPhone 17 Pro Simulator Safari showed the editor on the first screen. Chrome passed the keyboard, reduced-motion, no-script, and narrow layout checks. At 200% Chrome zoom the page fit the viewport, and axe-core reported no violations in light or dark mode.
- Initial Chrome resource transfer with analytics disabled fell from 1,120 to 563 KiB at 1440px and from 832 to 396 KiB at 390px. Both versions measured zero initial layout shift.
- All original external URLs remain. Find My Latte and freeCodeCamp returned 404. LinkedIn and Medium blocked automated checks.
- The second Fireworks example opens as a full-size image. A separate animation would show less of the actual editor and generated Swift.
