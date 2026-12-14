"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  ChevronRight,
  Smartphone,
  Globe,
  Layout,
  Palette,
  Cog,
  SlidersHorizontal,
  SquareAsterisk,
  SquarePen,
  FileText,
  Layers,
  Bell,
  Hammer,
  LogIn,
} from "lucide-react";

import {
  SteveCharacter,
  DeveloperSign,
  PixelPhone,
  PixelLaptop,
  PixelWebpage,
  PixelBlocks,
  PixelRedstone,
  CraftingTableIcon,
  DiamondPickaxe,
  SteveAvatar,
  HeroBackgroundLandscape,
  MidSectionLandscape,
  FooterLandscape,
} from "@/components/minecraft/PixelArt";

// ============================================================
// RECIPE CATEGORIES
// ============================================================

// ============================================================
// RECIPE CATEGORIES (Fully Expanded)
// ============================================================

const categories = [
  {
    id: "mobile-app",
    title: "Mobile App",
    cardBg: "bg-[#eef6ff]",
    iconBg: "bg-[#dbeafe] text-[#2563eb]",
    btnStyle: "mc-btn-blue",
    icon: Smartphone,
    illustration: PixelPhone,
    recipesCount: 25,
    gridClass: "lg:col-span-4",
    items: [
      "Push Notification Opt-in", "Gesture navigation", "Splash Screen", "Checkout",
      "Tab Bar", "In-App Notifications", "Action Sheet", "Billing",
      "Search", "Camera", "Map View", "Onboarding Checklist",
      "Paywall", "Onboarding", "Dashboard", "Profile",
      "Chat", "Settings", "In-App Browser", "Cart",
      "Login", "Sign up", "Account", "Referral", "Invite"
    ],
  },
  {
    id: "web-app",
    title: "Web App",
    cardBg: "bg-[#fdf2f8]",
    iconBg: "bg-[#fce7f3] text-[#db2777]",
    btnStyle: "mc-btn-pink",
    icon: Globe,
    illustration: PixelLaptop,
    recipesCount: 32,
    gridClass: "lg:col-span-8",
    items: [
      "2FA", "Notification Settings", "Account", "Help Center",
      "Billing", "Settings", "User Management", "Single Item Detail",
      "Admin Panel", "Empty State", "Table", "Analytics",
      "Onboarding", "Notifications", "Public Profile", "Timeline",
      "Feed", "Report View", "API Keys", "Search Results",
      "Integrations", "Audit Log", "Version History", "Comments",
      "Multi-step form", "Dashboard", "Kanban board", "Checkout",
      "Chat", "Maintenance", "Pricing", "Login"
    ],
  },
  {
    id: "website",
    title: "Website",
    cardBg: "bg-[#fffbeb]",
    iconBg: "bg-[#fef3c7] text-[#d97706]",
    btnStyle: "mc-btn-yellow",
    icon: Layout,
    illustration: PixelWebpage,
    recipesCount: 27,
    gridClass: "lg:col-span-12",
    items: [
      "Security", "Event Page", "About", "Privacy",
      "Features", "Testimonials", "Affiliate", "Coming Soon",
      "Compare", "Status", "Billing", "Landing Page",
      "Waitlist", "Press Media", "Team", "Cart",
      "Footer", "Search", "Careers", "Blog Post",
      "Contact Us", "Pricing", "FAQ", "404",
      "Login", "Blog", "Sign up"
    ],
  },
  {
    id: "design-system",
    title: "Design System",
    cardBg: "bg-[#eef6ff]",
    iconBg: "bg-[#dbeafe] text-[#2563eb]",
    btnStyle: "mc-btn-blue",
    icon: Palette,
    illustration: PixelBlocks,
    recipesCount: 32,
    gridClass: "lg:col-span-7",
    items: [
      "Drawer", "Typography", "Accessibility", "Date Picker",
      "Spacing Grid", "Breadcrumb", "Alert", "Color System",
      "Tokens", "Accordion", "Skeleton", "Carousel",
      "Banner", "Slider", "Toast", "Tabs",
      "Checkbox", "Radio", "Searchbar", "Tooltip",
      "Modal", "Loading", "Toggle", "Input",
      "Icon", "Table", "Card", "Button",
      "Badge", "Avatar", "Dropdown Menu", "Stepper"
    ],
  },
  {
    id: "flows-redstone",
    title: "Flows & Redstone",
    cardBg: "bg-[#fdf2f8]",
    iconBg: "bg-[#fce7f3] text-[#db2777]",
    btnStyle: "mc-btn-pink",
    icon: Cog,
    illustration: PixelRedstone,
    recipesCount: 13,
    gridClass: "lg:col-span-5",
    items: [
      "Adding to cart", "Uploading media", "Verifying account",
      "Canceling subscription", "Filtering items", "Saving changes",
      "Entering promo code", "Showing input error", "Creating password",
      "Deleting account", "Contacting support", "Making a card payment",
      "Submitting a form"
    ],
  },
];

