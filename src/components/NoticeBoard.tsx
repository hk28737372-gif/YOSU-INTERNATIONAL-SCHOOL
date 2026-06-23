import React, { useState } from "react";
import { useSchool } from "../context/SchoolContext";
import { 
  Bell, AlertCircle, CalendarRange, Megaphone, Info, CheckCircle, Search, Filter 
} from "lucide-react";
import { motion } from "motion/react";

export const NoticeBoard: React.FC = () => {
  const { notifications } = useSchool();
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<"all" | "info" | "urgent" | "holiday">("all");

  const filteredNotices = notifications.filter((notif) => {
    if (!notif.active) return false;
    
    const matchesSearch = notif.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = levelFilter === "all" || notif.level === levelFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getNoticeStyle = (level: "info" | "urgent" | "holiday") => {
    switch (level) {
      case "urgent":
        return {
          bg: "bg-red-50 border-red-200 text-red-950",
          badge: "bg-red-600 text-white",
          icon: AlertCircle,
          labelText: "Urgent announcement"
        };
      case "holiday":
        return {
          bg: "bg-amber-50 border-amber-200 text-amber-950",
          badge: "bg-amber-600 text-white",
          icon: CalendarRange,
          labelText: "Holiday update"
        };
      default:
        return {
          bg: "bg-teal-50 border-teal-200 text-teal-950",
          badge: "bg-[#0e3b2b] text-white",
          icon: Info,
          labelText: "General notification"
        };
    }
  };

  // Find the single most urgent notification for a headline bar
  const urgentMarqueeNotice = notifications.find((n) => n.active && n.level === "urgent");

  return (
    <div id="notices-view" className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Urgent Live Alert Ticker */}
        {urgentMarqueeNotice && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-red-600 text-white py-2.5 px-4 rounded-xl flex items-center shadow-lg border border-red-500 overflow-hidden"
          >
            <span className="bg-white text-red-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider scale-90 mr-3 animate-pulse flex items-center shrink-0">
              <Megaphone className="w-3 h-3 mr-1" />
              CRITICAL NOTICE
            </span>
            <div className="text-xs font-semibold overflow-hidden whitespace-nowrap text-ellipsis w-full font-mono">
              <span className="inline-block animate-[marquee_20s_linear_infinite] hover:pause">
                {urgentMarqueeNotice.message}
              </span>
            </div>
          </motion.div>
        )}

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-1.5 text-xs text-[#d4af37] font-semibold uppercase tracking-widest font-mono mb-2">
            <Bell className="w-4 h-4 animate-bounce text-[#d4af37]" />
            <span>Yosu Public Bulletin</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4.5xl font-black text-slate-900 tracking-tight leading-tight">
            Bulletins, Announcements & Calendars
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-3">
            Real-time digital notice boards updating the community on academic events, school closures, worksheets, and parent resources.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-2xl p-4 shadow border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          
          {/* Search box */}
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search announcements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b]"
            />
          </div>

          {/* Tab switches */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
            {[
              { id: "all", label: "Show All" },
              { id: "urgent", label: "Urgent Alerts Only" },
              { id: "holiday", label: "Holidays" },
              { id: "info", label: "General Admin" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setLevelFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  levelFilter === tab.id 
                    ? "bg-[#0e3b2b] text-white shadow" 
                    : "text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notices Cards Grid */}
        {filteredNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotices.map((notif, index) => {
              const styles = getNoticeStyle(notif.level);
              const NoticeIcon = styles.icon;
              return (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`rounded-2xl border-l-8 p-5 ${styles.bg} shadow-md flex flex-col justify-between h-56 hover:scale-[1.01] hover:shadow-lg transition-all`}
                >
                  <div className="space-y-4">
                    {/* Level Tag & Icon */}
                    <div className="flex justify-between items-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles.badge} flex items-center`}>
                        <NoticeIcon className="w-3 h-3 mr-1" />
                        {styles.labelText}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(notif.timestamp).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric"
                        })}
                      </span>
                    </div>

                    {/* Announcement Message Body */}
                    <p className="text-slate-800 text-xs md:text-sm font-semibold leading-relaxed line-clamp-4">
                      {notif.message}
                    </p>
                  </div>

                  {/* Foot Sign-off */}
                  <div className="border-t border-slate-200/50 pt-3 mt-4 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                    <span>Issued: School General Office</span>
                    <span className="flex items-center text-teal-700">
                      <CheckCircle className="w-3 h-3 mr-1" /> Verified
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-md">
            <Megaphone className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-slate-700">No matching announcements found</h3>
            <p className="text-slate-400 text-xs mt-1">Please try refining or clearing your searches.</p>
          </div>
        )}
      </div>

      {/* Styled inline keyframes for marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(50%, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
      `}</style>
    </div>
  );
};
