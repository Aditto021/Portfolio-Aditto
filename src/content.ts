export const profile = {
  name: "Tanvir Ahmed Aditto",
  title: "Software Developer & Creative Technologist",
  location: "Dhaka, Bangladesh",
  email: "tanviraditto92@gmail.com",
  github: "https://github.com/Aditto021",
  linkedin: "https://www.linkedin.com/in/tanvir-ahmed-aditto-35808b358",
  facebook: "https://www.facebook.com/tanviraditto92/",
  biography: "I build full-stack products, mobile apps and interactive websites. My work spans the software people use and the physical systems it can control.",
  approach: "I start with the workflow, then design the interface and build the systems that make it behave reliably. My background in robotics, teaching and 3D animation gives me more than one way to work through a problem.",
  education: "Computer Science and Engineering · Independent University, Bangladesh",
  experience: "2 years of experience",
  employer: "The Tech Academy",
  currentRole: "Academic Executive, Web App and Software Developer, and AI Officer",
  testimonials: [] as { quote: string; name: string; context: string }[],
};

export type ProjectLink = { label: string; url: string; kind?: "live" | "code" };
export type Visual = { src: string; alt: string; caption?: string };
export type Project = {
  slug: string;
  name: string;
  category: "Commerce" | "Web" | "Robotics" | "AI & Accessibility" | "Coursework";
  summary: string;
  role?: string;
  detail?: string;
  stack: string[];
  links?: ProjectLink[];
  cover?: Visual;
  gallery?: Visual[];
  featured?: boolean;
  color?: string;
  status?: string;
  story?: { challenge: string; evidence: string; direction: string; implementation: string; outcome: string };
};

const art = (file: string, alt: string, caption?: string): Visual => ({ src: "/media/" + file + ".webp", alt, caption });
const site = (url: string, label = "Live website"): ProjectLink => ({ label, url, kind: "live" });
const repo = (name: string, label = "GitHub"): ProjectLink => ({ label, url: "https://github.com/" + name, kind: "code" });

