import Link from "next/link";
import { ArrowLeft, ScrollText, Pickaxe, Sparkles, Hammer, Wrench } from "lucide-react";
import { FooterLandscape } from "@/components/minecraft/PixelArt";

// Dummy Patch Notes Data
const patchNotes = [
  {
    version: "v2.0.0",
    date: "September 11, 2026",
    title: "The Redstone Update",
    changes: [
      { type: "Added", text: "Completely overhauled the UI with a gamified Minecraft-inspired design system." },
      { type: "Added", text: "Contextual Bento Box grid for Recipe Categories on the homepage." },
      { type: "Added", text: "Interactive XP Progress Bar for tracking component checklist completion." },
      { type: "Added", text: "'Empty Bucket' feature to reset component progress." }
    ]
  },
  {
    version: "v1.1.0",
    date: "August 24, 2026",
    title: "The Creative Inventory",
    changes: [
      { type: "Added", text: "New checklist recipes: Table, Menu, Toggle, and Notifications." },
      { type: "Fixed", text: "Resolved layout shift issues on mobile viewports within the grid." },
      { type: "Changed", text: "Improved color contrast across the board for strict WCAG a11y compliance." }
    ]
  },
  {
    version: "v1.0.0",
    date: "July 15, 2026",
    title: "Initial Spawn",
    changes: [
      { type: "Added", text: "Core checklists available: Button, Input, and Modal." },
      { type: "Added", text: "Client-side state persistence using localStorage to save crafting progress." }
    ]
  }
];

const getTypeStyles = (type: string) => {
  switch(type) {
    case "Added": 
      return "text-[#059669] bg-[#d1fae5] border-[#6ee7b7] before:content-['+']";
    case "Fixed": 
      return "text-[#2563eb] bg-[#dbeafe] border-[#93c5fd] before:content-['✓']";
    case "Changed": 
      return "text-[#d97706] bg-[#fef3c7] border-[#fde047] before:content-['~']";
    default: 
      return "text-slate-600 bg-slate-100 border-slate-300";
  }
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-[#edf5fe] text-[#1e293b] font-pixel selection:bg-[#3b82f6] selection:text-white relative flex flex-col">
      
      {/* Background Pixel Clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60 z-0">
        <div className="absolute top-10 left-[15%] w-40 h-10 bg-white/70 rounded-full blur-[0.5px] animate-cloud" />
        <div className="absolute top-24 right-[20%] w-56 h-12 bg-white/60 rounded-full blur-[0.5px] animate-cloud" style={{ animationDelay: "-4s" }} />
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
        
        {/* Notice Board Frame */}
        <div className="mc-wood-board p-4 sm:p-6 rounded-xl shadow-xl mt-4">
          
          {/* Parchment Paper Inner */}
          <div className="bg-[#fffbeb] border-2 border-[#fcd34d] p-6 sm:p-10 rounded-sm shadow-inner relative">
            
            {/* Header */}
            <div className="text-center mb-10 border-b-2 border-dashed border-[#fcd34d] pb-8">
              <div className="inline-flex items-center justify-center gap-3 mb-2">
                <ScrollText className="w-8 h-8 text-[#d97706]" />
                <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-[#78350f]">
                  Patch Notes
                </h1>
                <ScrollText className="w-8 h-8 text-[#d97706]" />
              </div>
              <p className="text-[#92400e] text-sm sm:text-base font-medium">
                Chronicles of updates, bug fixes, and new recipes.
              </p>
            </div>

            {/* Version History List */}
            <div className="space-y-12">
              {patchNotes.map((note, index) => (
                <div key={note.version} className="relative">
                  
                  {/* Timeline Connector Line */}
                  {index !== patchNotes.length - 1 && (
                    <div className="absolute left-4 top-14 bottom-[-3rem] w-1 bg-[#fde047] rounded-full hidden sm:block" />
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                    
                    {/* Version Badge & Date */}
                    <div className="sm:w-40 shrink-0 relative z-10 flex flex-col items-start">
                      <div className="mc-btn-yellow px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm mb-2 inline-flex items-center gap-1.5">
                        <Pickaxe className="w-4 h-4" /> {note.version}
                      </div>
                      <span className="text-xs font-bold text-[#b45309] pl-1">
                        {note.date}
                      </span>
                    </div>

                    {/* Changes Content */}
                    <div className="flex-1 bg-white border-2 border-[#fde047] p-5 rounded-xl shadow-sm relative">
                      <h3 className="text-xl font-bold text-[#78350f] mb-4 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[#f59e0b]" /> 
                        {note.title}
                      </h3>
                      
                      <ul className="space-y-3">
                        {note.changes.map((change, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider shrink-0 mt-0.5 flex items-center gap-1 ${getTypeStyles(change.type)}`}>
                              {change.type}
                            </span>
                            <span className="text-sm font-medium text-[#451a03] leading-relaxed">
                              {change.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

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