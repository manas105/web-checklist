"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Check, 
  Sparkles, 
  BookOpen, 
  Code, 
  ChevronDown, 
  ChevronUp,
  RotateCcw 
} from "lucide-react";

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  why?: string;
  example?: string;
}

interface ChecklistSection {
  title: string;
  items: ChecklistItem[];
}

interface ChecklistData {
  slug: string;
  title: string;
  description: string;
  sections: ChecklistSection[];
}

export default function ChecklistClient({ data }: { data: ChecklistData }) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  const totalItems = data.sections.reduce((acc, section) => acc + section.items.length, 0);
  const completedItems = Object.values(checkedItems).filter(Boolean).length;
  const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  useEffect(() => {
    const saved = localStorage.getItem(`checklist-${data.slug}`);
    if (saved) setCheckedItems(JSON.parse(saved));
    setMounted(true);
  }, [data.slug]);

  const toggleItem = (id: string) => {
    const nextState = { ...checkedItems, [id]: !checkedItems[id] };
    setCheckedItems(nextState);
    localStorage.setItem(`checklist-${data.slug}`, JSON.stringify(nextState));
  };

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // --- NEW: Reset Progress Function ---
  const handleReset = () => {
    if (window.confirm("Empty your crafting bucket? This will reset all progress for this recipe.")) {
      setCheckedItems({});
      localStorage.removeItem(`checklist-${data.slug}`);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#edf5fe] text-[#1e293b] font-pixel selection:bg-[#3b82f6] selection:text-white pb-24 relative">
      {/* Top Navigation */}
      <nav className="mx-auto w-full max-w-4xl px-4 py-6 relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#cbd5e1] border-b-4 hover:border-b-2 hover:translate-y-[2px] rounded-lg text-sm font-bold text-[#475569] transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> 
          Back to Inventory
        </Link>
      </nav>

      <main className="mx-auto max-w-4xl px-4 relative z-10">
        {/* Header Section (Chest / Recipe Info) */}
        <header className="mb-10 bg-white border-4 border-[#cbd5e1] rounded-xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-2 bg-[#94a3b8]" />
          <div className="absolute top-0 right-0 w-2 h-2 bg-[#94a3b8]" />
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-[#94a3b8]" />
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#94a3b8]" />

          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#eef6ff] border border-[#bfdbfe] text-[#2563eb] text-xs font-bold mb-3">
                <BookOpen className="w-3.5 h-3.5" /> Component Recipe
              </span>
              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0f172a] mb-2 drop-shadow-sm">
                {data.title}
              </h1>
              <p className="text-sm sm:text-base text-[#64748b] font-medium max-w-2xl">
                {data.description}
              </p>
            </div>
          </div>
        </header>

        {/* Glassmorphism XP Progress Bar */}
        <div className="sticky top-4 z-50 mb-12 bg-white/40 backdrop-blur-xl border border-white/60 p-4 sm:p-5 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]">
          <div className="flex justify-between items-end mb-3">
            <div className="flex items-center gap-3">
              <span className="text-[#334155] text-xs font-bold uppercase tracking-wider">Crafting Progress</span>
              
              {/* --- NEW: Empty Bucket / Reset Button --- */}
              {completedItems > 0 && (
                <button 
                  onClick={handleReset}
                  className="group flex items-center gap-1.5 px-2 py-1 bg-[#fee2e2] hover:bg-[#fca5a5] border border-[#f87171] rounded-md transition-colors shadow-sm"
                  title="Reset Progress"
                >
                  <RotateCcw className="w-3 h-3 text-[#ef4444] group-hover:-rotate-180 transition-transform duration-500" />
                  <span className="text-[10px] font-bold text-[#b91c1c] uppercase tracking-wide">Empty Bucket</span>
                </button>
              )}
            </div>

            <span className="text-[#059669] text-xl font-black drop-shadow-sm">
              Level {progress}
            </span>
          </div>
          
          <div className="relative w-full h-4 bg-white/50 border border-white/80 rounded-full p-[2px] shadow-inner overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#34d399] to-[#10b981] rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(16,185,129,0.4)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-center mt-2">
             <span className="text-[#475569] text-[10px] font-bold">{completedItems} / {totalItems} Blocks Placed</span>
          </div>
        </div>

        {/* Checklist Sections */}
        <div className="space-y-10">
          {data.sections.map((section, idx) => (
            <section key={idx} className="relative">
              {/* Wooden Section Header */}
              <div className="mc-wood-board px-4 py-2 rounded-t-lg border-b-0 inline-block relative z-10 mb-[-4px] ml-4">
                <h2 className="text-lg font-black text-[#f8fafc] drop-shadow-[1.5px_1.5px_0_rgba(0,0,0,0.8)] tracking-wide">
                  {section.title}
                </h2>
              </div>

              {/* Stone Block Container for Items */}
              <div className="bg-[#f1f5f9] border-4 border-[#cbd5e1] border-b-[#94a3b8] border-r-[#94a3b8] rounded-xl p-4 sm:p-5 shadow-sm space-y-3 relative z-0">
                {section.items.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  const isExpanded = !!expandedItems[item.id];

                  return (
                    <div 
                      key={item.id} 
                      className={`group rounded-lg border-2 transition-all duration-200 ${
                        isChecked 
                          ? 'bg-[#ecfdf5] border-[#6ee7b7]' 
                          : 'bg-white border-[#e2e8f0] hover:border-[#94a3b8]'
                      }`}
                    >
                      <div className="flex items-start gap-3 p-3 sm:p-4">
                        <button 
                          onClick={() => toggleItem(item.id)}
                          className={`mt-0.5 w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-sm border-[3px] transition-colors ${
                            isChecked 
                              ? 'bg-[#10b981] border-[#047857] border-t-[#34d399] border-l-[#34d399]' 
                              : 'bg-[#e2e8f0] border-[#94a3b8] border-t-[#cbd5e1] border-l-[#cbd5e1] hover:bg-[#cbd5e1]'
                          }`}
                        >
                          {isChecked && <Check className="w-4 h-4 text-white drop-shadow-md" strokeWidth={4} />}
                        </button>

                        <div className="flex-1 min-w-0">
                          <div 
                            className="flex items-center justify-between cursor-pointer select-none"
                            onClick={() => toggleExpand(item.id)}
                          >
                            <label className={`text-base font-bold cursor-pointer transition-colors ${
                              isChecked ? 'text-[#64748b] line-through decoration-2' : 'text-[#0f172a]'
                            }`}>
                              {item.title}
                            </label>
                            <button className="text-[#94a3b8] hover:text-[#0f172a] p-1">
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                          </div>

                          <p className={`text-sm mt-1 transition-colors ${isChecked ? 'text-[#94a3b8]' : 'text-[#475569]'}`}>
                            {item.description}
                          </p>

                          {isExpanded && (item.why || item.example) && (
                            <div className="mt-4 space-y-4 pt-4 border-t-2 border-dashed border-[#cbd5e1]">
                              {item.why && (
                                <div className="bg-[#fffbeb] border-2 border-[#fde047] rounded-lg p-3">
                                  <strong className="flex items-center gap-1.5 text-xs font-black text-[#b45309] uppercase tracking-wider mb-1.5">
                                    <Sparkles className="w-3.5 h-3.5" /> Lore (Why it matters)
                                  </strong>
                                  <p className="text-sm font-medium text-[#78350f] leading-relaxed">
                                    {item.why}
                                  </p>
                                </div>
                              )}
                              
                              {item.example && (
                                <div className="bg-[#1e293b] border-2 border-[#0f172a] rounded-lg p-3">
                                  <strong className="flex items-center gap-1.5 text-xs font-black text-[#93c5fd] uppercase tracking-wider mb-2">
                                    <Code className="w-3.5 h-3.5" /> Enchantment / Command
                                  </strong>
                                  <code className="block w-full overflow-x-auto text-xs font-mono text-[#e2e8f0] bg-[#0f172a] p-2 rounded border border-[#334155]">
                                    {item.example}
                                  </code>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}  