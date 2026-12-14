import React from "react";

// Pixel Steve Adventurer with Backpack on Grass Blocks
export function SteveCharacter() {
  return (
    <div className="relative flex-shrink-0 inline-flex flex-col items-center select-none z-10">
      {/* Speech Bubble */}
      <div className="mc-speech-bubble px-3 py-1.5 rounded-lg mb-2 text-[11px] font-bold text-[#1e293b] tracking-wider leading-tight text-left select-none">
        BUILD<br />
        SHIP<br />
        IMPROVE<br />
        REPEAT <span className="text-[#ec4899]">❤️</span>
      </div>

      {/* Steve Pixel Avatar SVG */}
      <div className="flex flex-col items-center">
        <svg width="68" height="96" viewBox="0 0 17 24" className="rendering-pixelated drop-shadow-md">
          {/* Hair */}
          <rect x="5" y="2" width="7" height="2" fill="#4a2e18" />
          <rect x="4" y="3" width="1" height="3" fill="#4a2e18" />
          <rect x="12" y="3" width="1" height="2" fill="#4a2e18" />
          {/* Face */}
          <rect x="5" y="4" width="7" height="4" fill="#c4936d" />
          {/* Eyes */}
          <rect x="6" y="5" width="1" height="1" fill="#ffffff" />
          <rect x="7" y="5" width="1" height="1" fill="#2d55b3" />
          <rect x="10" y="5" width="1" height="1" fill="#2d55b3" />
          <rect x="11" y="5" width="1" height="1" fill="#ffffff" />
          {/* Nose & Mouth */}
          <rect x="8" y="6" width="1" height="1" fill="#a87450" />
          <rect x="7" y="7" width="3" height="1" fill="#6d472c" />
          {/* Torso / Cyan Shirt */}
          <rect x="4" y="8" width="9" height="7" fill="#00a3ad" />
          {/* Backpack on Back */}
          <rect x="1" y="9" width="3" height="5" fill="#6b4c2b" />
          <rect x="1" y="10" width="3" height="1" fill="#8d663c" />
          <rect x="2" y="9" width="1" height="5" fill="#4a331c" />
          {/* Arms / Skin */}
          <rect x="3" y="9" width="1" height="3" fill="#008b94" />
          <rect x="3" y="12" width="1" height="3" fill="#c4936d" />
          <rect x="13" y="9" width="1" height="3" fill="#008b94" />
          <rect x="13" y="12" width="1" height="3" fill="#c4936d" />
          {/* Pants / Blue Jeans */}
          <rect x="5" y="15" width="7" height="6" fill="#263b80" />
          <rect x="8" y="17" width="1" height="4" fill="#1b2a5c" />
          {/* Shoes / Gray */}
          <rect x="5" y="21" width="3" height="2" fill="#4a4a4a" />
          <rect x="9" y="21" width="3" height="2" fill="#4a4a4a" />
        </svg>

        {/* Grass Block Pedestal */}
        <div className="relative -mt-1 w-24 flex-shrink-0">
          <svg width="96" height="32" viewBox="0 0 24 8" className="rendering-pixelated w-full">
            {/* Top Grass */}
            <rect x="0" y="0" width="24" height="3" fill="#589c31" />
            <rect x="2" y="3" width="2" height="1" fill="#447e24" />
            <rect x="7" y="3" width="3" height="2" fill="#447e24" />
            <rect x="14" y="3" width="2" height="1" fill="#447e24" />
            <rect x="19" y="3" width="3" height="2" fill="#447e24" />
            {/* Dirt Layer */}
            <rect x="0" y="3" width="24" height="5" fill="#866043" />
            <rect x="3" y="5" width="2" height="2" fill="#5c3f2b" />
            <rect x="10" y="5" width="3" height="2" fill="#5c3f2b" />
            <rect x="17" y="4" width="2" height="2" fill="#a47754" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// Right Hero Floating Cloud with Chicken
export function DeveloperSign() {
  return (
    <div className="relative inline-flex flex-col flex-shrink-0 items-center select-none z-10 animate-gentle -translate-y-16 sm:-translate-y-24">
      
      {/* Minecraft Pixel Chicken perched right on the cloud */}
      <div className="relative z-20 flex-shrink-0 -mb-[1px]">
        <svg width="34" height="34" viewBox="0 0 12 12" className="rendering-pixelated drop-shadow-sm">
          {/* Comb */}
          <rect x="2" y="2" width="2" height="1" fill="#e53935" />
          {/* Head */}
          <rect x="3" y="3" width="4" height="4" fill="#ffffff" />
          {/* Beak & Wattle */}
          <rect x="7" y="4" width="2" height="2" fill="#ffb300" />
          <rect x="6" y="6" width="2" height="2" fill="#e53935" />
          {/* Eye */}
          <rect x="5" y="4" width="1" height="1" fill="#000000" />
          {/* Body */}
          <rect x="1" y="6" width="7" height="4" fill="#f0f0f0" />
          <rect x="0" y="7" width="1" height="2" fill="#e0e0e0" />
          {/* Wing */}
          <rect x="3" y="7" width="3" height="2" fill="#e0e0e0" />
          {/* Legs */}
          <rect x="3" y="10" width="1" height="2" fill="#ffb300" />
          <rect x="5" y="10" width="1" height="2" fill="#ffb300" />
        </svg>
      </div>

      {/* Blocky Pixel Cloud Board */}
      <div className="bg-white/95 border-b-4 border-r-4 border-[#e2e8f0] px-5 py-3 text-center min-w-[150px] relative z-10">
        
        {/* Pixelated Cloud Bumps */}
        <div className="absolute -top-3 left-4 w-12 h-3 bg-white/95" />
        <div className="absolute -top-5 right-4 w-10 h-5 bg-white/95" />
        <div className="absolute -bottom-3 left-6 w-16 h-3 bg-white/95 border-b-4 border-r-4 border-[#e2e8f0]" />
        <div className="absolute -left-3 top-4 w-3 h-10 bg-white/95" />
        <div className="absolute -right-3 top-3 w-3 h-8 bg-white/95 border-b-4 border-r-4 border-[#e2e8f0]" />
        
        <div className="relative z-20 mt-1">
          <p className="text-xl font-black tracking-tight text-[#0ea5e9] leading-none mb-1 drop-shadow-sm">
            10,000+
          </p>
          <p className="text-[10px] font-bold text-[#38bdf8] tracking-wider leading-tight">
            DEVELOPERS<br />ONLINE
          </p>
        </div>
      </div>

    </div>
  );
}

// Isometric Pixel Art: Smartphone (Mobile App)
export function PixelPhone() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 flex items-center justify-center select-none">
      <svg width="84" height="84" viewBox="0 0 28 28" className="rendering-pixelated drop-shadow-md">
        {/* Soft Ambient Glow */}
        <circle cx="14" cy="14" r="12" fill="#38bdf8" opacity="0.12" />
        {/* Isometric Phone 3D Shell */}
        <polygon points="14,3 23,8 14,24 5,19" fill="#2563eb" />
        {/* Top Rim Highlight */}
        <polygon points="14,3 23,8 23,9 14,4" fill="#93c5fd" />
        <polygon points="5,19 14,24 14,25 5,20" fill="#1e40af" />
        {/* Screen Bezel & Surface */}
        <polygon points="14,5 21,9 13,22 6,18" fill="#eff6ff" />
        {/* Screen App Elements */}
        <polygon points="13,8 18,11 15,14 10,11" fill="#93c5fd" />
        <polygon points="12,14 17,17 15,19 10,16" fill="#3b82f6" />
        <polygon points="11,18 14,20 13,21 10,19" fill="#60a5fa" />
      </svg>
    </div>
  );
}

