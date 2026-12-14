import Link from "next/link";
import { ArrowLeft, Github, Pickaxe, Hammer, Palette, Map } from "lucide-react";
import { FooterLandscape } from "@/components/minecraft/PixelArt";

const bounties = [
  {
    icon: Pickaxe,
    title: "Mine New Data",
    description: "Create new checklist recipes for complex components like Date Pickers, Carousels, or Accordions.",
    color: "text-[#3b82f6]",
    bg: "bg-[#eff6ff]"
  },
  {
    icon: Hammer,
    title: "Fix Broken Blocks",
    description: "Spot an issue in an existing checklist? Submit a PR to patch bugs, fix typos, or improve a11y guidelines.",
    color: "text-[#ef4444]",
    bg: "bg-[#fef2f2]"
  },
  {
    icon: Palette,
    title: "Pixel Art & Design",
    description: "Help expand our visual system! We always need more isometric screen mockups and custom UI icons.",
    color: "text-[#a855f7]",
    bg: "bg-[#faf5ff]"
  }
];

export default function ContributePage() {
  return (
    <div className="min-h-screen bg-[#edf5fe] text-[#1e293b] font-pixel selection:bg-[#3b82f6] selection:text-white relative flex flex-col">
      
      {/* Background Pixel Clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60 z-0">
        <div className="absolute top-12 right-[15%] w-48 h-12 bg-white/70 rounded-full blur-[0.5px] animate-cloud" />
      </div>

      {/* Top Navigation */}
      <nav className="mx-auto w-full max-w-4xl px-4 py-6 relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#cbd5e1] border-b-4 hover:border-b-2 hover:translate-y-[2px] rounded-lg text-sm font-bold text-[#475569] transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> 
          Back to Spawn
        </Link>
      </nav>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-3xl px-4 relative z-10 flex-1 pb-20">
        
        {/* Job Board Header */}
        <div className="text-center mt-4 mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-2">
            <Map className="w-8 h-8 text-[#0f172a]" />
            <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#0f172a] mc-hero-title">
              Job Board
            </h1>
          </div>
          <p className="text-[#475569] text-sm sm:text-base font-medium max-w-lg mx-auto">
            ShipCheck is built by the community. Grab your tools and help us map out the ultimate UI/UX inventory.
          </p>
        </div>

        {/* Bounties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {bounties.map((bounty, i) => {
            const Icon = bounty.icon;
            return (
              <div key={i} className="bg-white border-4 border-[#cbd5e1] border-b-[#94a3b8] border-r-[#94a3b8] p-5 rounded-xl shadow-sm hover:-translate-y-1 transition-transform group">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-inner ${bounty.bg} ${bounty.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#0f172a] mb-2">{bounty.title}</h3>
                <p className="text-xs text-[#64748b] leading-relaxed">{bounty.description}</p>
              </div>
            );
          })}
        </div>

        {/* GitHub Call to Action */}
        <div className="mc-wood-board p-8 rounded-2xl text-center shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-black text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)] mb-3">
              Ready to Craft?
            </h2>
            <p className="text-[#fef3c7] text-sm font-medium mb-6 max-w-md mx-auto drop-shadow-sm">
              Head over to our GitHub repository to read the contribution guidelines, fork the project, and submit your first PR.
            </p>
            <Link 
              href="https://github.com" 
              target="_blank"
              className="mc-btn-white inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold shadow-md"
            >
              <Github className="w-5 h-5" />
              View on GitHub
            </Link>
          </div>
        </div>

      </main>

      {/* Scenic Footer */}
      <div className="mt-auto pointer-events-none">
        <FooterLandscape />
      </div>
    </div>
  );
}