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
  role: string;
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
    summary: "The Tech Academy’s full-stack store for robotics parts and kits.",
    role: "Led design, development, testing and deployment during my internship at The Tech Academy.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Firebase Auth", "Vercel"],
    links: [site("https://shop-thetechacademy.vercel.app/")],
    cover: art("tta-studio", "TTA Shop storefront and robotics product imagery", "The live Tech Academy storefront."),
    gallery: [art("tta-detail", "Robotics components in the public TTA Shop catalog", "Live catalog and storefront navigation.")],
    story: {
      challenge: "The academy needed one place for students and parents to find parts and kits, and a way for staff to manage products, stock and orders.",
      evidence: "The internship handover maps the product catalog, cart, order lifecycle and staff screens. It includes the storefront and catalog views shown here.",
      direction: "I organized the customer experience around finding the right part quickly. The storefront and admin panel share product data, while their interfaces are tailored to shopping and fulfilment.",
      implementation: "I built the React storefront and staff tools alongside an Express API with PostgreSQL, Drizzle and Firebase Authentication. The server verifies pricing and inventory during checkout. The order flow supports bKash and cash on delivery.",
      outcome: "The store went live during my internship. The documented handover covers an 18-page storefront, a 14-screen staff interface and automated API tests.",
    },
  },
  {
    slug: "feriwala", name: "FeriWala", category: "Commerce", featured: true, color: "#a78bfa",
    summary: "A Flutter shopping app with a Bangladeshi cycle-vendor identity.",
    role: "Built the shopping experience with CSE 464 Group G-10 and designed animated interfaces and a custom GPU shader.",
    stack: ["Flutter", "Dart", "GLSL", "Firebase", "GitHub Actions"],
    links: [site("https://feriwala.web.app/", "Web shop"), site("https://feriwala.web.app/get", "Android app"), site("https://feriwala-admin.web.app/", "Admin sign-in"), repo("Aditto021/Mobile-App-and-Dev")],
    cover: art("feriwala", "Three FeriWala mobile screens showing the catalog, a product and the cart", "Screens from the CSE 464 group submission."),
    gallery: [art("feriwala-detail", "FeriWala web storefront from the group project report", "The desktop version of the Flutter storefront.")],
    story: {
      challenge: "Our team wanted to build a coherent shopping journey from browsing through checkout, with a distinct identity and layouts that worked on phones and the web.",
      evidence: "Our group report includes mobile, web and staff screens and a walkthrough from a guest checkout through staff confirmation.",
      direction: "We used a familiar e-commerce structure, a violet visual system, motion cues and a cycle-vendor character. I worked on visual polish, shader effects and the shopping interface.",
      implementation: "Flutter and Dart power the UI. The final submission documents Firebase-backed accounts, carts, wishlists and orders, a staff dashboard and automated app builds. Payment flows are demonstrations.",
      outcome: "Our three-person team delivered the Android and web experience, a live storefront and a final report for the university course.",
    },
  },
  {
    slug: "resqbot", name: "ResQBot", category: "Robotics", featured: true, color: "#fb9959",
    summary: "A teleoperated rover prototype for exploring remote emergency response.",
    role: "Co-developed the rover and AI dashboard with a five-person CSE 426 team and co-authored the project’s research manuscript.",
    stack: ["ESP32", "Python", "YOLO", "React", "Three.js"],
    links: [site("https://resqbot-phi.vercel.app/"), repo("Aditto021/ROBOTICS")],
    cover: art("resqbot-detail", "The public ResQBot project website", "The team’s web presentation of the rover and research."),
    gallery: [art("resqbot", "The ResQBot hardware prototype on a test bench", "Original prototype photography from the robotics project.")],
    story: {
      challenge: "Our research project explored how an operator could view a remote scene and interpret sensor readings from a small, connected rover.",
      evidence: "The team report records the prototype architecture, the operator interface and controlled evaluation. The public project site shows the physical build.",
      direction: "We separated the operator dashboard, embedded control and project presentation so each could be iterated independently. The public site walks visitors through what we built and how we evaluated it.",
      implementation: "The Arduino and ESP32-CAM prototype streams observations to a Python dashboard, with computer vision and a browser interface. The project site uses React and TypeScript.",
      outcome: "Our team demonstrated the hardware, driver interface and AI dashboard in a course setting and prepared a research manuscript. The system is an academic prototype.",
    },
  },
  {
    slug: "jump-and-play", name: "Jump & Play", category: "Web", featured: true, color: "#66e9cf",
    summary: "A product website for a movement-driven gaming platform.",
    role: "Repository collaborator on the product website. The platform and its original hardware belong to the project team.",
    stack: ["JavaScript", "Node.js", "PostgreSQL", "Vercel"],
    links: [site("https://jump-and-play-bd.vercel.app/"), repo("Cyber-Stream/Jump-and-Play")],
    cover: art("jump-studio", "Jump & Play website showing the movement-driven gaming platform", "The live Jump & Play website."),
    gallery: [art("jump-detail", "Jump & Play movement platform product image", "The platform shown in the team's product media.")],
    story: {
      challenge: "Visitors need to see the physical platform in use before the idea of combining exercise and play makes sense.",
      evidence: "The project footage, hardware photography and venue section provide the product evidence supporting the website story.",
      direction: "The site leads with product footage, explains how play works and gives venues a clear inquiry path.",
      implementation: "The site combines browser-native media, JavaScript interactions, a WhatsApp contact handoff and an optional Node.js and PostgreSQL inquiry API.",
      outcome: "The published experience shows the platform, available games and applications for venues.",
    },
  },
  {
    slug: "myokotha", name: "MYOKOTHA", category: "Web", featured: true, color: "#84dfcd",
    summary: "An interactive launch site for a wearable muscle-signal concept.",
    role: "Built the website and shipped the browser-based product visualization in my project repository.",
    stack: ["Three.js", "JavaScript", "WebGL", "Vercel"],
    links: [site("https://www.myokotha.com/"), repo("Aditto021/Muscle-Based-Communication")],
    cover: art("myokotha", "MYOKOTHA wearable sensor and its white charging cradle", "Product cutouts from the MYOKOTHA web project."),
    gallery: [art("myokotha-detail", "MYOKOTHA website with wearable product and introduction", "The live product presentation.")],
    story: {
      challenge: "A muscle-activated communication device is abstract until the visitor can see the wearable and understand the signal it tracks.",
      evidence: "The repository includes the product-photo assets, 3D visualization and notes explaining how the site presents the sensor and cradle.",
      direction: "I focused the experience on a clear product presentation, an interactive model, and a simulated signal that makes the concept easier to understand.",
      implementation: "The static site pairs Three.js product viewing with responsive image fallbacks, scene controls and a browser-based suitability check.",
      outcome: "The launch site and interactive visualization are public. Signal behavior is presented as a demonstration.",
    },
  },
  {
    slug: "ajker-patshala", name: "Ajker Patshala", category: "AI & Accessibility", featured: true, color: "#efbd72",
    summary: "Picture-led learning and a conversational Bangla tutor.",
    role: "Contributed the Alo voice teacher, illustrated lessons and regional-language support through the project’s GitHub pull request.",
    stack: ["JavaScript", "Node.js", "Gemini Live", "Speech UI"],
    links: [site("https://ajkerpatshala.vercel.app/")],
    cover: art("patshala-live", "Illustrated Bengali Ajker Patshala homepage and lesson controls", "The live Ajker Patshala homepage."),
    gallery: [art("patshala-detail", "Ajker Patshala illustrated lesson topics", "Picture-led lesson navigation in the local frontend.")],
    story: {
      challenge: "Text-heavy e-learning can exclude people who are learning to read or who are more comfortable speaking Bangla.",
      evidence: "The lesson catalog pairs story subjects with images and Bangla audio. The project README describes the voice controls and built-in fallback teacher.",
      direction: "The experience uses pictures, stories and voice as primary controls. Each voice step has a visible interface so learners can choose how to interact.",
      implementation: "I contributed the Alo tutor with Gemini Live, dialect support, visual stories and quizzes. The local teacher path allows people to explore the site without a configured live voice service.",
      outcome: "The live site lets visitors explore the learning interface. The private team repository documents the contribution.",
    },
  },
  {
    slug: "jele-barta", name: "Jele Barta", category: "AI & Accessibility", featured: true, color: "#64c9f3",
    summary: "A Bangla-first weather and wave prototype for coastal fishers.",
    role: "Authored the picture-first interface and live weather, voice-assistant and siren feature proposal.",
    stack: ["JavaScript", "Node.js", "Firebase", "Gemini", "Android"],
    links: [site("https://jelebarta.vercel.app/", "Project website"), repo("Sharleez-15/Fisher_Safety/pull/2", "My pull request")],
    cover: art("jele", "Jele Barta Bangla project promotion and coastal weather visual", "The public Jele Barta project page."),
    gallery: [art("jele-detail", "Jele Barta project feature section in Bangla", "The promotional site explains the app’s weather and communication features.")],
    story: {
      challenge: "A weather interface intended for waterside use needs to communicate changing conditions at a glance, in familiar language.",
      evidence: "The feature branch documents the weather feeds, Bangla voice interaction and tests for service responses. The linked pull request shows the proposed changes.",
      direction: "I organized the prototype around pictures, short Bangla labels, weather and wave information, with a clear path to voice assistance.",
      implementation: "The local feature branch uses a Node.js service, weather and marine feeds, an Android wrapper and optional Gemini voice support. The public project site explains the experience.",
      outcome: "My contribution is documented in an open pull request. The project is a prototype for visualizing weather and safety information.",
    },
  },
  {
    slug: "eldercam", name: "ElderCam", category: "AI & Accessibility", featured: true, color: "#a2e5fc",
    summary: "Local camera-based activity monitoring with a carer dashboard and app.",
    role: "Developed the public monitoring project in my repository, including the local vision application and carer interface.",
    stack: ["Python", "OpenCV", "YOLO Pose", "OpenVINO", "Flutter"],
    links: [site("https://eldercam.live/"), repo("Aditto021/ElderCam"), site("https://elder-cam.vercel.app/", "Early motion demo")],
    cover: art("eldercam-home", "ElderCam homepage showing the Peace of mind, closer to home headline and an indoor camera", "The current ElderCam website cover, supplied by Aditto."),
    gallery: [art("eldercam-detail", "ElderCam motion detector demo timeline", "Sample motion events from the early public demo.")],
    story: {
      challenge: "Family carers need a way to review potential activity changes without sending household video to an external service for analysis.",
      evidence: "The current README documents example falls and everyday activity in a small public test dataset, with setup and evaluation limits.",
      direction: "I designed the workflow around local processing, configurable zones and short event records, with approved access for carers.",
      implementation: "Python, YOLO pose estimation and OpenVINO process the camera stream. The project includes a web dashboard, notifications and a Flutter companion for approved carers.",
      outcome: "The current website demonstrates the home-care experience. The public repository documents the prototype, setup and sample-based evaluation. The early motion demo is also available.",
    },
  },
];

