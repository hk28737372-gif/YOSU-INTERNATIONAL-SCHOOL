import React from "react";
import { useSchool } from "../context/SchoolContext";
import { Users, Microscope, BookOpen, GraduationCap, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  setView: (view: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ setView }) => {
  const { settings } = useSchool();

  // Stately Stats representing the institute
  const statsList = [
    { 
      id: "stat-students", 
      icon: Users, 
      count: "500+", 
      label: "Enrolled Learners", 
      desc: "Montessori to Grade 10" 
    },
    { 
      id: "stat-teachers", 
      icon: GraduationCap, 
      count: "35+", 
      label: "Certified Faculty", 
      desc: "British curriculum experts" 
    },
    { 
      id: "stat-labs", 
      icon: Microscope, 
      count: "3 Active", 
      label: "STEM & Science Labs", 
      desc: "Modern hands-on coding" 
    },
    { 
      id: "stat-books", 
      icon: BookOpen, 
      count: "10,000+", 
      label: "Library Volumes", 
      desc: "Vast literacy resource" 
    },
  ];

  return (
    <section id="hero-section" className="relative bg-[#071912] overflow-hidden">
      
      {/* Visual Backdrops / Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-15">
        <img 
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1600" 
          alt="Yosu Campus Heritage Backdrop" 
          className="w-full h-full object-cover filter brightness-50 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-transparent to-transparent"></div>
      </div>

      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full blur-3xl z-0 -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-yellow-500/5 rounded-full blur-3xl z-0 translate-y-1/3 -translate-x-1/3"></div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left column: Mission & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-[#d4af37]/10 border border-[#d4af37]/40 text-[#d4af37] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase font-mono shadow-inner"
          >
            <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-ping"></span>
            <span>Admissions Open for Session 2026 - 2027</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-[#f4eedb] leading-tight tracking-tight"
          >
            {settings.heroTitle}
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl font-mono"
          >
            {settings.heroSubtitle}
          </motion.p>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-lg border-l-4 border-[#d4af37] pl-4"
          >
            {settings.curriculum}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => setView("contact")}
              className="bg-[#d4af37] text-[#0e3b2b] px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-2 hover:bg-[#c6a02b] hover:scale-[1.02] shadow-lg transition-all"
            >
              <span>Apply Online</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("about")}
              className="bg-transparent border border-slate-400 hover:border-[#d4af37] hover:text-[#d4af37] px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all text-slate-200"
            >
              Learn More
            </button>
            <button
              onClick={() => setView("results")}
              className="bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 hover:bg-[#d4af37]/25"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Result Checker</span>
            </button>
          </motion.div>
        </div>

        {/* Right column: Graphic photo layout */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main frame block */}
          <div className="relative z-10 rounded-2xl overflow-hidden border-4 border-[#d4af37]/40 shadow-2xl skew-y-1">
            <img 
              src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800" 
              alt="Yosu Active Computer Lab" 
              className="w-full h-80 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <div>
                <p className="text-[10px] font-mono text-[#d4af37] uppercase tracking-wider">Avenue of Science & Technology</p>
                <h4 className="font-serif text-lg text-white font-bold">Cutting-edge Interactive STEM Robotics</h4>
              </div>
            </div>
          </div>

          {/* Underlay gold pattern framing */}
          <div className="absolute -inset-2 bg-gradient-to-br from-[#d4af37]/30 to-emerald-500/20 rounded-2xl blur-md -z-10 group-hover:blur-xl transition-all"></div>
        </motion.div>
      </div>

      {/* Stats Counter Row */}
      <div id="stats-ribbon" className="bg-[#0c2f22] py-8 border-y border-[#d4af37]/30 mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {statsList.map((st) => (
            <motion.div 
              key={st.id}
              whileHover={{ y: -4 }}
              className="p-4 rounded-xl hover:bg-emerald-950/40 transition-all border border-transparent hover:border-[#d4af37]/20"
            >
              <div className="flex justify-center mb-2">
                <st.icon className="w-7 h-7 text-[#d4af37] stroke-[1.5]" />
              </div>
              <h3 className="font-serif text-2xl md:text-3.5xl font-black text-[#f4eedb] tracking-tight">{st.count}</h3>
              <p className="text-xs text-[#d4af37] font-semibold uppercase tracking-wider mt-1">{st.label}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{st.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