// ============================================================
// CREATIVE INVENTORY
// ============================================================

const inventoryItems = [
  {
    name: "Button",
    category: "Design System",
    categoryTag: "bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe]",
    icon: Hammer,
    iconBg: "bg-[#dbeafe] text-[#2563eb]",
    btnStyle: "mc-btn-blue",
    slug: "button",
    lore: "Heavy stone pressure plates for instant, tactile triggers.",
  },
  {
    name: "Notifications",
    category: "Web App",
    categoryTag: "bg-[#fdf2f8] text-[#db2777] border-[#fbcfe8]",
    icon: Bell,
    iconBg: "bg-[#fce7f3] text-[#db2777]",
    btnStyle: "mc-btn-pink",
    slug: "notifications",
    lore: "Raid alert system to notify team of incoming bugs.",
  },
  {
    name: "Table",
    category: "Web App",
    categoryTag: "bg-[#fdf2f8] text-[#db2777] border-[#fbcfe8]",
    icon: Layers,
    iconBg: "bg-[#dbeafe] text-[#2563eb]",
    btnStyle: "mc-btn-blue",
    slug: "table",
    lore: "Organized inventory matrix with sorting & filtration.",
  },
  {
    name: "Menu",
    category: "Design System",
    categoryTag: "bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe]",
    icon: FileText,
    iconBg: "bg-[#dbeafe] text-[#2563eb]",
    btnStyle: "mc-btn-blue",
    slug: "menu",
    lore: "Crafting book with collapsible component hierarchies.",
  },
  {
    name: "Toggle",
    category: "Design System",
    categoryTag: "bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe]",
    icon: SlidersHorizontal,
    iconBg: "bg-[#dbeafe] text-[#2563eb]",
    btnStyle: "mc-btn-blue",
    slug: "toggle",
    lore: "Binary redstone lever with tactile state flips.",
  },
  {
    name: "Modal",
    category: "Design System",
    categoryTag: "bg-[#fdf2f8] text-[#db2777] border-[#fbcfe8]",
    icon: SquareAsterisk,
    iconBg: "bg-[#fce7f3] text-[#db2777]",
    btnStyle: "mc-btn-pink",
    slug: "modal",
    lore: "Focused overlay chest locking viewport focus.",
  },
  {
    name: "Input",
    category: "Design System",
    categoryTag: "bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe]",
    icon: SquarePen,
    iconBg: "bg-[#dbeafe] text-[#2563eb]",
    btnStyle: "mc-btn-blue",
    slug: "input",
    lore: "Anvil input field with rigorous validation enchantments.",
  },
];

// ============================================================
// SPLASH MESSAGES
// ============================================================

const SPLASH_MESSAGES = [
  "Now with 100% more checklists!",
  "Craft bug-free UI components!",
  "Diamond Pickaxe Approved!",
  "Never dig straight down!",
  "Level 99 Frontend Crafter!",
];

// ============================================================
// IMMERSIVE CATEGORY CARD
// ============================================================