// Isometric Pixel Art: Laptop (Web App)
export function PixelLaptop() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 flex items-center justify-center select-none">
      <svg width="88" height="88" viewBox="0 0 28 28" className="rendering-pixelated drop-shadow-md">
        {/* Soft Ambient Glow */}
        <circle cx="14" cy="14" r="12" fill="#f472b6" opacity="0.12" />
        {/* Screen Backing & Frame */}
        <polygon points="6,5 20,5 23,14 9,14" fill="#831843" />
        <polygon points="7,6 19,6 22,13 10,13" fill="#fdf2f8" />
        {/* Screen Web UI Graphics */}
        <line x1="11" y1="8" x2="18" y2="8" stroke="#ec4899" strokeWidth="1.5" />
        <line x1="12" y1="10.5" x2="20" y2="10.5" stroke="#f472b6" strokeWidth="1.2" />
        {/* Laptop Keyboard Deck (Isometric Projection) */}
        <polygon points="5,14 19,14 23,21 9,21" fill="#be185d" />
        <polygon points="8,15 17,15 20,19 11,19" fill="#500724" />
        {/* Trackpad */}
        <polygon points="13,17 16,17 17,19 14,19" fill="#fbcfe8" />
      </svg>
    </div>
  );
}

// Isometric Pixel Art: Webpage Browser (Website)
export function PixelWebpage() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 flex items-center justify-center select-none">
      <svg width="84" height="84" viewBox="0 0 28 28" className="rendering-pixelated drop-shadow-md">
        {/* Soft Ambient Glow */}
        <circle cx="14" cy="14" r="12" fill="#fbbf24" opacity="0.12" />
        {/* Browser Outer Card */}
        <rect x="3" y="4" width="22" height="19" rx="2" fill="#ffffff" stroke="#d97706" strokeWidth="1.5" />
        {/* Window Header Bar */}
        <path d="M 3 6 A 2 2 0 0 1 5 4 L 23 4 A 2 2 0 0 1 25 6 L 25 9 L 3 9 Z" fill="#fef3c7" />
        {/* Window Controls */}
        <circle cx="6" cy="6.5" r="1" fill="#ef4444" />
        <circle cx="9" cy="6.5" r="1" fill="#f59e0b" />
        <circle cx="12" cy="6.5" r="1" fill="#10b981" />
        {/* Browser Content */}
        <rect x="5" y="11" width="6" height="6" rx="1" fill="#fbbf24" />
        <rect x="13" y="11.5" width="9" height="2" rx="0.5" fill="#cbd5e1" />
        <rect x="13" y="15" width="7" height="2" rx="0.5" fill="#e2e8f0" />
        <rect x="5" y="19" width="17" height="2" rx="0.5" fill="#f1f5f9" />
      </svg>
    </div>
  );
}

