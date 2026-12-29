# Creative direction

The audience is a founder, studio or engineering team evaluating Tanvir Ahmed Aditto for a project. The experience opens with a clear offer, moves into eight projects in the requested order and gives visitors a direct way to discuss work. The CV, original project files, live deployments and documented contributions are the basis for the copy.

## Directions considered

| Direction | Visual system | Hero and motion | Navigation and work | Impression |
| --- | --- | --- | --- | --- |
| Titanium Foundry | Obsidian, cool titanium, restrained cyan. Manrope with Space Mono. | An open structure formed from twisted, ribbed metal fins. A slow camera response and tight cuts into the work. | Stable header, numbered editorial project sequence, wide product imagery. | Precise, tactile and ambitious. |
| Field Notes | Warm graphite, paper white and orange. Condensed grotesk with technical monospace. | An exploded assembly over a drafting table. Layer-by-layer reveals. | A vertical chapter index and annotated equipment contact sheets. | An engineering journal with a field-tested tone. |
| Signal Room | Black, warm silver and green phosphor. Square display type and compact sans-serif. | A spatial cluster of waveforms driven by pointer position. Synchronized pulses and scanner transitions. | Station selector and full-height project sequences. | An experimental instrument with a stronger performance feel. |

Titanium Foundry is the production direction. Its sculpture provides a recognizable first impression, while authentic project images keep the work legible. The stable header is inspired by the supplied page-transition reference. The other visual references informed technical depth, restrained typography and crisp project framing. Composition, sculpture and artwork are original.

## Layout and motion

The opening is an asymmetric split between a large two-line headline and a right-weighted sculpture. A thumbnail rail switches the shared 3D monitor between the eight featured projects. The rail scrolls on smaller screens and follows keyboard and previous or next selection. Three beveled frames and a lit platform give the monitor depth, with lighting drawn from the selected project. The adjacent project panel keeps live and case-study links clear of the screen, and moves below it on tablets and phones. Case studies use a strong headline, authentic capture, short context, technical decisions and gallery. Capability and process sections use aligned rows that make the information easy to compare.

Use cyan for navigation and shared controls. In the showroom, a near-white light core and a wider halo pick up each project’s color. Floor reflections and the monitor’s lower light bar stay behind the captured website. Match the glow on the active thumbnail, live link and playback controls. Maintain a stable reading column, visible focus indicators and short transitions. The portfolio remains readable during scene loading, on reduced motion and with graphics disabled.

## Technology choice

Next.js App Router provides pre-rendered case pages, metadata and a server contact route. React Three Fiber runs the procedural Three.js scene. GSAP handles entry motion and scroll-linked composition. A WebGL 2 scene is the production target because this composition needs a small geometry set and conventional reflection materials. A static optimized render covers unsupported graphics and reduced motion. WebGPU and Three.js TSL remain viable for a future shader-heavy scene. This project has no compute workload that requires them.

References used for design and implementation include [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [GSAP](https://gsap.com/), [Next.js](https://nextjs.org/docs/app) and [Blender](https://www.blender.org/). Blender is suitable for authoring offline geometry and rendering, while the sculpture geometry here is authored in TypeScript for browser iteration and adaptive detail.
