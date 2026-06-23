import React, { useState } from "react";
import { SchoolProvider, useSchool } from "./context/SchoolContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { NoticeBoard } from "./components/NoticeBoard";
import { AboutUs } from "./components/AboutUs";
import { EventsGallery } from "./components/EventsGallery";
import { ResultChecker } from "./components/ResultChecker";
import { ContactUs } from "./components/ContactUs";
import { AdminDesk } from "./components/AdminDesk";
import { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "motion/react";
import { 
  GraduationCap, Phone, MapPin, Mail, ArrowUpRight, ShieldCheck, Github 
} from "lucide-react";

function MainContent() {
  const { settings, isAdmin, logout } = useSchool();
  const [view, setView] = useState("home");

  // Foot Navigation Click helpers
  const handleFootNav = (viewId: string) => {
    setView(viewId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderActiveView = () => {
    switch (view) {
      case "about":
        return <AboutUs />;
      case "notices":
        return <NoticeBoard />;
      case "events":
        return <EventsGallery />;
      case "results":
        return <ResultChecker />;
      case "contact":
        return <ContactUs />;
      case "admin":
        return isAdmin ? <AdminDesk /> : <Hero setView={setView} />;
      default:
        return (
          <>
            <Hero setView={setView} />
            <div className="bg-white py-12 border-t border-slate-200">
              <div className="max-w-7xl mx-auto px-6">
                <NoticeBoard />
              </div>
            </div>
            <div className="bg-slate-50 border-t border-slate-200">
              <AboutUs />
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      
      {/* Upper Navigation Header bar */}
      <Header currentView={view} setView={setView} />

      {/* Main viewport with Framer Motion entry transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER BAR: STately British Collegiate aesthetic */}
      <footer id="main-footer" className="bg-[#0b1a14] border-t-4 border-[#d4af37] text-slate-300 py-12 md:py-16 text-left">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-10 border-b border-emerald-950">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="bg-[#d4af37] text-[#0e3b2b] p-2 rounded-full">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-black tracking-tight text-[#f4eedb] leading-tight">YOSU INTERNATIONAL SCHOOL</h3>
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37]">Deolai, Swat Pakistan</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              Yosu International is Deolai's elite center of bilingual learning, integrating state-of-the-art STEM curricula and British National Textbook guidelines to mould scholars of moral character.
            </p>
            <div className="pt-2 text-xs font-mono text-[#d4af37]/80 flex items-center">
              <span className="w-2 h-2 bg-[#d4af37] rounded-full mr-2"></span>
              <span>Pearson Edexcel Center No: 91404</span>
            </div>
          </div>

          {/* Nav Links Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold text-white tracking-wide uppercase">Core Portals</h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: "home", label: "Executive Home" },
                { id: "about", label: "Heritage & Vision" },
                { id: "notices", label: "Bulletins & Diaries" },
                { id: "events", label: "Life & Activities" },
                { id: "results", label: "Transcript Check Portal" },
                { id: "contact", label: "Contact Coordinates" },
              ].map((link) => (
                <li key={link.id}>
                  <button 
                    onClick={() => handleFootNav(link.id)}
                    className="hover:text-[#d4af37] transition-all flex items-center py-0.5 cursor-pointer"
                  >
                    <span className="mr-1.5 text-[#d4af37]">›</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-white tracking-wide uppercase">Contact coordinates</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span className="font-mono text-slate-400 leading-relaxed">
                  {settings.address}
                </span>
              </li>
              <li>
                <a href={`tel:${settings.telephone}`} className="flex items-center space-x-2 hover:text-[#d4af37] transition-colors font-mono">
                  <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>{settings.telephone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="flex items-center space-x-2 hover:text-[#d4af37] transition-colors">
                  <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span className="font-mono">{settings.email}</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Foot Lower Ribbon */}
        <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 font-mono gap-4">
          <p>© {new Date().getFullYear()} Yosu International School. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span>Powered by National STEM Trust Pakistan</span>
            <span>•</span>
            <button 
              onClick={() => handleFootNav("admin")}
              className="text-[#d4af37] hover:underline hover:text-white transition-all flex items-center space-x-1"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Executive Auth Gate</span>
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <SchoolProvider>
      <MainContent />
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: "#fff",
            color: "#0e3b2b",
            fontSize: "12px",
            fontWeight: "600",
            borderRadius: "12px",
            border: "1px solid rgba(212,175,55,0.35)",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff"
            }
          },
          error: {
            iconTheme: {
              primary: "#f43f5e",
              secondary: "#fff"
            }
          }
        }}
      />
    </SchoolProvider>
  );
}