function ImmersiveCategoryCard({ cat }: { cat: (typeof categories)[0] }) {
  const Icon = cat.icon;
  const Illustration = cat.illustration;

  // ----------------------------------------------------------
  // TAGS
  // ----------------------------------------------------------

  const renderTags = (dark = false) =>
    cat.items.map((item) => (
      <Link
        key={item}
        href={`/checklists/${item.toLowerCase().replace(/\s+/g, "-")}`}
        className={`inline-block text-xs font-bold px-2.5 py-1.5 rounded border-2 shadow-sm transition-all hover:-translate-y-[1px] ${dark ? "bg-[#1e293b] text-[#4ade80] border-[#334155] hover:border-[#4ade80]" : "bg-white text-[#475569] border-[#e2e8f0] hover:border-[#3b82f6] hover:bg-slate-50"}`}
      >
        {item}
      </Link>
    ));

  // ----------------------------------------------------------
  // HEADER
  // ----------------------------------------------------------

  const renderHeader = (dark = false) => (
    <div className="flex items-center gap-3 sm:gap-4 mb-5">
      <div className={`w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-2xl flex items-center justify-center shadow-inner ${cat.iconBg}`}>
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>

      <div className="min-w-0">
        <h3 className={`text-xl sm:text-2xl font-bold leading-tight ${dark ? "text-white" : "text-[#0f172a]"}`}>
          {cat.title}
        </h3>
        <p className={`text-xs flex items-center gap-1.5 font-medium mt-1 ${dark ? "text-slate-400" : "text-[#64748b]"}`}>
          <span>📋</span>
          {cat.recipesCount} recipes
        </p>
      </div>
    </div>
  );

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------

  const renderFooter = () => (
    <div className="mt-8 pt-2 flex items-end justify-between gap-4">
      <Link
        href={`/checklists/${cat.items[0].toLowerCase().replace(/\s+/g, "-")}`}
        className={`${cat.btnStyle} flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm whitespace-nowrap z-10 min-h-[42px]`}
      >
        <span>Open Chest</span>
        <ChevronRight className="w-4 h-4" />
      </Link>

      <div className="hidden sm:block opacity-90 group-hover:scale-110 group-hover:-translate-y-2 transition-transform origin-bottom-right z-0">
        <Illustration />
      </div>
    </div>
  );

  // ==========================================================
  // MOBILE APP
  // ==========================================================

  switch (cat.id) {
    case "mobile-app":
      return (
        <div className={`${cat.gridClass} flex flex-col border-[5px] border-[#1e293b] rounded-[36px] bg-[#f8fafc] shadow-sm relative group overflow-hidden min-h-[520px] sm:min-h-[500px] lg:min-h-[560px]`}>
          {/* Hardware Notch */}
          <div className="h-6 bg-[#1e293b] rounded-b-2xl w-28 mx-auto flex justify-center shrink-0">
            <div className="w-10 h-1.5 bg-slate-600 rounded-full mt-2" />
          </div>

          {/* Screen */}
          <div className="flex-1 p-5 sm:p-6 flex flex-col bg-gradient-to-b from-transparent via-[#f8fafc] to-[#eef6ff]">
            {renderHeader()}
            <div className="flex flex-wrap gap-2 content-start flex-1">
              {renderTags()}
            </div>
            {renderFooter()}
          </div>

          {/* Hardware Home Bar */}
          <div className="h-1.5 w-24 bg-slate-300 rounded-full mx-auto mb-3 shrink-0" />
        </div>
      );

    // ========================================================
    // WEB APP
    // ========================================================

    case "web-app":
      return (
        <div className={`${cat.gridClass} flex border-[5px] border-[#1e293b] rounded-2xl bg-white shadow-sm relative group overflow-hidden min-h-[400px] sm:min-h-[390px] lg:min-h-[400px]`}>
          {/* Sidebar */}
          <div className="hidden sm:flex w-16 bg-[#1e293b] border-r-2 border-[#334155] p-3 flex-col gap-3 shrink-0">
            <div className="w-full h-3 bg-slate-600 rounded-sm" />
            <div className="w-3/4 h-2 bg-slate-700 rounded-sm" />
            <div className="w-5/6 h-2 bg-slate-700 rounded-sm" />
          </div>

          <div className="flex-1 flex flex-col min-w-0">
            {/* Topbar */}
            <div className="h-10 border-b-2 border-slate-100 bg-slate-50 flex items-center px-4 shrink-0">
              <div className="w-1/3 h-2.5 bg-slate-200 rounded-sm" />
            </div>

            {/* Content */}
            <div className="flex-1 p-5 sm:p-6 flex flex-col bg-[#fdf2f8]">
              {renderHeader()}
              <div className="flex flex-wrap gap-2 content-start flex-1">
                {renderTags()}
              </div>
              {renderFooter()}
            </div>
          </div>
        </div>
      );

    // ========================================================
    // WEBSITE
    // ========================================================

    case "website":
      return (
        <div className={`${cat.gridClass} flex flex-col border-[5px] border-[#1e293b] rounded-2xl bg-white shadow-sm relative group overflow-hidden min-h-[360px] sm:min-h-[340px] lg:min-h-[300px]`}>
          {/* Browser Tabs */}
          <div className="h-10 bg-[#f1f5f9] border-b-2 border-[#e2e8f0] flex items-center px-4 gap-2 shrink-0">
            <div className="w-3.5 h-3.5 rounded-full bg-[#ef4444] border border-[#dc2626]" />
            <div className="w-3.5 h-3.5 rounded-full bg-[#f59e0b] border border-[#d97706]" />
            <div className="w-3.5 h-3.5 rounded-full bg-[#10b981] border border-[#059669]" />
            <div className="ml-2 sm:ml-4 w-32 sm:w-48 lg:w-64 h-5 bg-white border border-slate-200 rounded-md shadow-inner" />
          </div>

          <div className="flex-1 p-5 sm:p-6 lg:p-8 flex flex-col bg-[#fffbeb]">
            {renderHeader()}
            <div className="flex flex-wrap gap-2 mt-1 content-start flex-1">
              {renderTags()}
            </div>
            {renderFooter()}
          </div>
        </div>
      );

    // ========================================================
    // DESIGN SYSTEM
    // ========================================================

    case "design-system":
      return (
        <div className={`${cat.gridClass} flex flex-col border-[4px] border-dashed border-[#94a3b8] rounded-2xl ${cat.cardBg} shadow-sm relative group overflow-hidden min-h-[390px] sm:min-h-[370px] lg:min-h-[340px]`}>
          {/* Blueprint Dots */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#3b82f6 1.5px, transparent 1.5px)",
              backgroundSize: "16px 16px",
            }}
          />
          <div className="relative z-10 p-5 sm:p-6 flex flex-col h-full">
            {renderHeader()}
            <div className="flex flex-wrap gap-2 mt-1 content-start flex-1">
              {renderTags()}
            </div>
            {renderFooter()}
          </div>
        </div>
      );

    // ========================================================
    // FLOWS & REDSTONE
    // ========================================================

    case "flows-redstone":
      return (
        <div className={`${cat.gridClass} flex flex-col border-[5px] border-[#1e293b] rounded-2xl bg-[#0f172a] shadow-inner relative group overflow-hidden min-h-[390px] sm:min-h-[370px] lg:min-h-[340px]`}>
          {/* Terminal File Path */}
          <div className="w-full flex items-center gap-2 p-5 pb-0 mb-3 shrink-0">
            <span className="text-[#4ade80] font-mono text-xs font-bold">&gt; run_redstone.sh</span>
            <span className="w-2 h-3 bg-[#4ade80] animate-pulse" />
          </div>

          <div className="p-5 pt-0 flex-1 flex flex-col h-full">
            {renderHeader(true)}
            <div className="flex flex-wrap gap-2 content-start flex-1">
              {renderTags(true)}
            </div>
            {renderFooter()}
          </div>
        </div>
      );

    default:
      return null;
  }
}