export const archive: Project[] = [
  { slug: "finwell", name: "FinWell", category: "Commerce", summary: "Student budgets, expenses, savings and rule-based recommendations.", role: "Built the full-stack software engineering project.", stack: ["Express", "MySQL", "EJS"], links: [repo("Aditto021/student-financial-wellness")] },
  { slug: "aeroguard", name: "AeroGuard AI", category: "Web", summary: "A property monitoring and home-safety dashboard prototype.", role: "Team repository collaborator.", stack: ["React", "TypeScript", "Firebase"], links: [site("https://aero-guard-bd.vercel.app/")], cover: art("aeroguard", "Home monitoring hardware in a garden", "Original AeroGuard visual.") },
  { slug: "openlearn-world", name: "OpenLearn World", category: "Web", summary: "Offline-aware lessons, quizzes and learning progress.", role: "Built and maintained the prototype in my repository.", stack: ["React", "Vite", "MongoDB"], links: [repo("Aditto021/openlearn-world")] },
  { slug: "openlearn-lab", name: "OpenLearn Lab", category: "Web", summary: "A learning hub for lessons, videos, books, chess and projects.", role: "Repository collaborator.", stack: ["JavaScript", "Node.js"], links: [repo("mrtechacademy/OPENLEARN-LAB")] },
  { slug: "gameforge", name: "Gameforge", category: "Web", summary: "A curated hub and player for browser games.", role: "Repository collaborator.", stack: ["JavaScript", "HTML", "Three.js"], links: [repo("fazatifrahman-boop/game-forge")] },
  { slug: "dessert-classification", name: "Bangladeshi Dessert Classification", category: "AI & Accessibility", summary: "Image classification with PyTorch, LIME and Grad-CAM.", role: "Repository collaborator.", stack: ["Python", "PyTorch", "CNNs"], links: [repo("KhanSamiulArefin/Bangladeshi_Dessert_Classification_with_Deep_Learning")] },
  { slug: "hamdard", name: "Hamdard Laboratories Simulation", category: "Coursework", summary: "JavaFX desktop simulations for customer and distributor workflows.", role: "Built customer and distributor modules in a team project.", stack: ["Java", "JavaFX", "Maven"] },
  { slug: "smart-blood-bank", name: "Smart Blood Bank Management", category: "Coursework", summary: "A system design for coordinating donors, inventory and requests in Bangladesh.", role: "Group 11 coursework.", stack: ["Systems analysis"], status: "Design report", links: [repo("Aditto021/Smart-Blood-Bank-Management-System-for-Bangladesh")] },
  { slug: "wedding-reception", name: "Wedding Reception Invitation", category: "Web", summary: "A mobile-first digital invitation with motion, RSVP and calendar export.", role: "Designed and implemented the site.", stack: ["HTML", "GSAP", "Vercel"], status: "Private source", links: [site("https://adittoandkashfihareception.vercel.app/", "Invitation website")] },
  { slug: "roboparts", name: "RoboParts", category: "Commerce", summary: "A robotics-parts store plan with catalog, inventory and order flows.", role: "Co-authored the build plan.", stack: ["Next.js", "Firebase", "PostgreSQL"], status: "Planning documentation" },
  { slug: "eldercam-motion", name: "ElderCam Motion Demo", category: "AI & Accessibility", summary: "A small OpenCV prototype that finds movement intervals in video.", role: "Collaborator on the early prototype repository.", stack: ["Python", "OpenCV"], links: [site("https://elder-cam.vercel.app/", "Motion demo")] },
  { slug: "dart-course", name: "Assignment One · Dart Starter", category: "Coursework", summary: "Course fork with five Dart exercises and a test scaffold.", role: "Maintained a course fork.", stack: ["Dart"], links: [repo("Aditto021/Assignment-One-Dart")] },
  { slug: "dart-submission", name: "Dart Programming & Flutter Forms", category: "Coursework", summary: "Five programming exercises and a group forms app with validation.", role: "Wrote the individual exercises and contributed to the group assignment.", stack: ["Dart", "Flutter"], links: [repo("Aditto021/Mobile_App_Tanvir_Ahmed_Aditto-2110457")] },
  { slug: "linux", name: "Operating Systems · Linux", category: "Coursework", summary: "An Ubuntu coursework repository with introductory documentation.", role: "Repository owner.", stack: ["Linux", "Ubuntu"], status: "README only", links: [repo("Aditto021/Operating-System---LINUX")] },
  { slug: "smart-hms", name: "Smart HMS", category: "Coursework", summary: "A healthcare management repository entry.", role: "Repository owner.", stack: [], status: "Repository placeholder", links: [repo("Aditto021/smart_hms")] },
  { slug: "smart-healthcare", name: "Smart Healthcare Management System", category: "Coursework", summary: "A team repository for a healthcare management web application.", role: "Repository collaborator.", stack: [], status: "README only", links: [repo("SamiAhmed1999/Smart-Healthcare-Management-System---WebApplication")] },
  { slug: "book-to-blockbuster", name: "Book to Blockbuster", category: "Coursework", summary: "A team repository entry for Book to Blockbuster.", role: "Repository collaborator.", stack: [], status: "Repository placeholder", links: [repo("Sanjidajannat2025/Book-to-Blockbuster")] },
  { slug: "bounty-crash", name: "bounty-crash", category: "Coursework", summary: "A team repository entry. Its project purpose is undocumented.", role: "Repository collaborator.", stack: [], status: "Repository placeholder", links: [repo("killiandictator-ops/bounty-crash")] },
  { slug: "forms-validation", name: "Forms with Validation", category: "Coursework", summary: "Flutter registration form and a multi-step wizard with draft saving.", role: "CSE 464 project work.", stack: ["Flutter", "Dart"], status: "Local coursework" },
  { slug: "g10-questions", name: "G-10 Flutter Questions Demo", category: "Coursework", summary: "A runnable demo of Flutter state and layout behavior.", role: "Group G-10 coursework.", stack: ["Flutter", "Dart"], status: "Local coursework" },
  { slug: "flutter-group-questions", name: "Flutter Group Questions", category: "Coursework", summary: "Flutter and Dart solutions for 13 groups, with demos and tests.", role: "CSE 464 assignment work.", stack: ["Flutter", "Dart"], status: "Local coursework" },
  { slug: "flutter-basics", name: "Flutter Basics", category: "Coursework", summary: "Two Flutter exercises covering text, layout and profile cards.", role: "CSE 464 coursework.", stack: ["Flutter"], status: "Local coursework" },
  { slug: "esp32-camera-webserver", name: "ESP32-CAM Web Server", category: "Robotics", summary: "A local Arduino camera streaming and browser-interface example.", role: "Local firmware exercise.", stack: ["C++", "Arduino", "ESP32-CAM"], status: "Local firmware" },
  { slug: "aeroguard-animation", name: "AeroGuard Animation", category: "Web", summary: "A Blender scene and still render package for the AeroGuard project.", role: "Associated AeroGuard project material.", stack: ["Blender"], cover: art("aeroguard-render", "AeroGuard 3D render of the charging station", "AeroGuard Blender render.") },
  { slug: "tta-ai", name: "TTA AI", category: "AI & Accessibility", summary: "Two Windows application builds found in the project archive.", role: "Project archive entry.", stack: [], status: "Installers only" },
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
