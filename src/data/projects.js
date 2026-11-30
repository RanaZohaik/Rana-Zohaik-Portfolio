// Every project shown in the portfolio. Add a project here and it appears in the
// grid, the filter chips and the detail modal automatically.
//
// Images live in src/assets. `img()` resolves a path relative to src/assets.

const files = {
  ...import.meta.glob("../assets/showcase/**/*.{jpg,png}", { eager: true, import: "default" }),
  ...import.meta.glob("../assets/projects/*.png", { eager: true, import: "default" }),
};

export const img = (path) => {
  const url = files[`../assets/${path}`];
  if (!url) console.warn(`[projects] missing image: ${path}`);
  return url;
};

// Paste the real Waykin App Store link here (https://apps.apple.com/app/waykin/idXXXXXXXXXX).
// Until then the button opens an App Store search for "Waykin".
export const WAYKIN_APP_STORE_URL = "";

export const CATEGORIES = ["All", "Mobile", "POS & Desktop", "AI", "Web & Systems"];

export const projects = [
  {
    id: "waykin",
    featured: true,
    category: "Mobile",
    title: "Waykin",
    tagline: "The alarm clock that makes sure you actually get up.",
    year: "2026",
    role: "Mobile developer",
    status: "iOS app",
    device: "phone", // phone screenshots are portrait
    accent: "#ff5f6d",
    cover: img("showcase/waykin/01-wake-up-for-real.jpg"),
    fan: [
      img("showcase/waykin/02-missions.jpg"),
      img("showcase/waykin/01-wake-up-for-real.jpg"),
      img("showcase/waykin/04-alarms.jpg"),
    ],
    icon: img("showcase/waykin/icon.png"),
    desc:
      "Waykin is an iOS alarm app with wake-up missions. The alarm keeps ringing until you finish a short task such as solving math, finding and photographing an object, shaking the phone, or doing push-ups in front of the camera. Alarms are scheduled on the device, so they ring on time even with no network and with the app closed.",
    highlights: [
      "15 wake-up missions, stackable up to 3 per alarm, with adjustable difficulty",
      "Reliable alarms built on a custom native module (AlarmKit on iOS 26+, notification chain on older iOS)",
      "Camera missions are checked on the phone: photos, video and voice are never uploaded",
      "Night mode with sleep sounds, streaks, wake-up charts and a replayable weekly report",
      "Free tier plus Waykin Pro subscription handled with RevenueCat",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Swift", "AlarmKit", "Firebase", "RevenueCat", "Zustand"],
    gallery: [
      { src: img("showcase/waykin/01-wake-up-for-real.jpg"), caption: "Wake up for real" },
      { src: img("showcase/waykin/02-missions.jpg"), caption: "15 wake-up missions" },
      { src: img("showcase/waykin/03-solve-to-stop.jpg"), caption: "Solve it to stop it" },
      { src: img("showcase/waykin/04-alarms.jpg"), caption: "Alarms you can count on" },
      { src: img("showcase/waykin/05-stack-missions.jpg"), caption: "Stack up to 3 missions" },
      { src: img("showcase/waykin/06-insights.jpg"), caption: "Watch your mornings improve" },
      { src: img("showcase/waykin/07-night-mode.jpg"), caption: "Night mode" },
    ],
    links: [{ kind: "appstore", label: "Download on the App Store" }],
  },
  {
    id: "astafood",
    category: "POS & Desktop",
    title: "AstaFood POS",
    tagline: "A restaurant system: manager dashboard, tablet ordering and kitchen printing.",
    year: "2026",
    role: "Full-stack developer",
    device: "desktop",
    accent: "#ff6b35",
    cover: img("showcase/astafood/dashboard.jpg"),
    desc:
      "AstaFood is a complete restaurant platform. Owners and managers run the business from a web admin panel, while cashiers and waiters take orders on a tablet that prints tickets straight to thermal printers. Both sides share one Laravel backend and one database, and a desktop installer lets a restaurant run it on a single machine.",
    highlights: [
      "Live dashboard: revenue, open checks, top sellers and floor status at a glance",
      "Menu, deals and recipes, with stock deducted automatically as items are sold",
      "Drag-and-drop floor plan with free, occupied and reserved tables across floors",
      "Inventory with par levels, restock, stock history and low-stock alerts",
      "Reports by hour, order type, category and staff, with CSV export and day close",
      "Tablet app prints kitchen and customer receipts over ESC/POS",
    ],
    stack: ["Laravel 12", "PHP", "MySQL", "Sanctum", "Tailwind", "Alpine.js", "Chart.js", "React Native", "ESC/POS"],
    gallery: [
      { src: img("showcase/astafood/dashboard.jpg"), caption: "Today's overview" },
      { src: img("showcase/astafood/menu.jpg"), caption: "Menu management" },
      { src: img("showcase/astafood/floor.jpg"), caption: "Floor plan editor" },
      { src: img("showcase/astafood/inventory.jpg"), caption: "Inventory" },
      { src: img("showcase/astafood/reports.jpg"), caption: "Reports" },
      { src: img("showcase/astafood/receipt.jpg"), caption: "Customer receipt" },
    ],
    links: [],
  },
  {
    id: "virtual-person",
    category: "AI",
    title: "Virtual Person",
    tagline: "A talking, listening avatar built from a real person's photos, video and voice.",
    year: "2026",
    role: "AI / backend developer",
    status: "Research prototype",
    device: "desktop",
    accent: "#8c6bff",
    cover: img("showcase/avatar/avatar1.jpg"),
    desc:
      "A research prototype you talk to like a video call. It looks like the person, makes their expressions, and replies in their cloned voice in Urdu, English or the mix of both. It listens continuously and can be interrupted mid-sentence. Everything runs locally on two Macs with no cloud AI, and the phone browser is the only client. Voice cloning requires the person's consent.",
    highlights: [
      "Cloned voice for every sentence, in Urdu, English and mixed speech",
      "Replies stream sentence by sentence so the voice starts speaking sooner",
      "Each reply carries a feeling tag that drives facial expression and voice energy",
      "Lip-sync and expressions rendered for a phone browser client",
      "Runs fully local, with a memory guard so the model server never runs out of RAM",
    ],
    stack: ["Python", "Whisper", "Chatterbox TTS", "LivePortrait", "Local LLM", "WebSockets", "Apple Silicon"],
    gallery: [
      { src: img("showcase/avatar/avatar1.jpg"), caption: "What the avatar does (illustration)" },
      { src: img("showcase/avatar/avatar2.jpg"), caption: "How it works (illustration)" },
    ],
    note: "Illustrations are shown instead of screenshots to protect the privacy of the people the avatars are built from.",
    links: [],
  },
  {
    id: "fixio",
    category: "Mobile",
    title: "Fixio — Rental & Marketplace",
    tagline: "Rent heavy tools and equipment from people nearby.",
    device: "desktop",
    accent: "#4aa8ff",
    cover: img("projects/project-1.png"),
    desc:
      "A mobile rental and commerce marketplace where users browse, list and rent tools and consumer equipment, with real-time Firestore sync and location-based discovery.",
    highlights: [
      "Real-time rental catalog and availability",
      "In-app messaging and alerts between renters and owners",
      "Firebase authentication and image storage",
      "Geolocation search with distance filters",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Riverpod", "Google Maps"],
    gallery: [{ src: img("projects/project-1.png"), caption: "Fixio" }],
    links: [{ kind: "github", label: "View on GitHub", href: "https://github.com/RanaZohaik" }],
  },
  {
    id: "ar-shanwari",
    category: "POS & Desktop",
    title: "AR Shanwari Restaurant POS",
    tagline: "Offline-first point of sale for a busy restaurant.",
    device: "desktop",
    accent: "#e2a24a",
    cover: img("projects/project-2.png"),
    desc:
      "A desktop point-of-sale and kitchen order system for high-volume restaurant service, built around local offline transactions and multi-printer dispatch.",
    highlights: [
      "Keeps working without internet using embedded SQLite",
      "Kitchen tickets routed to the right printer by prep station",
      "Daily cashier shift summaries and revenue ledgers",
      "Order processing time cut by over 40%",
    ],
    stack: ["React", "Electron", "Express", "SQLite", "Thermal printing", "Tailwind"],
    gallery: [{ src: img("projects/project-2.png"), caption: "AR Shanwari POS" }],
    links: [{ kind: "github", label: "View on GitHub", href: "https://github.com/RanaZohaik" }],
  },
  {
    id: "stb",
    category: "Mobile",
    title: "STB Courier & Driver Dispatch",
    tagline: "Live driver tracking and job dispatch.",
    device: "desktop",
    accent: "#3ddc97",
    cover: img("projects/project-4.png"),
    desc:
      "An on-demand logistics app with live GPS driver telemetry, job queues, order state sync and push alerts, backed by a Laravel API.",
    highlights: [
      "Background GPS beacon with bearing rotation",
      "Real-time socket job broadcast and driver acceptance",
      "Automatic fare calculation and multi-stop routes",
      "Sub-second order state sync over WebSockets",
    ],
    stack: ["Flutter", "Dart", "Laravel", "Google Maps API", "WebSockets"],
    gallery: [{ src: img("projects/project-4.png"), caption: "STB Courier" }],
    links: [{ kind: "github", label: "View on GitHub", href: "https://github.com/RanaZohaik" }],
  },
  {
    id: "lms",
    category: "Web & Systems",
    title: "Learning Management System",
    tagline: "Academic records, enrollment and grading for a university.",
    device: "desktop",
    accent: "#a78bfa",
    cover: img("projects/project-3.png"),
    desc:
      "A web-based university management system for academic records, student enrollment, course rosters, instructor evaluations and institutional metrics.",
    highlights: [
      "Role-based access for admins, instructors and students",
      "Normalized relational schema on SQL Server",
      "Grading ledgers, assignment uploads and reports",
      "Curriculum scheduling with audit trails",
    ],
    stack: ["ASP.NET Core MVC", "C#", "SQL Server", "Entity Framework Core", "Bootstrap"],
    gallery: [{ src: img("projects/project-3.png"), caption: "Learning Management System" }],
    links: [{ kind: "github", label: "View on GitHub", href: "https://github.com/RanaZohaik" }],
  },
  {
    id: "inventory",
    category: "POS & Desktop",
    title: "Retail Inventory Management",
    tagline: "Stock control and supplier ledger for retail shops.",
    device: "desktop",
    accent: "#38bdf8",
    cover: img("projects/project-5.png"),
    desc:
      "Desktop inventory software that tracks stock levels, sales, supplier restock thresholds and automated ledger reports.",
    highlights: [
      "Barcode and SKU entry with automatic restock alerts",
      "SQL Server stored procedures for fast lookups",
      "Sales archives and daily profitability analysis",
      "Multi-warehouse tracking and vendor invoices",
    ],
    stack: ["C#", "WinForms", "SQL Server", "Stored procedures"],
    gallery: [{ src: img("projects/project-5.png"), caption: "Retail Inventory" }],
    links: [{ kind: "github", label: "View on GitHub", href: "https://github.com/RanaZohaik" }],
  },
  {
    id: "admission",
    category: "Web & Systems",
    title: "Admission Workflow Optimization",
    tagline: "A paper-based admission process redesigned with BPMN.",
    device: "desktop",
    accent: "#f472b6",
    cover: img("projects/project-6.png"),
    desc:
      "Modeled and re-engineered a university admission workflow with BPMN, removing paper bottlenecks and reaching a documented 70% efficiency gain.",
    highlights: [
      "End-to-end process map from application to matriculation",
      "Delays identified and replaced with automated stages",
      "Documented 70% improvement in turnaround time",
      "Operating guidelines standardized for faculty",
    ],
    stack: ["BPMN 2.0", "Process analysis", "Systems modeling"],
    gallery: [{ src: img("projects/project-6.png"), caption: "Admission workflow" }],
    links: [{ kind: "github", label: "View on GitHub", href: "https://github.com/RanaZohaik" }],
  },
];