// Isometric Pixel Art: 3D Blocks Stack (Design System)
export function PixelBlocks() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 flex items-center justify-center select-none">
      <svg width="84" height="84" viewBox="0 0 28 28" className="rendering-pixelated drop-shadow-md">
        {/* Ambient Glow */}
        <circle cx="14" cy="14" r="12" fill="#818cf8" opacity="0.12" />
        {/* Top Cube (Cyan/Blue) */}
        <polygon points="14,3 20,6 14,9 8,6" fill="#bfdbfe" />
        <polygon points="8,6 14,9 14,15 8,12" fill="#3b82f6" />
        <polygon points="14,9 20,6 20,12 14,15" fill="#1d4ed8" />
        {/* Left Bottom Cube (Pink) */}
        <polygon points="8,13 14,16 8,19 2,16" fill="#fbcfe8" />
        <polygon points="2,16 8,19 8,24 2,21" fill="#ec4899" />
        <polygon points="8,19 14,16 14,21 8,24" fill="#be185d" />
        {/* Right Bottom Cube (Purple) */}
        <polygon points="20,13 26,16 20,19 14,16" fill="#ddd6fe" />
        <polygon points="14,16 20,19 20,24 14,21" fill="#8b5cf6" />
        <polygon points="20,19 26,16 26,21 20,24" fill="#6d28d9" />
      </svg>
    </div>
  );
}

// Isometric Pixel Art: Redstone Repeater & Lever (Flows & Redstone)
export function PixelRedstone() {
  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 flex items-center justify-center select-none">
      <svg width="84" height="84" viewBox="0 0 28 28" className="rendering-pixelated drop-shadow-md">
        {/* Ambient Glow */}
        <circle cx="14" cy="14" r="12" fill="#ef4444" opacity="0.15" />
        {/* Stone Slab Base (Isometric) */}
        <polygon points="14,11 24,16 14,22 4,17" fill="#71717a" />
        <polygon points="4,17 14,22 14,25 4,20" fill="#3f3f46" />
        <polygon points="14,22 24,16 24,19 14,25" fill="#27272a" />
        {/* Redstone Dust Circuit */}
        <line x1="8" y1="16.5" x2="20" y2="16.5" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,1" />
        {/* Redstone Torch Base */}
        <rect x="13" y="6" width="2" height="7" fill="#78350f" />
        {/* Redstone Torch Glowing Head */}
        <rect x="12" y="3" width="4" height="4" fill="#ef4444" />
        <rect x="13" y="4" width="2" height="2" fill="#fecaca" />
        {/* Floating Sparks */}
        <rect x="9" y="4" width="1.5" height="1.5" fill="#ef4444" />
        <rect x="18" y="5" width="1.5" height="1.5" fill="#f87171" />
      </svg>
    </div>
  );
}

