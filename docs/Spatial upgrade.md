# Spatial portfolio upgrade

## Baseline audit

The existing Next.js site includes 33 project routes, eight featured case studies, an archive with search and filters, a CV-based introduction, services, skills, process, a contact form and a tested email-provider adapter. It uses React Three Fiber, Three.js and deferred GSAP. Only the desktop hero has a WebGL scene, which requires a click. The project screens, cover galleries and most section compositions are flat. The previous throttled mobile Lighthouse run reported 5.1 seconds for largest contentful paint. No verified email sender or API key is present in this workspace.

Keep the existing project data, ordered features, case text, route slugs, images, outgoing source links, accessibility controls, contact validation and deployment stack. The latest user brief supplies the new employment statement, logo, ElderCam cover and two live URLs.

## Visual decisions

The hero uses the original titanium artwork and the original pointer-controlled sculpture, with a switch between the two views. The project gallery places genuine browser captures on 3D monitors. The TTA Shop monitor plays a silent screen recording. Other monitors scroll captured project pages or documented interface views. Project navigation, labels and links use native HTML. The graphite, titanium and cyan palette extends through the archive, contact section and footer.

The [Lusion studio portfolio](https://lusion.co/) informed the relationship between a 3D stage and editorial text. The [Igloo case study](https://rickcreates.com/design/r/2024-07-23-igloo-inc) informed adaptive pixel density and scene focus. The [Codrops WebGL gallery](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/) informed the separation of native controls and textured scene surfaces. The objects and visual treatment here are original.

## Checklist

| Requirement | Component and implementation | State | Verification |
| --- | --- | --- | --- |
| Preserve previous work | App Router, typed data, all 33 URLs, project evidence and contact validation | Implemented | Production build generated all routes |
| Original hero | Original titanium still by default and original pointer-responsive WebGL ribbons on request | Implemented | Desktop view switch, reduced motion and touch fallback |
| Spatial showcase | Featured project index, silent TTA Shop recording, scrolling page textures, pause controls and direct actions | Implemented | Browser verified TTA playback, pause, resume, switching to Jump & Play and returning to a still frame |
| Case studies | Spatial cover, chapter index, procedural title surfaces and keyboard gallery | Implemented | Direct routes, modal, arrows and Escape |
| Employment and branding | Current TTA role, two years of experience, supplied monogram and wordmark | Implemented | Copy and appearance inspected |
| Thumbnail updates | Fresh TTA catalog and Jump & Play homepage captures, supplied ElderCam cover, live Ajker Patshala capture | Implemented | Images displayed in browser and on 3D surfaces |
| Live destinations | ElderCam and Ajker Patshala URLs, per-project buttons, missing-URL status | Implemented | Project URLs returned HTTP 200 individually. LinkedIn restricts automated requests |
| Supporting sections | Editorial layouts, GSAP entrances, chapter movement, skill evidence and process interactions | Implemented | Desktop and mobile review |
| Reduced motion and quality | Automatic simplified touch renderer, adaptive pixel density, visibility-gated rendering, reduced motion and WebGL failure fallbacks | Implemented | Browser checks |
| Inquiry routing and layout | Gmail recipient and web compose option, plus a two-line mobile heading | Implemented | Provider mock, browser draft flow and responsive heading review. Real server delivery requires a verified sender |
| Release | Source control and production deployment | In progress | Confirm the Git revision, production URL, and deployed routes |
