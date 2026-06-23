import React, { useState } from "react";
import { useSchool } from "../context/SchoolContext";
import { 
  Menu, X, Lock, LogOut, GraduationCap, ShieldCheck, KeyRound, Phone, MapPin 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const { settings, isAdmin, logout, loginWithGoogle, verifyPasscode, isPasscodeAdmin } = useSchool();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [passcode, setPasscode] = useState("");

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPasscode(passcode)) {
      setShowAdminModal(false);
      setPasscode("");
      setView("admin");
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "notices", label: "Bulletins" },
    { id: "events", label: "Events Gallery" },
    { id: "results", label: "Result Checker" },
    { id: "contact", label: "Contact Us" }
  ];

  const handleNavClick = (id: string) => {
    setView(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Upper Info Strip */}
      <div id="info-strip" className="bg-[#0b1c15] text-white py-2 px-6 flex flex-wrap justify-between items-center text-xs border-b border-yellow-500/20">
        <div className="flex items-center space-x-6">
          <a href={`tel:${settings.telephone}`} className="flex items-center hover:text-[#d4af37] transition-all">
            <Phone className="w-3.5 h-3.5 mr-1.5 text-[#d4af37]" />
            <span className="font-mono">{settings.telephone}</span>
          </a>
          <span className="hidden md:flex items-center text-slate-300">
            <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#d4af37]" />
            <span className="truncate max-w-sm">{settings.address}</span>
          </span>
        </div>
        <div className="flex items-center space-x-4 mt-1 sm:mt-0">
          <span className="bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-500/30 text-[10px] text-emerald-300 font-mono tracking-wider animate-pulse flex items-center">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5"></span>
            Admissions Open 2026-27
          </span>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <header id="main-header" className="sticky top-0 z-40 bg-[#0e3b2b]/95 backdrop-blur-md shadow-lg border-b border-[#d4af37]/30 text-white transition-all">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex justify-between items-center">
          
          {/* Brand Logo & Name */}
          <div 
            id="brand-logo-combo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <div className="bg-[#d4af37] text-[#0e3b2b] p-2.5 rounded-full shadow-md group-hover:scale-105 transition-all">
              <GraduationCap className="w-7 h-7 stroke-[1.8]" />
            </div>
            <div>
              <h1 className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#f4eedb] leading-tight group-hover:text-[#d4af37] transition-colors">
                YOSU
              </h1>
              <p className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-[#d4af37]/80">
                International School d.yosu.edu.pk
              </p>
            </div>
          </div>

          {/* Desktop Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1.5">
            {navItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-md text-[13px] font-medium tracking-wide transition-all ${
                    active 
                      ? "bg-[#d4af37] text-[#0e3b2b] font-semibold shadow-md" 
                      : "text-slate-200 hover:bg-[#d4af37]/10 hover:text-[#d4af37]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="h-6 w-[1px] bg-[#d4af37]/30 mx-2"></div>

            {isAdmin ? (
              <div className="flex items-center space-x-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-lg px-2 py-1">
                <button 
                  onClick={() => handleNavClick("admin")}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-medium tracking-wide transition-all ${
                    currentView === "admin" ? "text-[#d4af37]" : "text-white hover:text-[#d4af37]"
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                  <span>Admin Hub</span>
                </button>
                <button 
                  onClick={logout}
                  className="p-1.5 hover:text-red-400 text-slate-300 transition-colors"
                  title="Logout Administrator"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAdminModal(true)}
                className="flex items-center space-x-1.5 bg-[#d4af37] text-[#0e3b2b] px-4 py-2 rounded-md text-xs font-semibold hover:bg-[#c29c29] transition-all"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Login</span>
              </button>
            )}
          </nav>

          {/* Mobile Menu Actions */}
          <div className="flex items-center lg:hidden space-x-2">
            {isAdmin && (
              <button
                onClick={() => setView("admin")}
                className="p-2 text-[#d4af37] hover:bg-[#d4af37]/10 rounded-full"
                title="Go to Admin Desk"
              >
                <ShieldCheck className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:bg-white/10 rounded-full"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-[#d4af37]/20 bg-[#0e3b2b] overflow-hidden"
            >
              <div className="px-6 py-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-all ${
                      currentView === item.id 
                        ? "bg-[#d4af37] text-[#0e3b2b] font-semibold" 
                        : "text-slate-200 hover:bg-[#d4af37]/10 hover:text-[#d4af37]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}

                <hr className="border-[#d4af37]/20 my-3" />

                {isAdmin ? (
                  <div className="space-y-2 pt-2">
                    <button
                      onClick={() => handleNavClick("admin")}
                      className="flex items-center w-full px-4 py-3 bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 rounded-lg text-sm font-semibold"
                    >
                      <ShieldCheck className="w-4 h-4 mr-2" />
                      Admin Control Desk
                    </button>
                    <button
                      onClick={logout}
                      className="flex items-center w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg text-sm font-semibold text-left"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowAdminModal(true);
                    }}
                    className="flex justify-center items-center w-full bg-[#d4af37] text-[#0e3b2b] py-3 rounded-lg text-sm font-bold"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Admin Login
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Admin Passcode & Google Login Modal */}
      <AnimatePresence>
        {showAdminModal && (
          <div id="admin-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white text-[#0e3b2b] w-full max-w-md rounded-2xl p-6 md:p-8 shadow-2xl relative border-t-8 border-[#0e3b2b]"
            >
              <button
                onClick={() => setShowAdminModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-[#0e3b2b] p-1.5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-[#0e3b2b]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <KeyRound className="w-7 h-7 text-[#0e3b2b]" />
                </div>
                <h3 className="font-serif text-xl font-bold">Secure Academic Desk</h3>
                <p className="text-slate-500 text-xs mt-1">
                  Input coordinates or passcode to initiate administrator controls
                </p>
              </div>

              {/* Secure Google Login */}
              <button
                onClick={async () => {
                  await loginWithGoogle();
                  setShowAdminModal(false);
                }}
                className="w-full flex items-center justify-center space-x-3 bg-slate-50 border border-slate-200 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-all mb-4 shadow"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.125C18.29 1.714 15.5 0 12.24 0 5.58 0 0 5.373 0 12s5.58 12 12.24 12c6.96 0 11.57-4.839 11.57-11.79 0-.795-.085-1.4-.195-1.925H12.24z"
                  />
                </svg>
                <span>Authorize with Google Workspace</span>
              </button>

              <div className="flex items-center justify-between my-4 text-slate-400 text-[10px] tracking-wider uppercase">
                <div className="h-[1px] w-full bg-slate-200"></div>
                <span className="px-3 shrink-0">OR Use School passcode</span>
                <div className="h-[1px] w-full bg-slate-200"></div>
              </div>

              {/* Passcode Bypass Form */}
              <form onSubmit={handlePasscodeSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">
                    School Admin Passcode
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Enter school core passcode (e.g. yosuadmin)"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0e3b2b]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0e3b2b] text-white py-2.5 rounded-xl text-xs font-bold font-mono tracking-widest hover:bg-[#0b2d21] transition-all shadow"
                >
                  VALIDATE ACCESS
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