export const featured: Project[] = [
  {
    slug: "tta-shop", name: "TTA Shop", category: "Commerce", featured: true, color: "#ff816b",
    summary: "A robotics storefront with a searchable parts catalog, checkout and a staff console for fulfillment.",
    detail: "An Express API validates prices and stock at checkout, with PostgreSQL and Drizzle behind the catalog and orders.",
    role: "Led design, full-stack development, testing and deployment.",
    stack: ["React", "Express", "PostgreSQL", "Drizzle", "TypeScript", "Firebase Auth", "Vercel"],
    links: [site("https://shop-thetechacademy.vercel.app/")],
    cover: art("tta-studio", "TTA Shop storefront and robotics product imagery", "The live Tech Academy storefront."),
    gallery: [art("tta-detail", "Robotics components in the public TTA Shop catalog", "Live catalog and storefront navigation.")],
    story: {
      challenge: "Help students and parents navigate a technical catalog while giving staff control of stock, product listings and fulfillment.",
      evidence: "The catalog, cart, checkout and staff console cover the order lifecycle from product discovery to fulfillment.",
      direction: "The customer storefront and staff console share the same product data. Each interface is organized around its own tasks, from finding the right component to processing an order.",
      implementation: "React and TypeScript power both interfaces. Express handles checkout against Neon PostgreSQL through Drizzle, with Firebase Authentication for sign-in. Server-side checks validate current prices and inventory before orders are accepted. Checkout supports bKash and cash on delivery.",
      outcome: "The deployed product includes an 18-page storefront, a 14-screen staff interface and automated tests for the API.",
    },
  },
  {
    slug: "feriwala", name: "FeriWala", category: "Commerce", featured: true, color: "#a78bfa",
    summary: "A cross-platform shopping experience inspired by Bangladeshi cycle vendors, with an Android app and web storefront.",
    detail: "A custom GLSL shader brings movement to the Flutter interface. Firebase backs accounts, wishlists, carts and order tracking.",
    role: "Built shopping interfaces, designed animated interactions and wrote the custom GPU shader.",
    stack: ["Flutter", "GLSL", "Firebase", "Dart", "GitHub Actions"],
    links: [site("https://feriwala.web.app/", "Web shop"), site("https://feriwala.web.app/get", "Android app"), site("https://feriwala-admin.web.app/", "Admin sign-in"), repo("Aditto021/Mobile-App-and-Dev")],
    cover: art("feriwala", "Three FeriWala mobile screens showing the catalog, a product and the cart", "The Android storefront, from catalog to cart."),
    gallery: [art("feriwala-detail", "FeriWala web storefront on desktop", "The desktop version of the Flutter storefront.")],
    story: {
      challenge: "Create a recognizable shopping experience that carries the same browsing, cart and order flows across Android and the web.",
      evidence: "The storefront and staff dashboard demonstrate the order journey from guest checkout through staff confirmation.",
      direction: "A cycle-vendor character, violet color palette and custom shader give the storefront a visual identity. Motion cues mark transitions between the catalog, product details and cart.",
      implementation: "Flutter and Dart provide the cross-platform interface. Firebase supports accounts, carts, wishlists and order tracking. GitHub Actions automates app builds, and the checkout uses a demonstration payment flow.",
      outcome: "The published experience includes the web shop, an Android download page and a Firebase-backed staff dashboard.",
    },
  },
  {
    slug: "resqbot", name: "ResQBot", category: "Robotics", featured: true, color: "#fb9959",
    summary: "A teleoperated response rover that streams video and sensor readings into an AI-assisted operator console.",
    detail: "ESP32-CAM video feeds a Python vision pipeline with YOLO pose estimation, open-vocabulary detection and monocular depth estimation.",
    role: "Co-developed the rover and AI dashboard and co-authored the research manuscript.",
    stack: ["ESP32", "Python", "YOLO", "MiDaS", "scikit-learn", "Claude API", "React", "TypeScript", "Three.js"],
    links: [site("https://resqbot-phi.vercel.app/"), repo("Aditto021/ROBOTICS")],
    cover: art("resqbot-detail", "The public ResQBot project website", "The web showcase for the rover and its research."),
    gallery: [art("resqbot", "The ResQBot hardware prototype on a test bench", "Original prototype photography from the robotics project.")],
    story: {
      challenge: "Give a remote operator a way to drive a compact rover, interpret telemetry and inspect a live camera feed from the same workstation.",
      evidence: "The hardware build, operator console and research manuscript document the prototype architecture and controlled evaluation.",
      direction: "The architecture separates embedded control, vision inference and the web presentation, so the physical rover and its software can evolve independently.",
      implementation: "The ESP32-CAM streams video into a Python dashboard. YOLO estimates human pose and detects objects, while MiDaS estimates scene depth from a single camera. A scikit-learn pipeline flags sensor anomalies, and an optional Claude integration generates reports from mission data.",
      outcome: "The prototype demonstrates remote operation and AI-assisted scene interpretation under controlled test conditions.",
    },
  },
  {
    slug: "jump-and-play", name: "Jump & Play", category: "Web", featured: true, color: "#66e9cf",
    summary: "An interactive showcase for a motion-controlled gaming platform designed for indoor play and activity venues.",
    detail: "A Three.js demo follows a jump from seven force-sensitive resistors through an ESP32 wireless controller to the on-screen game.",
    role: "Contributed to the product website and its interactive presentation.",
    stack: ["Three.js", "JavaScript", "Node.js", "PostgreSQL", "ESP32", "Vercel"],
    links: [site("https://jump-and-play-bd.vercel.app/"), repo("Cyber-Stream/Jump-and-Play")],
    cover: art("jump-studio", "Jump & Play website showing the movement-driven gaming platform", "The live Jump & Play website."),
    gallery: [art("jump-detail", "Jump & Play movement platform product image", "The pressure-sensing play platform.")],
    story: {
      challenge: "Show how full-body movement becomes digital game input and help venue operators picture the experience in their space.",
      evidence: "Game footage, hardware photography and an interactive demonstration show the connection between the player, the pressure-sensing platform and the game.",
      direction: "A visual sequence follows a jump from physical input to the on-screen response. Venue-focused content explains where the experience fits and provides a direct inquiry path.",
      implementation: "Three.js renders the interactive hardware demonstration. The website also pairs browser-native media with a WhatsApp handoff and an optional Node.js and PostgreSQL inquiry API.",
      outcome: "The published showcase covers the hardware, playable experiences and use cases for indoor play centers and activity venues.",
    },
  },
  {
    slug: "myokotha", name: "MYOKOTHA", category: "Web", featured: true, color: "#84dfcd",
    summary: "A launch experience for a wearable interface that explores muscle-triggered communication.",
    detail: "Three.js and WebGL let visitors rotate the sensor, watch magnetic docking and explore a simulated muscle signal.",
    role: "Built the launch site and browser-based 3D product experience.",
    stack: ["Three.js", "JavaScript", "WebGL", "Vercel"],
    links: [site("https://www.myokotha.com/"), repo("Aditto021/Muscle-Based-Communication")],
    cover: art("myokotha", "MYOKOTHA wearable sensor and its white charging cradle", "Product cutouts from the MYOKOTHA web project."),
    gallery: [art("myokotha-detail", "MYOKOTHA website with wearable product and introduction", "The live product presentation.")],
    story: {
      challenge: "Make a muscle-triggered communication concept understandable through a visual demonstration of the wearable and its signal.",
      evidence: "The site pairs product photographs with an interactive sensor viewer, a charging-cradle sequence and a simulated signal.",
      direction: "Visitors can inspect the enclosure, see the sensor dock magnetically and understand the signal through distinct interactive scenes.",
      implementation: "The Three.js viewer supports pointer, touch and keyboard rotation. Product cutouts provide a fallback when WebGL is unavailable, and the suitability check runs locally in the browser.",
      outcome: "The public launch site demonstrates the sensor, charging cradle and simulated signal behavior before a preorder inquiry.",
    },
  },
  {
    slug: "ajker-patshala", name: "Ajker Patshala", category: "AI & Accessibility", featured: true, color: "#efbd72",
    summary: "A picture-led Bangla learning platform with Alo, a conversational AI tutor for stories, lessons and quizzes.",
    detail: "Gemini Live connects real-time dialogue to lesson visuals, with regional dialect support and a built-in teacher when live voice is unavailable.",
    role: "Contributed the Alo voice tutor, illustrated lessons and regional-language support.",
    stack: ["Gemini Live", "JavaScript", "Node.js", "Speech Synthesis"],
    links: [site("https://ajkerpatshala.vercel.app/")],
    cover: art("patshala-live", "Illustrated Bengali Ajker Patshala homepage and lesson controls", "The live Ajker Patshala homepage."),
    gallery: [art("patshala-detail", "Ajker Patshala illustrated lesson topics", "Picture-led lesson navigation in the local frontend.")],
    story: {
      challenge: "Make lessons accessible to learners who prefer speaking and listening in Bangla or are still developing reading fluency.",
      evidence: "Illustrations, audio narration and quizzes let learners move between listening, looking and answering within the same lesson.",
      direction: "Voice and pictures are primary controls. Visible controls mirror the conversational path for learners who prefer taps or keyboard input.",
      implementation: "When configured, Gemini Live powers an interruptible spoken conversation that can switch lesson visuals as the learner speaks. The interface supports standard Bangla and eight regional dialects. A built-in teacher keeps lessons and quizzes available without the live voice service.",
      outcome: "The deployed learning experience brings illustrated stories, quizzes, saved progress and the Alo interface into one browser application.",
    },
  },
  {
    slug: "jele-barta", name: "Jele Barta", category: "AI & Accessibility", featured: true, color: "#64c9f3",
    summary: "A Bangla-first marine conditions prototype that translates weather and wave forecasts into visuals and audio.",
    detail: "The feature build combines Open-Meteo Marine data with an optional Gemini assistant grounded in current readings.",
    role: "Authored the picture-first interface and the weather, voice assistant and siren features in the prototype branch.",
    stack: ["Open-Meteo Marine", "Gemini", "Node.js", "Android WebView", "JavaScript", "Firebase"],
    links: [site("https://jelebarta.vercel.app/", "Project website"), repo("Sharleez-15/Fisher_Safety/pull/2", "My pull request")],
    cover: art("jele", "Jele Barta Bangla project promotion and coastal weather visual", "The public Jele Barta project page."),
    gallery: [art("jele-detail", "Jele Barta project feature section in Bangla", "The promotional site explains the app’s weather and communication features.")],
    story: {
      challenge: "Make changing coastal conditions easy to scan on a small screen in Bangla, including where connectivity is limited.",
      evidence: "The feature branch documents source-tagged forecasts, wave readings, spoken Bangla and tests for fallback behavior.",
      direction: "The interface turns forecast data into weather pictograms, short labels and spoken readings. Cached conditions and built-in guidance keep core screens useful during service interruptions.",
      implementation: "Node.js combines weather data with Open-Meteo Marine wave and swell readings. The feature branch passes available readings to an optional server-side Gemini assistant and uses Bangla speech output. An Android WebView shell and local siren are also part of the prototype.",
      outcome: "The public site presents the concept. The linked feature branch contains the working interface and service integrations for evaluation.",
    },
  },
  {
    slug: "eldercam", name: "ElderCam", category: "AI & Accessibility", featured: true, color: "#a2e5fc",
    summary: "An at-home monitoring prototype that flags potential falls and changes in activity for family carers.",
    detail: "A local YOLO pose pipeline uses OpenVINO for inference. A web dashboard and Flutter app surface flagged events for review.",
    role: "Developed the local vision application and carer dashboard.",
    stack: ["YOLO Pose", "OpenVINO", "OpenCV", "Flutter", "Python", "SQLite"],
    links: [site("https://eldercam.live/"), repo("Aditto021/ElderCam"), site("https://elder-cam.vercel.app/", "Early motion demo")],
    cover: art("eldercam-home", "ElderCam homepage showing the Peace of mind, closer to home headline and an indoor camera", "The current ElderCam website cover, supplied by Aditto."),
    gallery: [art("eldercam-detail", "ElderCam motion detector demo timeline", "Sample motion events from the early public demo.")],
    story: {
      challenge: "Help carers review changes in posture and activity while keeping the video-analysis workload on the computer at home.",
      evidence: "The public evaluation includes sample falls and everyday motion. The motion demo shows how an event appears on a video timeline.",
      direction: "Configurable zones, event clips and approved carer access give the dashboard a clear review flow, from live video to event acknowledgment.",
      implementation: "OpenCV processes camera frames, YOLO estimates body posture and OpenVINO runs inference on local hardware. SQLite stores event history. The Flutter companion and web dashboard expose alerts and review tools to approved carers.",
      outcome: "The home-care prototype includes local camera setup, a live dashboard, a mobile companion and a public motion demo.",
    },
  },
];

