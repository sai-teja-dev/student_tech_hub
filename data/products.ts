export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: "technology" | "stationery" | "productivity";
  subcategory: string;
  features: string[];
  pros: string[];
  cons: string[];
  priceRange: string;
  affiliateUrl: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "lenovo-ideapad-slim-5",
    title: "Lenovo IdeaPad Slim 5",
    description:
      "A balanced everyday laptop with a comfortable keyboard, solid battery life, and enough performance for coursework, research, and light creative work.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
    imageAlt: "Silver laptop on a desk with notebook",
    category: "technology",
    subcategory: "Laptops",
    features: [
      "14-inch Full HD display",
      "16GB RAM for multitasking",
      "512GB SSD storage",
      "All-day battery for campus use",
    ],
    pros: [
      "Lightweight and easy to carry",
      "Good keyboard for long typing sessions",
      "Reliable for everyday student tasks",
    ],
    cons: [
      "Not ideal for heavy 3D rendering",
      "Display brightness is average outdoors",
    ],
    priceRange: "₹55,000 – ₹70,000",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
  {
    id: "2",
    slug: "keychron-k2-mechanical",
    title: "Keychron K2 Mechanical Keyboard",
    description:
      "A compact wireless mechanical keyboard that works well for dorm desks and shared study spaces without taking up too much room.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
    imageAlt: "Mechanical keyboard on a wooden desk",
    category: "technology",
    subcategory: "Keyboards",
    features: [
      "Compact 75% layout",
      "Bluetooth and wired connectivity",
      "Hot-swappable switches",
      "Mac and Windows compatible",
    ],
    pros: [
      "Comfortable for long writing sessions",
      "Customizable feel with switch options",
      "Clean, minimal design",
    ],
    cons: [
      "Mechanical switches can be noisy in shared rooms",
      "Higher price than basic membrane keyboards",
    ],
    priceRange: "₹6,000 – ₹9,000",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
  {
    id: "3",
    slug: "logitech-m650-signature",
    title: "Logitech M650 Signature Mouse",
    description:
      "A quiet, ergonomic wireless mouse designed for productivity, online classes, and long study sessions with minimal hand fatigue.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    imageAlt: "Wireless mouse on a clean desk setup",
    category: "technology",
    subcategory: "Mice",
    features: [
      "Silent click design",
      "Bluetooth and USB receiver",
      "Ergonomic contoured shape",
      "Long battery life",
    ],
    pros: [
      "Comfortable for daily use",
      "Quiet enough for libraries",
      "Reliable tracking on most surfaces",
    ],
    cons: [
      "Not designed for competitive gaming",
      "Limited customization compared to premium models",
    ],
    priceRange: "₹2,500 – ₹3,500",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
  {
    id: "4",
    slug: "sony-wh-ch520",
    title: "Sony WH-CH520 Headphones",
    description:
      "Affordable over-ear headphones with dependable wireless performance for lectures, study playlists, and video calls.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    imageAlt: "Over-ear headphones on a desk",
    category: "technology",
    subcategory: "Headphones",
    features: [
      "Up to 50 hours battery life",
      "Lightweight over-ear design",
      "Multipoint Bluetooth connection",
      "Built-in microphone for calls",
    ],
    pros: [
      "Comfortable for extended wear",
      "Strong battery life",
      "Good value for students",
    ],
    cons: [
      "Limited noise isolation",
      "Plastic build feels basic",
    ],
    priceRange: "₹4,000 – ₹6,000",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
  {
    id: "5",
    slug: "samsung-galaxy-tab-s9-fe",
    title: "Samsung Galaxy Tab S9 FE",
    description:
      "A practical tablet for digital note-taking, reading PDFs, and reviewing slides when you want something lighter than a laptop.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    imageAlt: "Tablet with stylus on a study desk",
    category: "technology",
    subcategory: "Tablets",
    features: [
      "Large readable display",
      "S Pen support for notes",
      "Long battery life",
      "Split-screen multitasking",
    ],
    pros: [
      "Excellent for handwritten notes",
      "Portable alternative to heavy textbooks",
      "Good display for reading",
    ],
    cons: [
      "Not a full laptop replacement for coding",
      "Accessories add to total cost",
    ],
    priceRange: "₹35,000 – ₹45,000",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
  {
    id: "6",
    slug: "dell-24-monitor",
    title: "Dell 24-inch Full HD Monitor",
    description:
      "An affordable secondary monitor that makes research, coding, and writing easier by giving you more screen space at your desk.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    imageAlt: "External monitor on a student desk",
    category: "technology",
    subcategory: "Monitors",
    features: [
      "24-inch Full HD panel",
      "Adjustable tilt stand",
      "Low blue light mode",
      "Multiple connectivity options",
    ],
    pros: [
      "Improves productivity with dual-screen setup",
      "Crisp text for reading and coding",
      "Easy to set up in dorm rooms",
    ],
    cons: [
      "Stand lacks height adjustment on base model",
      "Not ideal for color-critical design work",
    ],
    priceRange: "₹10,000 – ₹14,000",
    affiliateUrl: "https://example.com/product",
  },
  {
    id: "7",
    slug: "rhodia-dotpad-notebook",
    title: "Rhodia DotPad Notebook",
    description:
      "A premium notebook with smooth paper and a subtle dot grid, ideal for lecture notes, diagrams, and organized study planning.",
    image: "https://images.unsplash.com/photo-1531346877767-9e812c43a88a?w=800&q=80",
    imageAlt: "Open notebook with pen on a desk",
    category: "stationery",
    subcategory: "Notebooks",
    features: [
      "80gsm smooth paper",
      "Micro-perforated pages",
      "Dot grid for flexible layouts",
      "Rigid back cover for writing anywhere",
    ],
    pros: [
      "Ink-friendly paper with minimal bleed",
      "Portable A5 size",
      "Professional appearance",
    ],
    cons: [
      "More expensive than basic notebooks",
      "Limited page count compared to bulk packs",
    ],
    priceRange: "₹400 – ₹700",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
  {
    id: "8",
    slug: "pilot-g2-pen-set",
    title: "Pilot G2 Gel Pen Set",
    description:
      "Reliable gel pens with smooth ink flow, making them a dependable choice for exams, note-taking, and everyday writing.",
    image: "https://images.unsplash.com/photo-1583485083034-3132f4511f8f?w=800&q=80",
    imageAlt: "Gel pens arranged on a notebook",
    category: "stationery",
    subcategory: "Pens",
    features: [
      "Smooth gel ink",
      "Comfortable rubber grip",
      "Refillable design",
      "Multiple tip sizes available",
    ],
    pros: [
      "Consistent writing experience",
      "Widely available refills",
      "Affordable for daily use",
    ],
    cons: [
      "Ink can smudge on glossy paper",
      "Not ideal for very fast exam writing for everyone",
    ],
    priceRange: "₹150 – ₹400",
    affiliateUrl: "https://example.com/product",
  },
  {
    id: "9",
    slug: "moleskine-planner",
    title: "Moleskine 12-Month Planner",
    description:
      "A structured weekly planner that helps students track assignments, deadlines, and study blocks in one organized place.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    imageAlt: "Planner open on a desk with calendar",
    category: "stationery",
    subcategory: "Study planners",
    features: [
      "Weekly and monthly layouts",
      "Durable hard cover",
      "Ribbon bookmark",
      "Pocket for loose notes",
    ],
    pros: [
      "Encourages consistent planning habits",
      "Compact and portable",
      "Clean layout without clutter",
    ],
    cons: [
      "Fixed date format limits flexibility",
      "Premium pricing for a paper planner",
    ],
    priceRange: "₹1,200 – ₹1,800",
    affiliateUrl: "https://example.com/product",
  },
  {
    id: "10",
    slug: "desk-organizer-set",
    title: "Bamboo Desk Organizer Set",
    description:
      "A simple desk organizer to keep pens, chargers, and small accessories tidy so your study space stays focused and usable.",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
    imageAlt: "Organized desk with stationery holders",
    category: "stationery",
    subcategory: "Desk organizers",
    features: [
      "Multiple compartments",
      "Natural bamboo finish",
      "Compact footprint",
      "Easy to assemble",
    ],
    pros: [
      "Reduces desk clutter quickly",
      "Durable and eco-friendly material",
      "Works in small dorm desks",
    ],
    cons: [
      "Limited space for larger items",
      "Fixed compartment sizes",
    ],
    priceRange: "₹800 – ₹1,500",
    affiliateUrl: "https://example.com/product",
  },
  {
    id: "11",
    slug: "pomodoro-timer-cube",
    title: "Pomodoro Timer Cube",
    description:
      "A physical timer cube that makes focused study sessions simple by flipping between preset time blocks without phone distractions.",
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=800&q=80",
    imageAlt: "Desk timer next to study materials",
    category: "productivity",
    subcategory: "Time management tools",
    features: [
      "Preset focus intervals",
      "Silent or audible alerts",
      "No app required",
      "Compact cube design",
    ],
    pros: [
      "Reduces phone distraction",
      "Easy to start focus sessions",
      "Helpful for building study routines",
    ],
    cons: [
      "Limited customization on basic models",
      "Physical timer takes desk space",
    ],
    priceRange: "₹600 – ₹1,200",
    affiliateUrl: "https://example.com/product",
  },
  {
    id: "12",
    slug: "adjustable-laptop-stand",
    title: "Adjustable Laptop Stand",
    description:
      "An ergonomic laptop stand that raises your screen to eye level and improves posture during long study and lecture sessions.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    imageAlt: "Laptop on adjustable stand at ergonomic height",
    category: "productivity",
    subcategory: "Study accessories",
    features: [
      "Adjustable height and angle",
      "Aluminum construction",
      "Ventilation for laptop cooling",
      "Foldable for travel",
    ],
    pros: [
      "Improves neck and wrist posture",
      "Works with external keyboards",
      "Portable for library use",
    ],
    cons: [
      "Requires separate keyboard for best ergonomics",
      "Can feel less stable on soft surfaces",
    ],
    priceRange: "₹1,500 – ₹3,000",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
  {
    id: "13",
    slug: "led-desk-lamp",
    title: "BenQ LED Desk Lamp",
    description:
      "A focused desk lamp with adjustable brightness and color temperature to reduce eye strain during late-night study sessions.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    imageAlt: "Desk lamp illuminating a study workspace",
    category: "productivity",
    subcategory: "Desk setups",
    features: [
      "Adjustable arm and head",
      "Multiple brightness levels",
      "Warm and cool light modes",
      "Flicker-free LED",
    ],
    pros: [
      "Reduces eye fatigue",
      "Even lighting for reading",
      "Minimal desk footprint",
    ],
    cons: [
      "Premium price compared to basic lamps",
      "Requires desk or shelf space",
    ],
    priceRange: "₹3,000 – ₹5,000",
    affiliateUrl: "https://example.com/product",
  },
  {
    id: "14",
    slug: "anker-powerbank-20000",
    title: "Anker 20,000mAh Power Bank",
    description:
      "A high-capacity power bank that keeps phones, tablets, and small devices charged between classes, commutes, and library sessions.",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
    imageAlt: "Power bank charging a phone on a desk",
    category: "productivity",
    subcategory: "Room essentials",
    features: [
      "20,000mAh capacity",
      "Dual USB output",
      "Fast charging support",
      "Compact for backpack carry",
    ],
    pros: [
      "Multiple device charges per fill",
      "Reliable for long campus days",
      "Durable build quality",
    ],
    cons: [
      "Heavier than slim power banks",
      "Recharging the bank takes time",
    ],
    priceRange: "₹2,000 – ₹3,500",
    affiliateUrl: "https://example.com/product",
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(
  category: Product["category"]
): Product[] {
  return products.filter((product) => product.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export const categoryMeta = {
  technology: {
    title: "Technology",
    description:
      "Laptops, keyboards, mice, headphones, tablets, and monitors reviewed for real student workloads.",
    subcategories: ["Laptops", "Keyboards", "Mice", "Headphones", "Tablets", "Monitors"],
  },
  stationery: {
    title: "Stationery",
    description:
      "Notebooks, pens, planners, and desk organizers that support focused study and organized coursework.",
    subcategories: ["Notebooks", "Pens", "Study planners", "Desk organizers"],
  },
  productivity: {
    title: "Productivity",
    description:
      "Time management tools, study accessories, desk setups, and room essentials for a better student workspace.",
    subcategories: [
      "Time management tools",
      "Study accessories",
      "Desk setups",
      "Room essentials",
    ],
  },
} as const;
