# Spatial portfolio upgrade

## Baseline audit

The existing Next.js site includes 33 project routes, eight featured case studies, an archive with search and filters, a CV-based introduction, services, skills, process, a contact form and a tested email-provider adapter. It uses React Three Fiber, Three.js and deferred GSAP. Only the desktop hero has a WebGL scene, which requires a click. The project screens, cover galleries and most section compositions are flat. The previous throttled mobile Lighthouse run reported 5.1 seconds for largest contentful paint. No verified email sender or API key is present in this workspace.

Keep the existing project data, ordered features, case text, route slugs, images, outgoing source links, accessibility controls, contact validation and deployment stack. The latest user brief supplies the new employment statement, logo, ElderCam cover and two live URLs.

## Visual decisions

The hero uses the original titanium artwork and the original pointer-controlled sculpture, with a switch between the two views. The project gallery places genuine browser captures on 3D monitors. The TTA Shop monitor animates responsive storefront captures beneath a pinned header, with its silent screen recording available if the main captures fail to load. Other monitors scroll captured project pages or documented interface views. Project navigation, labels and links use native HTML. The graphite, titanium and cyan palette extends through the archive, contact section and footer.

The [Lusion studio portfolio](https://lusion.co/) informed the relationship between a 3D stage and editorial text. The [Igloo case study](https://rickcreates.com/design/r/2024-07-23-igloo-inc) informed adaptive pixel density and scene focus. The [Codrops WebGL gallery](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/) informed the separation of native controls and textured scene surfaces. The objects and visual treatment here are original.

## Checklist

| Requirement | Component and implementation | State | Verification |
| --- | --- | --- | --- |
| Preserve previous work | App Router, typed data, all 33 URLs, project evidence and contact validation | Implemented | Production build generated all routes |
| Original hero | Original titanium still by default and original pointer-responsive WebGL ribbons on request | Implemented | Desktop view switch, reduced motion and touch fallback |
| Spatial showcase | Featured project index, graphite 3D studio, high-resolution monitor, compositor-driven TTA Shop walkthrough and project scrolling, and pause controls | Implemented | Browser verification covers the storefront slides, pinned header, smooth loop, recording fallback, pause and resume, a delayed Jump & Play capture and returning to a still frame |
| Case studies | Spatial cover, chapter index, procedural title surfaces and keyboard gallery | Implemented | Direct routes, modal, arrows and Escape |
| Employment and branding | Current TTA role, two years of experience, supplied monogram and wordmark | Implemented | Copy and appearance inspected |
| Thumbnail updates | Fresh TTA catalog and Jump & Play homepage captures, supplied ElderCam cover, live Ajker Patshala capture | Implemented | Images displayed in browser and on 3D surfaces |
| Live destinations | ElderCam and Ajker Patshala URLs, per-project buttons, missing-URL status | Implemented | Project URLs returned HTTP 200 individually. LinkedIn restricts automated requests |
| Supporting sections | Editorial layouts, GSAP entrances, chapter movement, skill evidence and process interactions | Implemented | Desktop and mobile review |
| Reduced motion and quality | Automatic simplified touch renderer, adaptive pixel density, visibility-gated rendering, reduced motion and WebGL failure fallbacks | Implemented | Browser checks |
| Inquiry routing and layout | One direct send button for the Gmail recipient and a two-line mobile heading | Implemented | Provider mock, browser success and retry states, and responsive heading review. Live delivery requires a verified sender and sending key |
| Shared navigation and controls | Translucent header across routes, brighter hover and focus glow, and official Facebook mark in contact and footer | Implemented | Compare the header before and after scroll, open the mobile menu and check the supplied profile link |
| Release | GitHub main and Vercel’s Next.js production build | Published | The public site and all 33 case pages responded. Vercel denied assignment of the dotted hostname |

## Prompt-by-prompt review

1. **Inventory and CV**. Rechecked the authenticated GitHub listing and the local drive inventory. It now lists 27 repositories, including seven private repositories and 13 collaborator repositories. The private inventory and source CV stay in the workspace.
2. **Creative brief and initial production directive**. Reviewed the visual references, original artwork, design system, typed content model and motion specifications. The site uses Next.js, React Three Fiber, Three.js, GLSL and GSAP. The separate design and asset documents record the benchmarking, original geometry and asset sources.
3. **Featured work and live destinations**. Kept the eight requested projects in order and retained 33 detailed project routes. TTA Shop, Jump & Play, ElderCam and Ajker Patshala use authentic cover assets. Direct links use the actual destinations and every project URL returned HTTP 200 during the release audit.
4. **Hero and gallery animation**. Restored the original still and opt-in 3D hero at the user's request. The project exhibits continue to use real-time scenes, with eleven primary website previews. Projects without a captured deployment use their documented imagery or a title surface.
5. **Project recording and product visibility**. Recaptured the TTA Shop walkthrough with the original product photos fully loaded and made the scroll follow the browser's display refresh. The scroll previews use 1,920-pixel desktop captures and 960-pixel mobile variants. Captured the MYOKOTHA sensor in the visible browser viewport while the site's WebGL model was rendered. The showroom geometry sits physically behind the monitor.
6. **Personal details, spacing and links**. Reviewed the two-year experience statement, current responsibilities, original Aditto logo and official social marks. The contact heading fits in two lines at 320 and 390 pixels. Facebook links to the supplied address. The contact route sends inquiries to the supplied Gmail account.
7. **Final production checks**. Rechecked the glass navigation, button states, responsive layouts, reduced-motion views, builds, routes, metadata and inquiry validation. The validation document tracks observed results and any remaining deployment limitations.
