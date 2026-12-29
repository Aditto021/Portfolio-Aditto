# Production handbook

## Design system

Use Obsidian #090c11 for the main canvas, graphite #0e131b for panels, off-white #f1f4f8 for headlines and cyan #9be8fc for actions and navigation. Project imagery keeps its own color. Manrope Variable covers the headline and body hierarchy. Space Mono identifies navigation and project metadata. Both are self-hosted.

Margins scale with the viewport. Homepage content uses a 1,280 px maximum width with a responsive gutter. Wide layouts use split editorial sections and two-column project features. At 680 px sections stack, mobile navigation becomes a disclosure, and the sculpture becomes a still. The panels support keyboard activation. Color is paired with shape, text or position when it communicates state.

## Architecture

| Area | Implementation |
| --- | --- |
| Routes | The homepage and archive are pre-rendered. Every case study is generated from the content module. The contact route runs on the server. |
| Content | src/content.ts contains the profile, portfolio, services, skills, work process and optional testimonials. |
| Shared components | SiteHeader and Footer handle navigation. The header uses lighter glass over the landing sculpture and a denser tint on other sections, project pages and the open mobile menu. Work, ProjectExhibit and ProjectLinks handle the showcase. Archive provides filtering and search. Capabilities holds the services, skills and process interactions. ContactForm shares its data validation with the contact route. |
| Visual components | SpatialStage selects desktop or compact assets and loads the renderer near the viewport. The scene projects the beveled screen into CSS coordinates so the video and page scroll stay aligned with the monitor. The studio draws when its camera or layout changes. |
| CSS | src/app/style.css holds shared typography, spacing and navigation. src/app/spatial.css adds the project stage and shared control glow. |
| SEO | Layout metadata, Person structured data, case metadata, sitemap, robots and favicon live under src/app. |

## Motion specification

| Interaction | Behavior |
| --- | --- |
| First paint | The hero and links render with a responsive still. Desktop motion loads after first paint. Text remains visible through hydration. |
| Section entry | Desktop GSAP motion starts as sections enter. ScrollTrigger links the hero art position to scroll. The mobile layout keeps content stable and defers off-screen sections. |
| Buttons and projects | The hero controls have small pointer-driven movement. Project imagery scales on hover and the corner arrow responds. Standard focus indicators are available across the site. |
| Hero scene and exhibits | The original titanium artwork loads first. Explore in 3D opens the original pointer-responsive ribbons on compatible desktops, and Still image switches back. The stage displays the project cover while its preview loads. The page scroll is a compositor animation and the recording plays as native video. Both pause outside the viewport, in hidden tabs and through the preview control. The scenes respect reduced-motion settings. |
| Skill and process controls | Selection changes an inline live region. Service details use native disclosure controls. |
| Load fallback | The initial still stays visible until the scene finishes setup. A context loss restores the still. |

Prototype evaluation compared standard WebGL processing with WebGPU and TSL. A texture-free procedural mesh and WebGL material shader provide the brushed finish and simulated studio reflections. The first renderer generated an environment map on the device. The final shader calculates broad reflections directly, shortening setup and avoiding that texture. The AeroGuard case reuses an existing Blender render.

## Reference review

- The static-header transition reference informed the fixed navigation and independent case-study transitions. The exact Awwwards reference is represented by its title in the brief.
- Mewa Studio informed the distinction between interface motion and GPU rendering. GSAP handles the interface and Three.js handles the material demonstration. [Mewa Studio](https://www.mewastudio.com/en/blog/webgl-threejs-framer-motion-when-and-how-to-use-them)
- Schema UI informed the modular content structure and restrained typography. The portfolio uses a typed content module. [Schema UI Starter](https://starter.schemaui.com/)
- ViFiX informed the contrast between a single hero visual and quieter, evidence-driven pages. [ViFiX](https://vifix.art/)
- Active Theory and Igloo were used to benchmark distinct use of space, art direction and wayfinding. The portfolio prioritizes quick entry to the work and uses WebGL in the hero, featured gallery and project cases. [Active Theory](https://activetheory.net/) · [Igloo](https://www.igloo.inc/)

## Project attribution

The case study text uses project repositories, local source material, public deployments and the updated CV. Team projects identify the documented role. Private projects use short descriptions and public links when available. The personal invitation links to its public site with the source marked private. Ajker Patshala has an on-site case study with local screenshots.

## Release checklist

- Validate the production build, sitemap, the 404 page and every case route.
- Test the hero first paint, pointer movement, touch fallback, reduced motion and an unavailable graphics context.
- Inspect desktop, tablet, narrow mobile, long content and the archive.
- Verify native keyboard behavior, contrast, accessibility names and form status feedback.
- Check project launch URLs and ensure the content reflects the documented team contribution.
- For direct email, test with approved credentials and a controlled recipient. Check the recipient, subject, body, reply address and retry behavior with the provider mock.
- Compare browser timings after changes to rendering, fonts, media or motion.