// ============================================================
// HOME
// ============================================================

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [splashIndex, setSplashIndex] = useState(0);

  // ----------------------------------------------------------
  // Splash message
  // ----------------------------------------------------------

  const handleSplashClick = () => {
    setSplashIndex((prev) => (prev + 1) % SPLASH_MESSAGES.length);
  };

  // ----------------------------------------------------------
  // Inventory filtering
  // ----------------------------------------------------------

  const filteredInventory = useMemo(() => {
    if (!searchQuery.trim()) {
      return inventoryItems;
    }

    const query = searchQuery.toLowerCase();

    return inventoryItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.lore.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // ==========================================================
  // PAGE
  // ==========================================================

  return (
    <div className="min-h-screen bg-[#edf5fe] text-[#1e293b] font-pixel selection:bg-[#3b82f6] selection:text-white relative">
      {/* =====================================================
          BACKGROUND CLOUDS
      ===================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60 z-0">
        <div className="absolute top-10 left-[8%] w-40 h-10 bg-white/70 rounded-full blur-[0.5px] animate-cloud" />
        <div
          className="absolute top-16 right-[12%] w-56 h-12 bg-white/60 rounded-full blur-[0.5px] animate-cloud"
          style={{ animationDelay: "-3s" }}
        />
      </div>

      {/* =====================================================
          NAVIGATION
      ===================================================== */}
      <header className="mx-auto w-full max-w-7xl px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between relative z-20">
        <Link href="/" className="flex items-center gap-2 group min-w-0">
          <div className="p-1 rounded-lg bg-white/90 border border-[#cfe2fe] shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center w-8 h-8 flex-shrink-0">
            <DiamondPickaxe className="w-5 h-5 text-[#3b82f6]" />
          </div>
          <span className="font-pixel text-lg sm:text-2xl font-bold tracking-wider text-[#0f172a] truncate">SHIPCHECK</span>
          <span className="hidden xs:inline text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#e0e7ff] text-[#4338ca] border border-[#c7d2fe]">v2.0</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm font-medium text-[#475569]">
          <Link href="/contribute" className="hover:text-[#0f172a] transition-colors hidden md:inline-block">Contribute</Link>
          <button className="mc-btn-green flex items-center gap-1.5 px-3 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-bold shadow-sm min-h-[40px]">
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
          <SteveAvatar className="w-8 h-8 flex-shrink-0" />
        </div>
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 pt-4 sm:pt-6 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end relative z-10">
          {/* Steve */}
          <div className="hidden lg:flex lg:col-span-3 justify-start items-end pl-8 pb-2">
            <SteveCharacter />
          </div>

          {/* Main Hero */}
          <div className="lg:col-span-6 text-center space-y-3 sm:space-y-4 pb-1">
            <div className="space-y-1">
              <h1 className="font-pixel text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1e293b] uppercase mc-hero-title leading-tight">
                CHECK EVERY DETAIL,
              </h1>
              <h1 className="font-pixel text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight uppercase mc-gradient-text leading-tight">
                SHIP BETTER WORK.
              </h1>
            </div>

            {/* Splash */}
            <div className="flex justify-center pt-1">
              <button
                onClick={handleSplashClick}
                className="font-pixel inline-flex items-center gap-2 bg-[#fefce8] hover:bg-[#fef9c3] border border-[#fde047] text-[#a16207] text-[11px] sm:text-sm font-bold px-3 sm:px-4 py-2 rounded-full shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer min-h-[38px]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#eab308]" />
                <span>{SPLASH_MESSAGES[splashIndex]}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#eab308]" />
              </button>
            </div>

            {/* Description */}
            <p className="mx-auto max-w-md text-xs sm:text-sm text-[#475569] leading-relaxed pt-1">
              An open-source inventory of battle-tested UI &amp; UX checklists. Ensure accessibility, responsive states, keyboard controls, and robust interactions.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="#recipes" className="mc-btn-blue flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md min-h-[42px]">
                <DiamondPickaxe className="w-4 h-4 text-white" />
                Craft Checklist
              </Link>
            </div>
          </div>

          {/* Developer Sign */}
          <div className="hidden lg:flex lg:col-span-3 justify-end items-end pr-8 pb-2">
            <DeveloperSign />
          </div>
        </div>

        <HeroBackgroundLandscape />
      </section>

      {/* =====================================================
          MAIN
      ===================================================== */}
      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-3 sm:pt-4 pb-12 space-y-10 sm:space-y-12 relative z-10">
        {/* ===================================================
            RECIPE CATEGORIES
        =================================================== */}
        <section id="recipes" className="scroll-mt-20">
          {/* Section heading */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 sm:mb-6">
            <div className="flex items-center gap-3">
              <CraftingTableIcon className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" />
              <div>
                <h2 className="font-pixel text-lg sm:text-2xl font-bold uppercase text-[#0f172a] tracking-wider">RECIPE CATEGORIES</h2>
                <p className="text-[11px] sm:text-xs text-[#64748b]">Select a category to craft your component checklist</p>
              </div>
            </div>
          </div>

          {/* =================================================
              IMPORTANT:
              items-start prevents one card's height from
              stretching another card in the same grid row.
          ================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {categories.map((cat) => (
              <ImmersiveCategoryCard key={cat.id} cat={cat} />
            ))}
          </div>
        </section>

        {/* ===================================================
            MID LANDSCAPE
        =================================================== */}
        <MidSectionLandscape />

        {/* ===================================================
            CREATIVE INVENTORY
        =================================================== */}
        <section id="inventory" className="scroll-mt-20 pt-1">
          {/* Heading */}
          <div className="text-center mb-5 sm:mb-6">
            <div className="inline-flex items-center justify-center gap-2 mb-1 w-full">
              <CraftingTableIcon className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0" />
              <h2 className="font-pixel text-xl sm:text-3xl font-bold uppercase text-[#0f172a] tracking-wider">CREATIVE INVENTORY</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#64748b]">Search and inspect item checklists ready for immediate crafting</p>
          </div>

          {/* Search */}
          <div className="relative mx-auto max-w-2xl mb-6 sm:mb-8">
            <div className="relative flex items-center bg-white rounded-2xl border border-[#cbd5e1] shadow-sm px-4 py-3 focus-within:border-[#3b82f6] focus-within:ring-2 focus-within:ring-[#3b82f6]/20 transition-all">
              <Search className="w-5 h-5 text-[#94a3b8] mr-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search components, recipes..."
                className="w-full bg-transparent text-xs sm:text-sm text-[#0f172a] outline-none placeholder:text-[#94a3b8] min-h-[24px]"
              />
            </div>
          </div>

          {/* Inventory List */}
          <div className="space-y-2.5">
            {filteredInventory.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.slug} className="bg-white rounded-xl p-3.5 sm:p-4 border border-[#e2e8f0] hover:border-[#cbd5e1] hover:shadow-sm transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
                  {/* Left */}
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className={`w-10 h-10 flex-shrink-0 rounded-lg ${item.iconBg} flex items-center justify-center shadow-inner`}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-bold text-xs sm:text-sm text-[#0f172a] group-hover:text-[#2563eb] transition-colors">{item.name}</h4>
                      <p className="text-xs text-[#64748b] truncate mt-0.5">{item.lore}</p>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pl-[54px] sm:pl-0">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-md border ${item.categoryTag}`}>
                      {item.category}
                    </span>
                    <Link
                      href={`/checklists/${item.slug}`}
                      className={`${item.btnStyle} px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm whitespace-nowrap min-h-[36px]`}
                    >
                      <span>View</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* Empty Search State */}
            {filteredInventory.length === 0 && (
              <div className="bg-white rounded-xl border border-dashed border-[#cbd5e1] p-10 text-center">
                <div className="text-3xl mb-3">🔍</div>
                <h3 className="font-bold text-sm text-[#0f172a]">No items found</h3>
                <p className="text-xs text-[#64748b] mt-1">Try searching for another component or category.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* =====================================================
          FOOTER
      ===================================================== */}
      <FooterLandscape />
    </div>
  );
}