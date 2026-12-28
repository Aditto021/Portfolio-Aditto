# Validation

## Current browser review

The production build generated 33 project routes. The original hero still, updated navigation brand and contact heading were inspected in Edge. The table shows local browser runs with reduced motion on to isolate first paint.

| Viewport | First contentful paint | Contact heading lines | Horizontal overflow |
| --- | ---: | ---: | --- |
| Desktop, 1,440 px | 1.60 s | 2 | None |
| Tablet, 850 px | 1.32 s | 2 | None |
| Mobile, 390 px | 0.84 s | 2 | None |
| Small mobile, 320 px | 0.81 s | 2 | None |

The TTA Shop clip was checked at the opening and while scrolling through the product kits. It is a silent, 960 × 600 recording that runs for 7.56 seconds. Public page previews were inspected as a group and compared with their source projects. The ElderCam capture uses the project's local HTML, and FeriWala uses the documented screens from its project submission. View the current [desktop opening](previews/desktop.webp), [tablet opening](previews/tablet.webp), [mobile opening](previews/mobile.webp) and [mobile inquiry](previews/mobile-contact.webp).

The release suite passed 16 applicable checks in Edge and Chrome. The desktop WebGL check exercised the original hero switch and pointer response, TTA Shop playback and pause, project switching and the project still view. Axe found no WCAG A or AA violations on the checked homepage, archive and case. The email-provider adapter passed its mocked delivery and recovery checks.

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

Playwright tests cover project sequence and images, navigation and mobile menus, archive filtering and search, case routes, inquiry form validation, clipboard handoff, skip navigation, the image fallback, WebGL interaction and exit, accessibility checks and the inquiry API. Desktop, tablet and mobile profiles use Edge, Chrome, Firefox and WebKit.

Twenty-five applicable checks passed across the matrix and the isolated Edge rerun. The first Edge image-loading check timed out while the browser used forced software rendering. The native Edge rerun passed. The separate software WebGL check verified rendering, pointer response and switching back to the still. Axe checks on the homepage, archive and a case study passed in Edge and mobile WebKit.

The public project destinations returned HTTP 200 during link verification. GitHub access was checked separately from project deployments. LinkedIn restricts automated requests, so the link uses the profile address from the CV.

The configured contact delivery code was tested with an intercepted provider response for both acceptance and failure. The default email-draft flow was exercised in the browser. Real email delivery requires a verified sender and a private Resend API key on the deployment.