// Crafting Table Icon
export function CraftingTableIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div className={`relative flex-shrink-0 inline-block ${className} select-none`}>
      <svg viewBox="0 0 16 16" width="100%" height="100%" className="rendering-pixelated drop-shadow-sm">
        <rect x="1" y="1" width="14" height="14" fill="#b07946" stroke="#4a2e18" strokeWidth="1" />
        <rect x="2" y="2" width="3" height="3" fill="#6d472c" />
        <rect x="6" y="2" width="3" height="3" fill="#d89f64" />
        <rect x="10" y="2" width="4" height="3" fill="#6d472c" />
        <rect x="2" y="6" width="3" height="4" fill="#d89f64" />
        <rect x="6" y="6" width="3" height="4" fill="#6d472c" />
        <rect x="10" y="6" width="4" height="4" fill="#d89f64" />
        <rect x="2" y="11" width="3" height="3" fill="#6d472c" />
        <rect x="6" y="11" width="3" height="3" fill="#d89f64" />
        <rect x="10" y="11" width="4" height="3" fill="#6d472c" />
        <rect x="3" y="7" width="1" height="2" fill="#2d55b3" />
        <rect x="12" y="7" width="1" height="2" fill="#c4936d" />
      </svg>
    </div>
  );
}

// Pickaxe Logo Icon
export function DiamondPickaxe({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="100%" height="100%" className={`${className} flex-shrink-0 rendering-pixelated`}>
      <rect x="4" y="2" width="2" height="2" fill="#55ffff" />
      <rect x="6" y="2" width="2" height="1" fill="#55ffff" />
      <rect x="8" y="2" width="2" height="1" fill="#55ffff" />
      <rect x="10" y="2" width="2" height="2" fill="#55ffff" />
      <rect x="12" y="4" width="2" height="2" fill="#22d3ee" />
      <rect x="2" y="4" width="2" height="2" fill="#22d3ee" />
      <rect x="7" y="5" width="2" height="2" fill="#854d0e" />
      <rect x="8" y="7" width="2" height="2" fill="#a16207" />
      <rect x="9" y="9" width="2" height="2" fill="#854d0e" />
      <rect x="10" y="11" width="2" height="2" fill="#a16207" />
      <rect x="11" y="13" width="2" height="2" fill="#713f12" />
    </svg>
  );
}

// Steve Head Avatar Icon
export function SteveAvatar({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`relative flex-shrink-0 ${className} select-none border-2 border-[#1e293b] rounded-sm overflow-hidden bg-[#c4936d]`}>
      <svg viewBox="0 0 8 8" width="100%" height="100%" className="rendering-pixelated">
        <rect x="0" y="0" width="8" height="2" fill="#4a2e18" />
        <rect x="0" y="2" width="1" height="2" fill="#4a2e18" />
        <rect x="7" y="2" width="1" height="2" fill="#4a2e18" />
        <rect x="1" y="2" width="6" height="4" fill="#c4936d" />
        <rect x="1" y="3" width="1" height="1" fill="#ffffff" />
        <rect x="2" y="3" width="1" height="1" fill="#2d55b3" />
        <rect x="5" y="3" width="1" height="1" fill="#2d55b3" />
        <rect x="6" y="3" width="1" height="1" fill="#ffffff" />
        <rect x="3" y="4" width="2" height="1" fill="#a87450" />
        <rect x="2" y="5" width="4" height="1" fill="#6d472c" />
        <rect x="0" y="6" width="8" height="2" fill="#c4936d" />
      </svg>
    </div>
  );
}