export const archive: Project[] = [
  {
    slug: "finwell", name: "FinWell", category: "Commerce",
    summary: "A student finance dashboard with spending analytics, budget projections and personalized recommendations.",
    detail: "An Express and MySQL application calculates financial health with a deterministic rules engine. An optional Claude integration generates narrative insights from budget and savings data.",
    role: "Built the full-stack application and recommendation engine.",
    stack: ["Express", "MySQL", "EJS", "Claude API"], links: [repo("Aditto021/student-financial-wellness")],
  },
  {
    slug: "aeroguard", name: "AeroGuard AI", category: "Web",
    summary: "A property-monitoring prototype with simulated drone telemetry, device controls and Gemini-assisted alert summaries.",
    detail: "The React console brings property, device and alert workflows into one interface. Firebase backs the application, and a configurable Gemini integration summarizes individual alerts.",
    stack: ["React", "TypeScript", "Firebase", "Express", "Gemini"], links: [site("https://aero-guard-bd.vercel.app/")],
    cover: art("aeroguard", "Home monitoring hardware in a garden", "Original AeroGuard visual."),
  },
  {
    slug: "openlearn-world", name: "OpenLearn World", category: "Web",
    summary: "An offline-capable learning platform for lessons, quizzes, language practice and progress tracking.",
    detail: "A React PWA uses a service worker and local progress storage. An Express API connects to MongoDB Atlas when configured, and bundled content keeps the learning interface usable offline.",
    role: "Built and maintained the learning platform prototype.",
    stack: ["React", "TypeScript", "Vite", "Express", "MongoDB"], links: [repo("Aditto021/openlearn-world")],
  },
  {
    slug: "openlearn-lab", name: "OpenLearn Lab", category: "Web",
    summary: "A browser learning workspace for lessons, media, chess and project tools, with an optional local voice tutor.",
    detail: "The optional AI runtime uses llama.cpp with a compact DeepSeek model. English and Bangla speech recognition run locally through Whisper and Sherpa-ONNX, and eSpeak NG reads replies aloud.",
    stack: ["JavaScript", "Node.js", "llama.cpp", "DeepSeek", "Whisper", "Sherpa-ONNX"], links: [repo("mrtechacademy/OPENLEARN-LAB")],
  },
  {
    slug: "gameforge", name: "Gameforge", category: "Web",
    summary: "A browser arcade with a searchable game catalog, category filters and an integrated player for HTML5 and Three.js titles.",
    detail: "A static JavaScript interface handles discovery and launches each game in the player. Selected titles use Three.js for browser-rendered 3D environments.",
    stack: ["JavaScript", "HTML", "Three.js"], links: [repo("fazatifrahman-boop/game-forge")],
  },
  {
    slug: "dessert-classification", name: "Bangladeshi Dessert Classification", category: "AI & Accessibility",
    summary: "Explainable image classification for Bangladeshi desserts using PyTorch, LIME and Grad-CAM.",
    detail: "A convolutional neural network classifies dessert images with augmented training data. LIME and Grad-CAM highlight influential regions, while confusion matrices show where classes are mistaken for each other.",
    stack: ["Python", "PyTorch", "Torchvision", "LIME", "Grad-CAM"], links: [repo("KhanSamiulArefin/Bangladeshi_Dessert_Classification_with_Deep_Learning")],
  },
  {
    slug: "hamdard", name: "Hamdard Laboratories Simulation", category: "Coursework",
    summary: "A JavaFX operations simulator covering customer orders, distributor inventory, shipments, returns and payments.",
    detail: "The desktop application models customer browsing, cart and ordering alongside distributor workflows for stock, dispatch and returns.",
    role: "Developed the customer and distributor modules.", stack: ["Java", "JavaFX", "Maven"],
  },
  {
    slug: "smart-blood-bank", name: "Smart Blood Bank Management", category: "Coursework",
    summary: "A system design for coordinating blood donors, inventory and requests through a central workflow in Bangladesh.",
    detail: "The design report maps the data and workflows for donor registration, stock visibility and request coordination.",
    stack: ["Systems analysis"], status: "Design report", links: [repo("Aditto021/Smart-Blood-Bank-Management-System-for-Bangladesh")],
  },
  {
    slug: "wedding-reception", name: "Wedding Reception Invitation", category: "Web",
    summary: "A mobile-first event microsite pairing animated invitation artwork with a countdown, calendar export and serverless RSVP.",
    detail: "GSAP sequences the entrance and card animation. A Vercel function receives RSVP submissions, and guests can add the reception to their own calendar.",
    role: "Designed and implemented the site.", stack: ["HTML", "GSAP", "Vercel"], status: "Private source",
    links: [site("https://adittoandkashfihareception.vercel.app/", "Invitation website")],
  },
  {
    slug: "roboparts", name: "RoboParts", category: "Commerce",
    summary: "A commerce architecture plan for robotics hardware, from catalog and cart to inventory, orders and staff operations.",
    detail: "The specification proposes Next.js for the storefront, Firebase for application services and PostgreSQL for product and order data.",
    role: "Co-authored the architecture and build plan.", stack: ["Next.js", "Firebase", "PostgreSQL"], status: "Planning documentation",
  },
  {
    slug: "eldercam-motion", name: "ElderCam Motion Demo", category: "AI & Accessibility",
    summary: "An OpenCV video analyzer that converts frame-to-frame changes into timestamped motion intervals.",
    detail: "The browser demo aligns detected intervals with the sample video timeline, so viewers can jump to the first movement and review it in context.",
    stack: ["Python", "OpenCV"], links: [site("https://elder-cam.vercel.app/", "Motion demo")],
  },
  {
    slug: "dart-course", name: "Assignment One · Dart Starter", category: "Coursework",
    summary: "A five-exercise Dart starter with automated tests and autograding scaffolding.",
    role: "Maintained the course fork.", stack: ["Dart"], links: [repo("Aditto021/Assignment-One-Dart")],
  },
  {
    slug: "dart-submission", name: "Dart Programming & Flutter Forms", category: "Coursework",
    summary: "Five tested Dart exercises alongside Flutter registration and multi-step forms with input validation.",
    role: "Wrote the Dart exercises and contributed to the form application.", stack: ["Dart", "Flutter"], links: [repo("Aditto021/Mobile_App_Tanvir_Ahmed_Aditto-2110457")],
  },
  {
    slug: "linux", name: "Operating Systems · Linux", category: "Coursework",
    summary: "An Ubuntu-focused coursework entry that identifies the Linux environment used for the operating systems material.",
    stack: ["Linux", "Ubuntu"], status: "README only", links: [repo("Aditto021/Operating-System---LINUX")],
  },
  {
    slug: "smart-hms", name: "Smart HMS", category: "Coursework",
    summary: "An archived healthcare management project entry.",
    stack: [], status: "Repository placeholder", links: [repo("Aditto021/smart_hms")],
  },
  {
    slug: "smart-healthcare", name: "Smart Healthcare Management System", category: "Coursework",
    summary: "A repository outline for a web-based healthcare management application.",
    stack: [], status: "README only", links: [repo("SamiAhmed1999/Smart-Healthcare-Management-System---WebApplication")],
  },
  {
    slug: "book-to-blockbuster", name: "Book to Blockbuster", category: "Coursework",
    summary: "An archived project entry with a link to the original repository.",
    stack: [], status: "Repository placeholder", links: [repo("Sanjidajannat2025/Book-to-Blockbuster")],
  },
  {
    slug: "bounty-crash", name: "bounty-crash", category: "Coursework",
    summary: "A project repository retained in the portfolio archive.",
    stack: [], status: "Repository placeholder", links: [repo("killiandictator-ops/bounty-crash")],
  },
  {
    slug: "forms-validation", name: "Forms with Validation", category: "Coursework",
    summary: "A Flutter registration flow and four-step data-entry wizard with custom validation and saved drafts.",
    detail: "The wizard preserves in-progress entries and validates inputs at the appropriate step before submission.",
    stack: ["Flutter", "Dart"], status: "Local coursework",
  },
  {
    slug: "g10-questions", name: "Flutter State & Layout Demo", category: "Coursework",
    summary: "A Flutter interaction lab showing how stateful controls and flexible layouts behave at runtime.",
    detail: "One demo updates a Like control through local widget state. Another uses Expanded and Flexible to resolve overflow in a Row.",
    stack: ["Flutter", "Dart"], status: "Local coursework",
  },
  {
    slug: "flutter-group-questions", name: "Flutter & Dart Practice Suite", category: "Coursework",
    summary: "A menu-driven suite of Flutter interfaces and Dart console programs with supporting tests.",
    detail: "The menu launches individual exercises, letting visitors compare widget behavior and programming solutions in one workspace.",
    stack: ["Flutter", "Dart"], status: "Local coursework",
  },
  {
    slug: "flutter-basics", name: "Flutter Basics", category: "Coursework",
    summary: "Two compact Flutter interfaces exploring text styling, widget composition and profile-card layout.",
    stack: ["Flutter"], status: "Local coursework",
  },
  {
    slug: "esp32-camera-webserver", name: "ESP32-CAM Web Server", category: "Robotics",
    summary: "Embedded C++ firmware that serves a live ESP32-CAM video stream and camera controls directly to a browser.",
    detail: "The Arduino sketch configures the camera board and exposes an HTTP interface for live viewing and device settings.",
    stack: ["C++", "Arduino", "ESP32-CAM"], status: "Local firmware",
  },
  {
    slug: "aeroguard-animation", name: "AeroGuard Animation", category: "Web",
    summary: "A Blender visualization package that presents the AeroGuard charging station through a modeled scene and product renders.",
    stack: ["Blender"], cover: art("aeroguard-render", "AeroGuard 3D render of the charging station", "AeroGuard Blender render."),
  },
  {
    slug: "tta-ai", name: "TTA AI", category: "AI & Accessibility",
    summary: "Two archived, versioned Windows builds of the TTA AI application.",
    stack: [], status: "Installers only",
  },
];

