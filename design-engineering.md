# Design engineering guide

A reference for interface implementation details. Use a technique only when the current task asks for that behavior.

This file does not change a project by itself. Do not restyle existing components, add global CSS, or rewrite working UI just because this guide is present. If the task does not mention the problem a section describes, leave the current implementation alone.

Examples use local class names. Treat those names as placeholders and attach the rules to the elements the task actually names.

Source notes: https://samet.works/design-engineering-tips

## 1. Disable transitions while the theme switches

Use this when a theme toggle animates colours, borders, and shadows at different speeds, so the page looks half light and half dark for a moment.

Leave existing theme transitions alone when the task is not about theme switching.

How to implement:

1. Add a helper class such as `theme-switching` on `html`.
2. Flip `data-theme` or the theme class.
3. Remove the helper class on the next animation frame so hover transitions return immediately.

```css
html.theme-switching * {
  transition: none !important;
}
```

In React, `next-themes` exposes `disableTransitionOnChange` for the same result. The helper class should exist only for that one frame.

## 2. Rotate and scale SVG shapes in place

Use this when an SVG shape rotates or scales around the middle of the whole graphic instead of its own center.

Do not change `transform-box` on icons that are not being transformed.

In SVG, the default `transform-origin` is measured from the viewBox. `center` is then the center of the graphic, so a star can swing through nearby text.

```css
.icon-shape {
  transform-origin: center;
  transform-box: fill-box;
}
```

With `fill-box`, the same `center` origin is the shape’s own center.

## 3. Keep the command-menu highlight moving, not the list

Use this in a keyboard menu when each arrow press pins the active row to the top and the list slides underneath.

Do not change scroll behavior in ordinary page lists unless the task is about this highlight jump.

`scrollIntoView()` defaults to `block: "start"`. `block: "nearest"` scrolls only when the active item would otherwise leave the visible edge.

```javascript
item.scrollIntoView({
  block: "nearest",
});
```

## 4. Use solved alpha instead of fading a brand colour with opacity

Use this when a brand tint is made by lowering opacity and the colour turns dull because it blends with the background.

Do not replace every translucent colour in the project. Apply this only to the tint the task is adjusting.

Choose a semi-transparent colour that still looks like the brand after it blends with the background, then store it as `#RRGGBBAA`.

```css
.brand-tint {
  background-color: #005dff61;
  color: #0089ff;
}
```

`rgba(0, 137, 255, 0.38)` on white can look grey-blue. `#005dff61` is a pre-solved value with similar transparency and a clearer brand hue. Recalculate the solved value for a different brand colour or background.

## 5. Do not animate width on a panel that holds text

Use this when a text panel animates its width and the copy reflows on every frame.

Do not freeze widths on panels that do not contain reflowing text.

Give the inner content its final width, clip the outer shell with `overflow: hidden`, and animate the outer width or clip. The text itself should keep a fixed layout.

```css
.reveal-panel {
  overflow: hidden;
}

.reveal-panel .reveal-panel__inner {
  width: 248px;
}
```

## 6. Do not read and write layout in the same loop

Use this when a loop reads a layout value such as `offsetHeight` and then writes a style on the same item, forcing layout again for every item.

Do not rewrite unrelated render loops that do not interleave layout reads and writes.

Read every needed measurement first, then write every style in a second pass.

```javascript
const heights = items.map((el) => el.offsetHeight);

items.forEach((el, index) => {
  el.style.gridRowEnd = span(heights[index]);
});
```

`span()` here only means turning a measured height into a grid row span.

## 7. Let the page slide over a still sidenav

Use this when closing a sidenav also drags the page sideways because the nav and the page both move.

Do not take navigation out of flow unless the task is about that sideways shift.

Keep the panel visually still, take it out of document flow, and let the page cover it with a solid background and a higher stacking order.

```css
.sidenav {
  position: absolute;
}

.sidenav.is-closed {
  width: 0;
}

.page {
  position: relative;
  z-index: 1;
  background: var(--bg);
}
```

## 8. Show the first frame before motion is ready

Use this when a video or client-rendered composition shows an empty slot until media or JavaScript is ready.

Do not add posters to media the task is not changing.

For video, set a `poster` until the browser has a frame. For a JavaScript composition, render the initial state in HTML, then hydrate it.

```html
<video
  poster="/media/hero-poster.jpg"
  preload="metadata"
  muted
  playsinline
  loop
>
  <source src="/media/hero.mp4" type="video/mp4" />
</video>
```

## 9. Soften dark mode instead of using pure black and white

Use this when a dark theme puts pure white text on pure black and the contrast vibrates or flattens depth.

Do not replace a project’s palette unless the task is about that dark theme. The values below are an example stack, not required tokens.

Use a slightly lifted background, muted secondary text, and quiet borders. Keep the brightest values for primary labels and actions. Perceived contrast is not the same as the mathematical contrast ratio, and WCAG can still be met on a softer base.

```css
:root[data-theme="dark"] {
  --bg: #141414;
  --surface: #1c1c1c;
  --text: #e8e8e8;
  --text-muted: #8a8a8a;
  --border: rgba(255, 255, 255, 0.08);
}
```

