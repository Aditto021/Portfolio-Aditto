# Validation

## Featured showcase

The project rail uses compact covers for all eight featured projects. The desktop studio places project links beside the screen. The links move underneath on narrower viewports. Browser checks cover arrow keys, Home and End selection, thumbnail loading, live and case-study destinations, and playback controls below the projected content. The showroom uses project-tinted light around layered beveled frames. The WebGL renderer still draws on demand. The page captures still scroll in the browser compositor.

The neon lighting pass was visually checked at 1,440, 870 and 390 pixels with TTA Shop, FeriWala and MYOKOTHA. The captures kept moving while the settled stage recorded zero additional WebGL draw calls during the sample. The shaders rendered without console errors in those views.

## Current browser review

The production build generated 33 project routes. The original hero still, glass navigation, social marks and contact heading were inspected in Edge. The table shows single, unthrottled local browser runs with reduced motion on.

| Viewport | First contentful paint | Contact heading lines | Horizontal overflow |
| --- | ---: | ---: | --- |
| Desktop, 1,440 px | 1.72 s | 2 | None |
| Tablet, 850 px | 0.82 s | 2 | None |
| Mobile, 390 px | 0.78 s | 2 | None |
| Small mobile, 320 px | 1.36 s | 2 | None |

The TTA Shop walkthrough uses 1,920-pixel storefront captures on desktop and 960-pixel variants on smaller screens. The store navigation stays pinned while the opening slides crossfade and the page scrolls through the kits and category cards. The original silent video remains the fallback. The 11 project strips have matching desktop and compact variants. The ElderCam capture uses the project's local HTML, and FeriWala uses the documented screens from its project submission. View the current [desktop opening](previews/desktop.webp), [tablet opening](previews/tablet.webp), [mobile opening](previews/mobile.webp), [mobile inquiry](previews/mobile-contact.webp), [TTA Shop showroom](previews/desktop-work.webp) and [MYOKOTHA showroom](previews/myokotha-showroom.webp).

The expanded suite passed 26 applicable checks in Edge, Chrome, Firefox and WebKit. A final focused pass confirmed the glass header in desktop and mobile browsers and exercised the original hero switch and pointer response, TTA Shop playback and pause, project switching and the project still view. The high-resolution studio rendered in Edge without shader errors. Axe found no WCAG A or AA violations on the checked homepage, archive and case. The email-provider adapter passed its mocked delivery and recovery checks.

A browser review measured at least 5.18:1 navigation text contrast through the lighter landing header over a white test background. The shared tint returns when visitors scroll into the work or open a case study. Browser inspection confirmed stronger glow on hover for the live-website button and checked that Facebook uses the supplied link.

## Project preview rendering

The browser review confirmed that the projected image stays inside the monitor on desktop and mobile. The project cover remains visible while a scrolling capture is delayed. Once loaded, the same screen switches to the capture and the pause control appears. The studio did not issue WebGL draw calls during steady capture scrolling in either viewport.

The compositor animation had distinct positions at 120 evenly spaced samples over one second. This checks that the scroll timeline has no fixed 30 fps update limit. It does not measure physical 120 Hz display output. Actual frame delivery depends on the browser and device, and the TTA Shop recording retains its original video frame rate.

The TTA storefront walkthrough was reviewed at the opening, the sensors slide, the kits section and the category grid. A 390 px viewport loaded only the smaller captures and kept the navigation pinned. Both viewport sizes passed the 120-step timeline check. The expanded regression suite passed 28 checks across Edge, Chrome, Firefox and WebKit. The public deployment served all 33 case pages and six new WebP assets. The live desktop and phone monitors scrolled beneath a pinned navigation bar without downloading the fallback video. A separate link check found all 32 distinct project URLs reachable.

## Earlier production baseline

Production build and TypeScript checks passed. The static build generated all 33 project detail pages. The featured sequence has eight case studies with galleries, in the requested order. Local media references and responsive image variants exist for each gallery and portrait.

## Visual review

| View | Captured screen |
| --- | --- |
| Desktop home | [Opening](previews/desktop.webp) |
| Live WebGL scene | [Interactive hero](previews/desktop-webgl.webp) |
| Mobile home | [390 px opening](previews/mobile.webp) |
| Work selection | [Featured projects](previews/desktop-work.webp) |
| Introduction | [About and portrait](previews/desktop-about.webp) |
| Inquiry | [Contact form](previews/desktop-contact.webp) |
| Case study | [FeriWala](previews/case-study.webp) |
| Archive | [Search and filters](previews/archive.webp) |

The review replaced the initial fade that could temporarily hide the headline, corrected the mobile artwork seam, rearranged the final feature card, and replaced the Jump & Play poster with a clear capture of the public product interface. The second renderer replaced a runtime reflection-map setup with simulated studio reflections in the shader. It starts on request and renders only while needed.

## Lighthouse results

Measured against the production server on this Windows computer, using Lighthouse 13.9.1's simulated mobile profile.

| Metric | Initial | Release |
| --- | ---: | ---: |
| Performance | 28/100 | 38/100 |
| Accessibility | 100/100 | 100/100 |
| Best practices | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| Largest contentful paint | 8.0 s | 5.1 s |
| Total blocking time | 2,390 ms | 1,920 ms |
| Cumulative layout shift | 0 | 0 |

Changes included responsive WebP assets, a smaller mobile hero image, deferred desktop animation code, on-demand rendering, reduced prefetching and deferred off-screen sections. The throttled mobile performance remains below target. The separate local browser run at 390 × 844 measured a 0.98 s LCP without simulated network or CPU limits. This is a local single-run measurement. The software-rendered desktop 3D path has higher latency than the still view.

The final native Edge spot check measured first contentful paint at 0.98 s at 1,440 px, 0.61 s at 390 px, and 0.72 s at 320 px on localhost. All three widths matched their document widths with zero horizontal overflow. These local measurements are separate from the throttled Lighthouse run.

## Functional checks

Playwright tests cover project sequence and images, navigation and mobile menus, archive filtering and search, case routes, inquiry validation and retry, skip navigation, the image fallback, WebGL interaction and exit, accessibility checks and the inquiry API. Desktop, tablet and mobile profiles use Edge, Chrome, Firefox and WebKit.

Twenty-five applicable checks passed across the matrix and the isolated Edge rerun. The first Edge image-loading check timed out while the browser used forced software rendering. The native Edge rerun passed. The separate software WebGL check verified rendering, pointer response and switching back to the still. Axe checks on the homepage, archive and a case study passed in Edge and mobile WebKit.

The public project destinations returned HTTP 200 during link verification. GitHub access was checked separately from project deployments. LinkedIn restricts automated requests, so the link uses the profile address from the CV.

The contact form has one submit button. The browser test exercises provider failure, message retention, and a successful retry with the same submission key. The server test mocks the provider and checks the Gmail recipient, reply address and retry header. Live email delivery requires a verified sender and a private Resend API key on the deployment.