export const projects = [...featured, ...archive];

export const services = [
  { name: "Full-stack web development", detail: "Storefronts, dashboards and web apps with the APIs, databases and staff workflows behind them.", tools: "React · TypeScript · Node.js · PostgreSQL" },
  { name: "Mobile app development", detail: "Flutter experiences for shopping, onboarding and task-focused work on phones and the web.", tools: "Flutter · Dart · Firebase" },
  { name: "Interactive web & 3D", detail: "Product showcases, real-time visualizations and animated interfaces with a focus on the interaction that helps people understand the product.", tools: "Three.js · WebGL · Blender" },
  { name: "AI & embedded prototypes", detail: "Practical prototypes connecting sensors, cameras or voice interfaces to software people can run and test.", tools: "Python · OpenCV · ESP32 · Gemini" },
];

export const skills = [
  { name: "Interfaces", groups: ["React", "TypeScript", "Flutter", "Dart", "Figma"], evidence: "TTA Shop, FeriWala and Ajker Patshala" },
  { name: "Systems", groups: ["Node.js", "Express", "PostgreSQL", "Firebase", "MySQL"], evidence: "TTA Shop and FinWell" },
  { name: "Graphics", groups: ["Three.js", "WebGL", "GLSL", "Blender"], evidence: "MYOKOTHA, FeriWala and this portfolio" },
  { name: "Applied AI", groups: ["Python", "OpenCV", "YOLO", "ESP32", "Gemini"], evidence: "ResQBot, Jele Barta and ElderCam" },
  { name: "Delivery", groups: ["GitHub Actions", "Vitest", "Postman", "Vercel", "Netlify"], evidence: "TTA Shop, FeriWala and OpenLearn World" },
];

export const process = [
  ["Discover", "Identify the audience, their tasks and the constraints on the project."],
  ["Strategize", "Choose the product priorities and define what a successful release can prove."],
  ["Conceptualize", "Test the core interaction with a small, focused prototype."],
  ["Design", "Set the visual system and work through the experience across screen sizes."],
  ["Develop", "Build the interface and the systems that keep it reliable."],
  ["Refine", "Test real workflows, performance, keyboard use and edge cases."],
  ["Deliver", "Ship the release, document the decisions and make the next update easy."],
];
