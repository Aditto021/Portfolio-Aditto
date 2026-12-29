# Asset inventory

| Files | Origin and use |
| --- | --- |
| artwork/titanium-original.png and public/media/titanium*.webp | Original portfolio concept artwork generated with the built-in ImageGen tool. The WebP versions are the first-paint image and the graphics fallback. |
| src/components/hero-sculpture.tsx and project-scene.tsx | Original procedural WebGL ribbons, monitor and beveled showroom geometry, materials, lighting and particles. The neon trim, platform rings and floor reflections use procedural shaders. The renderers load separately from still images. |
| public/media/aditto*.webp | Portfolio portrait from the supplied DP2.jpg, cropped and optimized. |
| tta*.webp | Live public storefront capture and local internship catalog screenshot. |
| feriwala*.webp | Composed mobile report captures and original web screenshot from the group submission. |
| resqbot*.webp | Rover prototype photograph and corresponding project website capture. |
| jump*.webp | Public Jump & Play website capture and hardware image from the local team project. |
| myokotha*.webp | Sensor and cradle imagery from the project, plus a capture of the public website. |
| patshala*.webp | Local Ajker Patshala screenshot made without transmitting private source files to a remote preview service. |
| jele*.webp | Captures from the public Jele Barta project site. |
| eldercam*.webp | Captures from the earlier public motion-detection demo. |
| aeroguard*.webp | Project artwork and the existing Blender render from the project folder. |
| public/brand/aditto-mark.webp, aditto-word.webp and aditto-icon.png | Supplied Aditto identity. Built-in ImageGen removed the monogram background. A luminance mask uses the original wordmark letters and lets the glass header show through the gaps. The navigation adds a subtle cyan glow to the mark. |
| public/brand/github.svg, linkedin.png, facebook.png and gmail.png | Official platform marks used with the corresponding links. The Facebook mark preserves the supplied Meta artwork’s shape and colors. [GitHub brand toolkit](https://brand.github.com/foundations/logo), [LinkedIn downloads](https://brand.linkedin.com/downloads), [Meta brand resources](https://www.meta.com/en-gb/brand/resources/facebook/logo/), [Facebook artwork](https://commons.wikimedia.org/wiki/File:Facebook_Logo_2023.png) and [Gmail product icon](https://www.gstatic.com/images/branding/product/1x/gmail_2020q4_48dp.png). |
| public/media/tta-studio*, jump-studio*, eldercam-home* and patshala-live* | Authentic TTA catalog, Jump & Play cover, supplied ElderCam cover and live Ajker Patshala capture. These optimized WebP files supply the HTML preview and WebGL presentation surface. The thumbnail rail reuses the compact covers. |
| public/previews | Silent TTA Shop browser recording and WebP captures for the scrolled monitors. Desktop assets are 1,920 pixels wide and compact variants are 960 pixels wide. MYOKOTHA captures the original WebGL sensor from the visible browser viewport. ElderCam uses the supplied local site source. FeriWala uses the original project-report screens when the web app remains on its splash screen. |
| Fonts | Manrope Variable and Space Mono, self-hosted from Fontsource under SIL Open Font License 1.1. License text ships in the installed font packages. |
| Interface iconography | Lucide icons under the ISC license. |

The artwork and screenshots reference the associated projects and preserve their project branding. No stock image library is used.

## Final artwork prompt

Monogram cutout, using built-in ImageGen with the supplied logo as the sole reference. “Precise background-only removal and one color adjustment of the supplied brand asset. Preserve the exact geometry, contours, gradient joins, proportions, and recognizable blue-and-cyan interlaced monogram. Preserve the exact custom geometric letterforms and spacing of ADITTO. Keep the same two stacked components, monogram above and wordmark below. Recolor only the navy lettering to a solid near-white cool titanium. Every white background pixel and the interior negative spaces of both shapes must be genuinely transparent alpha. No added glow, shadows, borders, new logos, typography, or styling.”

Built-in ImageGen. “Create one original photorealistic luxury technology editorial artwork for a software developer portfolio, 3:2 wide composition. A monumental abstract machined titanium portal, shaped like two broad asymmetrical ribbon fins that twist together into an open loop, with parallel narrow etched channels in the metal, folding through space. Three-quarter perspective, floating over a polished black glass surface with a faint reflection. Dark brushed gunmetal with bright silver edges, a narrow icy cyan edge light, faint optics grid on the floor, restrained fine specks like floating dust. Cinematic high contrast, extremely refined engineered hardware finish. The sculptural form fills the RIGHT and CENTRE two-thirds, with the left quarter and lower-left fading to pure charcoal-near-black (#090b0f). A few soft cyan reflections in the lower right, studio sweep. Architectural scale, distinctive silhouette, realistic metal reflections. A high-end physical sculpture, avoid torus donuts, clutter, purple, broad gradients, text, letters, logos, graphics or interface, people. Single cohesive image, landscape.”