## 10. Pause WebGL video texture uploads while things are moving

Use this when a WebGL carousel or similar view uploads several video textures every frame and motion stutters, especially in Safari.

Do not change texture uploads in views that are not dropping frames during motion.

While drag or inertia is active, skip the upload and keep the current texture. Sample the video again when motion stops. `holdLastFrame()` in the example is a local helper name, not a WebGL API.

```javascript
if (isMoving) {
  holdLastFrame();
} else {
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
}
```

## 11. Cycle one toast instead of stacking them

Use this when each action creates another toast and the stack makes it hard to see what just finished.

Do not replace an existing notification system unless the task asks for a single cycling toast.

Reuse one slot, replace the message, and retrigger a short bounce. A CSS animation does not replay just because the text changed. Remove the class, then add it again.

```css
.toast.is-updated {
  animation: toast-bounce 0.45s cubic-bezier(0.34, 1.4, 0.64, 1);
}

@keyframes toast-bounce {
  0% {
    transform: scale(0.96);
    opacity: 0.6;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
```

## 12. Let a textarea grow with its content

Use this when a fixed-height textarea hides writing behind its own scrollbar and that nested scroll fights the page.

Do not set `field-sizing` on every textarea in the project. Apply it only to the fields the task wants to grow.

```css
.growing-field {
  field-sizing: content;
  max-height: 16rem;
}
```

Add a `max-height` when a long paste should stop growing and scroll inside the field. Where `field-sizing` is unsupported, keep the previous sizing behavior.

## 13. Reduce backdrop blur while the page is scrolling

Use this when a frosted bar looks smeary or expensive while the user is scrolling quickly.

Do not change blur on surfaces that stay still during scroll.

Lower the blur while scroll is active, then restore the resting value after motion settles. A short timeout avoids flicker.

```javascript
let scrollBlurTimer;
const bar = document.querySelector(".frosted-bar");

window.addEventListener("scroll", () => {
  bar.style.backdropFilter = "blur(8px)";
  clearTimeout(scrollBlurTimer);
  scrollBlurTimer = setTimeout(() => {
    bar.style.backdropFilter = "blur(24px)";
  }, 120);
});
```

## 14. Use blur and a tint for a modal backdrop

Use this when a modal backdrop is a flat dark sheet that greys out the page and removes depth.

Do not restyle every overlay. Apply this only to the backdrop the task is changing.

```css
.dialog-backdrop {
  backdrop-filter: blur(12px);
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.12),
    rgba(0, 0, 0, 0.18)
  );
}
```

A light tint, often around 10–15% black, keeps context while separating the dialog from the page.

## 15. Pin a streaming chat with an overflow anchor

Use this when new chat or stream tokens call `scrollTo` or set `scrollTop` on every chunk and pull the reader back to the bottom after they have scrolled up.

Do not add this anchor to chats that do not stream, and do not override a reader who has scrolled away.

Turn anchoring off for the messages, keep a 1px anchor at the end, and insert each new message before that anchor. The chat still needs a fixed height and `overflow-y: auto`. Do not append after the anchor. Safari before version 27 does not support this, so keep a small JavaScript fallback there.

```css
.stream * {
  overflow-anchor: none;
}

.stream .stream-anchor {
  overflow-anchor: auto;
  height: 1px;
}
```

## 16. Use tabular numbers on ticking values

Use this when a timer, live stat, price, or OTP field jitters because proportional digits have different widths.

Do not switch body copy to tabular figures.

```css
.tick-value {
  font-variant-numeric: tabular-nums;
}
```

If the font has no tabular figures, a monospace face is the fallback.

## 17. Fade the glass panel, not its parent

Use this when a frosted panel sits inside a wrapper whose opacity animates from 0 to 1. An ancestor with opacity below 1 becomes a backdrop root, so `backdrop-filter` cannot blur the page behind the glass until the fade finishes.

Do not move opacity animations that are not on a backdrop-filter ancestor.

Animate opacity on the glass element itself. If a wrapper still needs motion, use `transform` or `visibility` there.

```css
.glass-panel {
  backdrop-filter: blur(20px);
  transition: opacity 0.3s;
}
```

## 18. Give an elastic drag a limit and a resistance curve

Use this when overscroll maps finger movement one-to-one past the edge and the UI keeps traveling.

Do not add rubber-banding to drags that should stop at the edge.

Use the absolute overshoot for `x`, then restore the drag direction. `d` is the maximum stretch the curve approaches. A lower `c` means stronger resistance. Feed the result into the transform instead of the raw finger delta.

```javascript
const rubberBand = (x, d, c = 0.55) =>
  (1 - 1 / ((x * c) / d + 1)) * d;
```

## 19. Blink the chosen menu row before closing

Use this when a menu disappears on the same pointer-up frame and the choice has no brief confirmation.

Do not add this delay to menus where the task wants an immediate close. Keep the total delay under about 200ms.

```javascript
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function selectMenuItem(item) {
  setHighlighted(false);
  await wait(90);
  setHighlighted(true);
  await wait(90);
  closeMenu();
}
```