// Panoramic Minecraft Hero Landscape (Hills, Trees, Dirt/Grass Blocks)
export function HeroBackgroundLandscape() {
  return (
    <div className="absolute inset-x-0 bottom-0 pointer-events-none select-none overflow-hidden z-0">
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="w-full h-36 sm:h-44 md:h-48 rendering-pixelated"
      >
        <defs>
          {/* Distant Hills Gradient */}
          <linearGradient id="distantHills" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bfd7f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* 1. Distant Blue Mountain Peaks */}
        <polygon points="40,90 120,40 160,70 240,30 320,80 340,90" fill="url(#distantHills)" />
        <polygon points="220,30 240,30 260,45 235,45" fill="#ffffff" opacity="0.9" /> {/* Snow Cap */}
        <polygon points="105,40 120,40 135,52 110,52" fill="#ffffff" opacity="0.9" />

        <polygon points="1100,90 1180,35 1240,65 1320,25 1400,85 1440,90" fill="url(#distantHills)" />
        <polygon points="1305,25 1320,25 1335,38 1312,38" fill="#ffffff" opacity="0.9" /> {/* Snow Cap */}

        {/* 2. Midground Rolling Green Hills */}
        <path
          d="M 0,110 Q 200,95 450,115 Q 720,130 980,110 Q 1250,95 1440,112 L 1440,180 L 0,180 Z"
          fill="#a1cb85"
          opacity="0.4"
        />

        {/* 3. Midground Pixel Oak Trees */}
        {/* Left Trees behind Steve */}
        <g transform="translate(60, 55)">
          <rect x="9" y="18" width="4" height="14" fill="#6d472c" />
          <rect x="0" y="4" width="22" height="16" fill="#448032" rx="1" />
          <rect x="3" y="0" width="16" height="8" fill="#589c31" rx="1" />
          <rect x="6" y="2" width="6" height="4" fill="#71b54a" />
        </g>
        <g transform="translate(180, 70)">
          <rect x="6" y="14" width="3" height="12" fill="#6d472c" />
          <rect x="0" y="2" width="15" height="13" fill="#3a7029" rx="1" />
          <rect x="2" y="0" width="11" height="6" fill="#4ea033" rx="1" />
        </g>

        {/* Right Trees behind Sign */}
        <g transform="translate(1220, 52)">
          <rect x="9" y="18" width="4" height="16" fill="#6d472c" />
          <rect x="0" y="4" width="22" height="16" fill="#448032" rx="1" />
          <rect x="3" y="0" width="16" height="8" fill="#589c31" rx="1" />
          <rect x="5" y="2" width="6" height="4" fill="#71b54a" />
        </g>
        <g transform="translate(1330, 68)">
          <rect x="6" y="14" width="3" height="12" fill="#6d472c" />
          <rect x="0" y="2" width="15" height="13" fill="#3a7029" rx="1" />
          <rect x="2" y="0" width="11" height="6" fill="#4ea033" rx="1" />
        </g>

        {/* 4. Foreground Stepped Grass Blocks Terrain */}
        {/* Left Cliff under Steve */}
        <polygon points="0,115 160,115 180,130 260,130 290,150 0,150" fill="#589c31" />
        <rect x="0" y="123" width="160" height="2" fill="#447e24" />
        <rect x="180" y="137" width="80" height="2" fill="#447e24" />
        {/* Dirt Base */}
        <polygon points="0,130 160,130 180,145 290,165 290,180 0,180" fill="#866043" />
        <rect x="30" y="142" width="8" height="6" fill="#5c3f2b" />
        <rect x="90" y="145" width="10" height="7" fill="#5c3f2b" />
        <rect x="130" y="138" width="6" height="5" fill="#a47754" />

        {/* Center Low Plateau */}
        <path d="M 290,155 L 450,155 L 750,160 L 1050,155 L 1150,150 L 1150,180 L 290,180 Z" fill="#589c31" opacity="0.9" />
        <rect x="420" y="162" width="320" height="18" fill="#866043" />

        {/* Right Cliff under Developer Sign */}
        <polygon points="1150,140 1250,125 1440,125 1440,150 1150,150" fill="#589c31" />
        <rect x="1250" y="132" width="190" height="2" fill="#447e24" />
        <polygon points="1150,146 1250,133 1440,133 1440,180 1150,180" fill="#866043" />
        <rect x="1280" y="144" width="10" height="8" fill="#5c3f2b" />
        <rect x="1360" y="148" width="8" height="6" fill="#5c3f2b" />
        <rect x="1410" y="140" width="7" height="7" fill="#a47754" />

        {/* Pixel Flowers */}
        {/* Red Poppies */}
        <rect x="70" y="110" width="3" height="5" fill="#e11d48" />
        <rect x="71" y="115" width="1" height="3" fill="#15803d" />
        <rect x="1280" y="120" width="3" height="5" fill="#e11d48" />
        <rect x="1281" y="125" width="1" height="3" fill="#15803d" />
        {/* Yellow Dandelions */}
        <rect x="130" y="111" width="3" height="4" fill="#facc15" />
        <rect x="131" y="115" width="1" height="3" fill="#15803d" />
        <rect x="1340" y="121" width="3" height="4" fill="#facc15" />
        <rect x="1341" y="125" width="1" height="3" fill="#15803d" />
      </svg>
    </div>
  );
}

