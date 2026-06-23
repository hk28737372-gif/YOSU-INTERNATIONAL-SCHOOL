import React, { useState } from "react";
import { useSchool } from "../context/SchoolContext";
import { Play, Image, Video, Calendar, MapPin, X, Film } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const EventsGallery: React.FC = () => {
  const { events } = useSchool();
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const filteredEvents = events.filter((e) => {
    if (filter === "all") return true;
    return e.mediaType === filter;
  });

  const getYoutubeEmbedUrl = (url: string) => {
    // Basic YouTube converter to ensure standard URLs play beautifully in iframes
    if (!url) return "";
    let videoId = "";
    if (url.includes("youtube.com/embed/")) {
      return url;
    }
    if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1]?.split("?")[0] || "";
    } else if (url.includes("v=")) {
      videoId = url.split("v=")[1]?.split("&")[0] || "";
    } else if (url.includes("youtube.com/v/")) {
      videoId = url.split("youtube.com/v/")[1]?.split("?")[0] || "";
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url;
  };

  return (
    <div id="events-view" className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[#d4af37] text-xs font-bold uppercase tracking-widest font-mono">Academic Life & Ceremonies</span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mt-1">
            Yosu Events & Activity Gallery
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-3">
            Glimpses into the thriving academic calendar, science exhibitions, sports duels, and historical commemorative days at Deolai Swat.
          </p>
        </div>

        {/* Filter Swaps */}
        <div className="flex justify-center items-center gap-1.5 bg-white p-1.5 rounded-full shadow-sm max-w-xs mx-auto border border-slate-200 mb-10">
          {[
            { id: "all", label: "All Items", icon: Film },
            { id: "image", label: "Images", icon: Image },
            { id: "video", label: "Video Clips", icon: Video }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={`flex items-center space-x-1 px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all ${
                filter === item.id 
                  ? "bg-[#0e3b2b] text-white shadow" 
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((evt, index) => (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow hover:shadow-lg transition-all text-left flex flex-col justify-between"
              >
                {/* Media frame */}
                <div className="relative overflow-hidden aspect-video group">
                  {evt.mediaType === "video" ? (
                    <div className="relative w-full h-full cursor-pointer bg-slate-900" onClick={() => setActiveVideo(evt.mediaUrl)}>
                      <img
                        src={evt.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600"}
                        alt={evt.title}
                        className="w-full h-full object-cover opacity-80"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                        <div className="w-14 h-14 bg-[#d4af37] text-[#0e3b2b] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 fill-[#0e3b2b]" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={evt.mediaUrl}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  {/* Media Type Float Tag */}
                  <span className="absolute top-3 left-3 bg-[#0e3b2b]/90 text-white border border-[#d4af37]/30 px-2.5 py-1 rounded-md text-[10px] font-bold font-mono tracking-wider uppercase flex items-center">
                    {evt.mediaType === "video" ? <Video className="w-3 h-3 mr-1" /> : <Image className="w-3 h-3 mr-1" />}
                    {evt.mediaType}
                  </span>
                </div>

                {/* Event text blocks */}
                <div className="p-5 flex-grow space-y-3">
                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[10px] text-slate-400 font-mono">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-[#d4af37]" />
                      {new Date(evt.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-[#d4af37]" />
                      {evt.location}
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-slate-900 line-clamp-1 group-hover:text-[#0e3b2b]">
                    {evt.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                    {evt.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <Image className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-slate-700">No media gallery items active</h3>
            <p className="text-slate-400 text-xs mt-1">Check back later for recent athletic & scientific updates from Swat.</p>
          </div>
        )}
      </div>

      {/* Video Modal Lightbox Frame */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-[#000] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#d4af37]/40 aspect-video"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full border border-slate-700 transition-colors"
                title="Exit video player"
              >
                <X className="w-5 h-5" />
              </button>

              <iframe
                src={getYoutubeEmbedUrl(activeVideo)}
                title="Yosu YouTube Stream"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
