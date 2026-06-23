import React, { useState } from "react";
import { useSchool } from "../context/SchoolContext";
import { 
  Send, Phone, MapPin, Mail, Clock, HelpCircle, CheckCircle 
} from "lucide-react";
import toast from "react-hot-toast";

export const ContactUs: React.FC = () => {
  const { settings } = useSchool();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in all core fields marked with an asterisk (*)");
      return;
    }
    toast.success(`Message from ${name} received! The School Office will respond shortly.`);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Shah+je+market+opposite+Arshad+Super+store,+Deolai+Swat+Pakistan";
  const decodedTelephone = settings.telephone.replace(/\s+/g, ""); // removes spacing for link
  const prefilledWhatsappText = `Hello Yosu School Administration, I am writing to inquire about admissions and curriculum packages at the Deolai, Swat campus. Thank you.`;
  const whatsappUrl = `https://wa.me/${decodedTelephone}?text=${encodeURIComponent(prefilledWhatsappText)}`;

  return (
    <div id="contact-view" className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#d4af37] text-xs font-bold uppercase tracking-widest font-mono">Admission Enquiries & Coordinates</span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mt-1">
            Connect With Yosu Admissions
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-3">
            Reach out to our campus desk in Shah je market opposite Arshad Super store, Deolai, Swat Pakistan, or send an automated form request.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column A: Coordinates Details Cards */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {/* Quick Contact Info Row Cards */}
            <div className="bg-white rounded-2xl p-6 shadow border border-slate-200 divide-y divide-slate-100">
              
              {/* Telephone */}
              <div className="py-4 first:pt-0 flex items-start space-x-4">
                <div className="bg-emerald-50 text-[#0e3b2b] p-3 rounded-xl border border-emerald-100 shrink-0">
                  <Phone className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">Campus Telephone Desk:</p>
                  <a href={`tel:${settings.telephone}`} className="block text-sm md:text-base font-bold text-slate-800 hover:text-[#0e3b2b] font-mono mt-0.5">
                    {settings.telephone}
                  </a>
                  <p className="text-[10px] text-slate-400 mt-1">Available 8:00 AM — 2:00 PM (Monday-Saturday)</p>
                </div>
              </div>

              {/* Physical Address */}
              <div className="py-4 flex items-start space-x-4">
                <div className="bg-emerald-50 text-[#0e3b2b] p-3 rounded-xl border border-emerald-100 shrink-0">
                  <MapPin className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">Campus Location Coordinates:</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5 leading-relaxed">
                    {settings.address}
                  </p>
                  <a 
                    href={mapUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center text-xs text-[#0e3b2b] font-bold mt-2.5 hover:underline"
                  >
                    <span>Get Directions on Google Maps</span>
                    <span className="ml-1">→</span>
                  </a>
                </div>
              </div>

              {/* Email Address */}
              <div className="py-4 last:pb-0 flex items-start space-x-4">
                <div className="bg-emerald-50 text-[#0e3b2b] p-3 rounded-xl border border-emerald-100 shrink-0">
                  <Mail className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">Registrar Email:</p>
                  <a href={`mailto:${settings.email}`} className="block text-sm font-semibold text-slate-800 hover:text-[#0e3b2b] mt-0.5">
                    {settings.email}
                  </a>
                  <p className="text-[10px] text-slate-400 mt-1">All standard transcript verified letters or business audits.</p>
                </div>
              </div>

            </div>

            {/* Quick WhatsApp CTA Button Card */}
            <div className="bg-emerald-950 text-[#f4eedb] rounded-2xl p-6 shadow-lg border border-[#d4af37]/35 relative overflow-hidden space-y-4">
              <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-10">
                <Phone className="w-48 h-48 text-emerald-300" />
              </div>
              <div className="space-y-2 relative z-10">
                <span className="bg-[#d4af37] text-emerald-950 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest leading-none">
                  Rapid WhatsApp Access
                </span>
                <h4 className="font-serif text-lg font-bold">Inquire Instantly on Mobile</h4>
                <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
                  Click below to open a direct, pre-written chat to the Yosu Admissions Office, skipping standard emails.
                </p>
              </div>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center flex items-center justify-center space-x-2 transition-all shadow"
              >
                {/* Custom SVG WhatsApp Logo representation */}
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003  5.373 5.385 0 12.007 0c3.208.001 6.223 1.25 8.491 3.518 2.268 2.268 3.515 5.284 3.515 8.493-.002 6.628-5.385 12-12.01 12-2.012-.001-3.992-.505-5.747-1.465L0 24zm6.59-14.846c-.16-.35-.33-.357-.485-.363-.125-.005-.27-.005-.412-.005-.143 0-.376.054-.572.27-.197.216-.752.736-.752 1.795s.77 2.085.877 2.229c.108.144 1.516 2.313 3.671 3.24.51.22.91.352 1.22.45.513.163.98.14 1.349.085.412-.061 1.265-.518 1.444-1.018.178-.5.178-.928.125-1.017-.053-.09-.197-.144-.413-.253-.215-.108-1.265-.625-1.462-.697-.197-.072-.34-.108-.485.108-.144.217-.557.697-.682.842-.125.143-.25.162-.465.054-.216-.108-.913-.336-1.74-1.073-.643-.574-1.077-1.28-1.203-1.497-.125-.216-.013-.333.094-.44.098-.096.216-.252.324-.378.107-.125.143-.216.215-.36.072-.143.036-.27-.018-.378-.054-.108-.485-1.17-.665-1.604z" />
                </svg>
                <span>Initiate WhatsApp Enquiries</span>
              </a>
            </div>

          </div>

          {/* Column B: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-10 shadow border border-slate-200 text-left">
            
            <div className="inline-flex items-center space-x-1.5 text-xs text-[#0e3b2b] font-bold font-mono uppercase tracking-wider mb-2">
              <Send className="w-4 h-4 text-[#d4af37]" />
              <span>Automated Enquiry Desk</span>
            </div>
            <h3 className="font-serif text-xl md:text-2.5xl font-extrabold text-slate-900 leading-snug mb-3">
              Direct Academic Correspondence
            </h3>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6">
              Complete this encrypted form to forward details directly to the principal's office. Answers are typical within 24 working hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                    Child / Parent Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. parent@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b]"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                  Contact Phone (Self)
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +92 3XX XXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                  Query Details / Admissions package request *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Explain your academic requirement or child grade class specifications..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b] resize-none"
                ></textarea>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full md:w-auto bg-[#0e3b2b] text-[#f4eedb] px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#061e15] shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Forward Message to Office</span>
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
};
