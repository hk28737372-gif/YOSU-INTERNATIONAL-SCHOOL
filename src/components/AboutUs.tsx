import React from "react";
import { useSchool } from "../context/SchoolContext";
import { Award, Compass, School, Check, Milestone, User } from "lucide-react";
import { motion } from "motion/react";

export const AboutUs: React.FC = () => {
  const { settings } = useSchool();

  const corePillars = [
    {
      title: "STEM Innovation & AI Era",
      desc: "Our tactile laboratories invite children to touch, prototype and script computer software, building early robotics mastery.",
      icon: Award
    },
    {
      title: "Pearson Edexcel Curricula",
      desc: "Rigorous international English-medium textbooks paired with global examinations testing analytical logic.",
      icon: Compass
    },
    {
      title: "Athletic & Cultural Supremacy",
      desc: "Active participation in Swat District gymnastics, football campaigns, bilingual debates and exhibitions.",
      icon: School
    },
  ];

  return (
    <div id="about-view" className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* SECTION 1: STAMP & THEME INTRO */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[#d4af37] text-xs font-bold uppercase tracking-widest font-mono">Our Educational Heritage</span>
          <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-1 leading-tight">
            Academic Eminence in Swat Valley
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-3.5">
            Since established, Yosu International School has been Deolai Swat's premier seat of knowledge, blending scientific inquiry with traditional character building.
          </p>
        </div>

        {/* SECTION 2: FOUNDER'S MESSAGE WITH ENHANCED DESK MOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-slate-200">
          <div className="lg:col-span-4 relative group">
            <div className="rounded-2xl overflow-hidden border-4 border-[#0e3b2b] shadow-xl relative aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
                alt="Yosu Director & Founder Desk" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply"></div>
            </div>
            {/* Stately label */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#0e3b2b] text-white px-4 py-1.5 rounded-full text-[10px] font-mono tracking-widest uppercase border border-[#d4af37] shrink-0 shadow-lg whitespace-nowrap">
              Administrative Desk
            </div>
          </div>

          <div className="lg:col-span-8 text-left space-y-4">
            <div className="inline-flex items-center space-x-1 text-[#d4af37]">
              <User className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider font-mono">Founder & Principal's message</span>
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-bold text-slate-900 leading-snug">
              Nurturing Ethical Scholars for a Complex World
            </h3>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed italic border-l-4 border-[#d4af37] pl-4 py-1">
              "At Yosu, our pupils are not empty vessels to be filled with dates and formulas; they are torches to be lit. We provide a space where STEM tools meet moral principles, producing confident digital citizens who remember their ancestral foundations."
            </p>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-mono">
              {settings.founderMessage}
            </p>
            <div className="pt-2">
              <p className="font-serif text-sm font-bold text-[#0e3b2b]">Al-Haj Professor Muhammad Ali</p>
              <p className="text-[10px] text-slate-400 font-mono">Founder & Managing Director, Yosu International School Deolai Swat</p>
            </div>
          </div>
        </div>

        {/* SECTION 3: CORE MISSION & VISION BLOCK */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {/* Mission */}
          <div className="bg-[#0e3b2b] text-[#f4eedb] rounded-2xl p-8 shadow-xl border border-[#d4af37]/30 space-y-4 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 translate-y-1/4 translate-x-1/4 opacity-5">
              <Compass className="w-64 h-64" />
            </div>
            <div className="w-10 h-10 bg-[#d4af37]/20 rounded-lg flex items-center justify-center text-[#d4af37] border border-[#d4af37]/30">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold">Our Global Academic Mission</h4>
            <p className="text-[#f4eedb]/80 text-xs md:text-sm leading-relaxed">
              To deliver an unparalleled standard of education utilizing modern bilingual pedagogy, robust STEM equipment, and custom worksheets designed directly in compliance with Pearson Edexcel benchmarks.
            </p>
            <ul className="space-y-1 text-xs text-[#f4eedb]/90 font-mono">
              <li className="flex items-center"><Check className="w-3.5 h-3.5 mr-2 text-[#d4af37]" /> Complete English-medium delivery</li>
              <li className="flex items-center"><Check className="w-3.5 h-3.5 mr-2 text-[#d4af37]" /> Islamic & cultural character grooming</li>
              <li className="flex items-center"><Check className="w-3.5 h-3.5 mr-2 text-[#d4af37]" /> Advanced robotic microcontroller kits</li>
            </ul>
          </div>

          {/* Vision */}
          <div className="bg-white text-slate-800 rounded-2xl p-8 shadow-xl border border-slate-200 space-y-4 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 translate-y-1/4 translate-x-1/4 opacity-5 text-teal-800">
              <School className="w-64 h-64" />
            </div>
            <div className="w-10 h-10 bg-[#0e3b2b]/10 rounded-lg flex items-center justify-center text-[#0e3b2b]">
              <School className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-slate-900">Institue's Swat Vision</h4>
            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
              {settings.vision}
            </p>
            <ul className="space-y-1 text-xs text-slate-500 font-mono">
              <li className="flex items-center"><Check className="w-3.5 h-3.5 mr-2 text-teal-700" /> Digital classrooms with visual boards</li>
              <li className="flex items-center"><Check className="w-3.5 h-3.5 mr-2 text-teal-700" /> Professional district debates champions</li>
              <li className="flex items-center"><Check className="w-3.5 h-3.5 mr-2 text-teal-700" /> Parent performance tracking portal</li>
            </ul>
          </div>
        </div>

        {/* SECTION 4: EDUCATIONAL PILLARS */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="font-serif text-xl md:text-2.5xl font-extrabold text-slate-900">Core Curricular Pillars</h3>
            <p className="text-slate-400 text-[11px] font-mono mt-1">What places Yosu school ahead among global academies in Pakistan</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {corePillars.map((pillar, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow hover:shadow-lg transition-all text-left space-y-3"
              >
                <div className="w-10 h-10 bg-[#0e3b2b]/5 text-[#0e3b2b] rounded-lg flex items-center justify-center">
                  <pillar.icon className="w-5 h-5 text-[#0e3b2b]" />
                </div>
                <h4 className="font-serif text-base font-bold text-slate-900">{pillar.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 5: HISTORICAL MILESTONES (BENTO-GRID / PROGRESSIVE TIME TRAIL) */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-slate-200 space-y-8">
          <div className="text-center max-w-sm mx-auto">
            <div className="inline-flex items-center space-x-1.5 text-xs text-[#d4af37] font-semibold font-mono uppercase tracking-wider">
              <Milestone className="w-4 h-4" />
              <span>Yosu Growth Trail</span>
            </div>
            <h3 className="font-serif text-xl md:text-2.5xl font-bold mt-1">Historic Valleys of Milestones</h3>
          </div>

          <div id="milestones-timeline" className="relative border-l-2 border-slate-200 ml-4 md:ml-32 space-y-10 py-4 text-left">
            {settings.milestones.map((ms, index) => (
              <div key={index} className="relative pl-6 md:pl-8 group">
                <span className="absolute -left-2.5 top-1.5 bg-white border-2 border-[#000] group-hover:border-[#d4af37] w-4.5 h-4.5 rounded-full transition-colors flex items-center justify-center z-10 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-emerald-800 rounded-full"></span>
                </span>
                
                {/* Year tag floating to left on desktop */}
                <div className="hidden md:block absolute right-full mr-8 top-1 bg-teal-50 border border-teal-200 text-[#0e3b2b] px-3 py-1 rounded text-xs font-mono font-bold uppercase tracking-wider">
                  Academic Year {ms.year}
                </div>

                {/* Content Box */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 group-hover:bg-teal-50/20 group-hover:border-teal-100 transition-all duration-300 shadow-sm">
                  <span className="inline-block md:hidden bg-teal-50 border border-teal-200 text-[#0e3b2b] px-2 py-0.5 rounded text-[10px] font-mono font-bold mb-2">
                    Year {ms.year}
                  </span>
                  <h4 className="font-serif text-sm md:text-base font-bold text-slate-900 group-hover:text-[#0e3b2b] transition-colors">{ms.title}</h4>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">{ms.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