// Scenic Divider between Recipe Categories and Creative Inventory
export function MidSectionLandscape() {
  return (
    <div className="w-full h-16 sm:h-20 my-6 relative pointer-events-none select-none overflow-hidden">
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="w-full h-full rendering-pixelated opacity-80"
      >
        {/* Distant Hills */}
        <polygon points="50,40 120,20 180,36 300,16 420,38 450,45" fill="#bfd7f6" />
        <polygon points="850,45 920,22 1000,38 1080,18 1160,42" fill="#bfd7f6" />

        {/* Rolling Grassy Hills */}
        <path
          d="M 0,42 Q 250,28 550,40 Q 850,50 1200,36 L 1200,64 L 0,64 Z"
          fill="#86c36c"
          opacity="0.35"
        />

        {/* Small Pixel Pine & Oak Trees */}
        <g transform="translate(140, 26)">
          <rect x="4" y="8" width="2" height="6" fill="#6d472c" />
          <polygon points="5,0 0,8 10,8" fill="#3a7029" />
        </g>
        <g transform="translate(240, 24)">
          <rect x="4" y="8" width="2" height="6" fill="#6d472c" />
          <polygon points="5,0 0,8 10,8" fill="#4ea033" />
        </g>
        <g transform="translate(950, 26)">
          <rect x="4" y="8" width="2" height="6" fill="#6d472c" />
          <polygon points="5,0 0,8 10,8" fill="#3a7029" />
        </g>
        <g transform="translate(1040, 22)">
          <rect x="4" y="8" width="2" height="6" fill="#6d472c" />
          <polygon points="5,0 0,8 10,8" fill="#4ea033" />
        </g>
      </svg>
    </div>
  );
}

// Bottom Footer Terrain with Trees, Flowers & Grass Blocks
export function FooterLandscape() {
  return (
    <div className="w-full h-16 sm:h-20 relative pointer-events-none select-none overflow-hidden -mb-1">
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="w-full h-full rendering-pixelated"
      >
        {/* Stepped Grass Blocks */}
        <polygon points="0,32 180,32 240,40 500,40 540,36 820,36 880,28 1200,28 1200,64 0,64" fill="#589c31" />
        <rect x="0" y="38" width="180" height="2" fill="#447e24" />
        <rect x="880" y="34" width="320" height="2" fill="#447e24" />

        {/* Dirt Layer */}
        <polygon points="0,44 180,44 240,50 1200,42 1200,64 0,64" fill="#866043" />
        <rect x="50" y="50" width="8" height="4" fill="#5c3f2b" />
        <rect x="320" y="52" width="10" height="5" fill="#5c3f2b" />
        <rect x="740" y="48" width="8" height="4" fill="#5c3f2b" />
        <rect x="1050" y="46" width="10" height="5" fill="#a47754" />

        {/* Trees */}
        <g transform="translate(30, 8)">
          <rect x="4" y="14" width="3" height="12" fill="#6d472c" />
          <rect x="0" y="2" width="12" height="14" fill="#448032" rx="1" />
          <rect x="2" y="0" width="8" height="5" fill="#589c31" rx="1" />
        </g>
        <g transform="translate(1120, 6)">
          <rect x="4" y="12" width="3" height="12" fill="#6d472c" />
          <rect x="0" y="2" width="12" height="12" fill="#448032" rx="1" />
          <rect x="2" y="0" width="8" height="4" fill="#589c31" rx="1" />
        </g>

        {/* Flowers */}
        <rect x="90" y="28" width="3" height="4" fill="#e11d48" />
        <rect x="140" y="27" width="3" height="4" fill="#facc15" />
        <rect x="940" y="23" width="3" height="4" fill="#a855f7" />
        <rect x="990" y="24" width="3" height="4" fill="#e11d48" />
      </svg>
    </div>
  );
}