Run the real action after close if the animation should not block it.

## 20. Use squircle corners only when the task asks for them

Do not set `corner-shape: squircle` on buttons, cards, or inputs just because this guide is in the project. Ordinary `border-radius` stays the default.

If the task asks for squircle corners, keep `border-radius` as the fallback and add `corner-shape` only on those elements. The property changes corners that already have a radius. A squircle can look tighter at the same radius, so a slightly larger radius may be needed where the property works. Browsers that do not support `corner-shape` keep the normal rounded corner.

```css
.icon-shape {
  border-radius: 24px;
  corner-shape: squircle;
}
```

## 21. Keep text from scaling during a Motion layout animation

Use this when Motion’s `layout` animation scales a container and the text inside stretches with the box instead of staying at its real size.

Do not add `layout` to components the task is not animating.

Put `layout` on the container and `layout="position"` on the text. The words move with the container and keep their size.

```jsx
<motion.div layout>
  <motion.p layout="position">Your text</motion.p>
</motion.div>
```

## 22. Reserve the scrollbar gutter before a modal opens

Use this when opening a modal sets `overflow: hidden` on `body`, the classic scrollbar disappears, and the page jumps sideways into that empty strip.

Do not add this when the task is unrelated to that jump. Overlay scrollbars, common on macOS when they appear only while scrolling, do not take layout space, so the jump may not show up there.

```css
html.reserve-scrollbar-gutter {
  scrollbar-gutter: stable;
}
```

Add that class on the root only when the task asks to reserve the gutter for the page. This is a page-level choice, not a rule for every nested scroller.

## 23. Let a message box grow with what the user types

Use this when a chat or comment composer stays one line, or grows through a script that reads `scrollHeight` and writes an inline height on every input.

Do not replace every composer in the project. Apply this only to the field the task names.

```css
.composer {
  field-sizing: content;
  min-height: 2.5rem;
  max-height: 12rem;
  overflow-y: auto;
}
```

`field-sizing: content` lets the browser grow the textarea with the text. Use `max-height` and `overflow-y: auto` when a long paste should scroll inside the field. Support is still incomplete, so keep the previous resize script behind a feature check where `field-sizing` is missing.

## 24. Show a field error after the user finishes, not while typing

Use this when `:invalid` styles mark a field wrong on the first keystroke, before the user has finished.

Do not restyle every form control. Keep `required` and type constraints on the input. Change only when the error appearance shows.

`:user-invalid` applies after the value is invalid and the user has left the field or tried to submit.

```css
.signup-field:user-invalid {
  border-color: var(--error);
  outline-color: var(--error);
}
```

Show a visible error message at the same moment, on blur or submit. Where `:user-invalid` is unavailable, mirror that timing in JavaScript with a touched or submitted flag instead of styling `:invalid` on every input event.

## 25. Keep a dialog list from scrolling the page behind it

Use this when scrolling to the end of a list inside a modal or sheet passes the gesture to the page behind the dialog.

Do not set this on every scroll container. The page can still use `overflow: hidden` on `body` while the dialog is open if the page itself should not scroll.

```css
.dialog-list {
  overflow-y: auto;
  overscroll-behavior: contain;
}
```

`contain` stops scroll chaining at that list. The list still scrolls. Only the bleed-through to the page underneath is blocked.

## 26. Open an accordion smoothly at any content height

Use this when an accordion tries to animate `height: auto` and snaps, or uses a hard-coded pixel height that breaks when the copy changes.

Do not rebuild accordions the task is not changing.

Browsers cannot interpolate to or from `height: auto`. Animate `grid-template-rows` from `0fr` to `1fr`, and give the inner wrapper `min-height: 0` and `overflow: hidden`.

```css
.disclosure__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.5s ease;
}

.disclosure__panel.is-open {
  grid-template-rows: 1fr;
}

.disclosure__panel-inner {
  min-height: 0;
  overflow: hidden;
}
```

Toggle the open class from JavaScript. If closed content must be inert, wait for `transitionend` on `grid-template-rows`. When `prefers-reduced-motion: reduce` matches, skip the transition and open instantly.

## 27. Stop a double-click on a control from selecting its label

Use this when a fast double-click on a toggle or short button label selects the word instead of only activating the control.

Do not set `user-select: none` on every button, and do not block selection on paragraphs or long text someone may need to copy. If a control contains a lot of copyable text, separate the action from that text.

```css
.choice-toggle {
  user-select: none;
}
```

Clicks and keyboard activation still work. Only text selection on that control is turned off.

## Sources

- Andreas Kruszaki: https://x.com/andreaskruszaki
- Batuhan: https://x.com/batukrskl
- Gabriel: https://x.com/gabriell_lab
- Josh Puckett: https://x.com/joshpuckett
- Michael Filipiuk: https://x.com/MichaelFilipiuk
- Nichy: https://x.com/0xnichy
- Nick: https://x.com/n___vc
- Olawale Balo: https://x.com/walebuilds_
- Samet Özkale: https://x.com/sametozkale
