import React, { useState } from "react";
import { useSchool } from "../context/SchoolContext";
import { 
  Bell, Calendar, GraduationCap, Settings, Plus, Trash2, Edit3, Save, X, Eye, Video, Image as ImageIcon, Play
} from "lucide-react";
import toast from "react-hot-toast";

export const AdminDesk: React.FC = () => {
  const { 
    notifications, addNotification, updateNotification, deleteNotification,
    events, addEvent, updateEvent, deleteEvent,
    results, addResult, updateResult, deleteResult,
    settings, updateSettings
  } = useSchool();

  const [activeTab, setActiveTab] = useState<"notices" | "events" | "results" | "settings">("notices");

  // TAB A: Notices States
  const [notifMessage, setNotifMessage] = useState("");
  const [notifLevel, setNotifLevel] = useState<"info" | "urgent" | "holiday">("info");

  // TAB B: Events States
  const [eventTitle, setEventTitle] = useState("");
  const [eventDesc, setEventDesc] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLoc, setEventLoc] = useState("");
  const [eventMediaType, setEventMediaType] = useState<"image" | "video">("image");
  const [eventMediaUrl, setEventMediaUrl] = useState("");
  const [eventThumbUrl, setEventThumbUrl] = useState("");

  // TAB C: Student Result States
  const [studentRoll, setStudentRoll] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("Grade 8");
  const [studentTerm, setStudentTerm] = useState("First Term Assessment 2026");
  const [studentStatus, setStudentStatus] = useState<"Pass" | "Fail">("Pass");
  const [studentRemarks, setStudentRemarks] = useState("");
  // Nested dynamic array: subjects and scores
  const [tempSubjects, setTempSubjects] = useState<{ subjectName: string; scored: number; total: number }[]>([
    { subjectName: "English Grammar", scored: 85, total: 100 },
    { subjectName: "Mathematics", scored: 90, total: 100 }
  ]);
  const [subjectNameInput, setSubjectNameInput] = useState("");
  const [scoredInput, setScoredInput] = useState(0);
  const [totalInput, setTotalInput] = useState(100);

  // TAB D: Settings States
  const [setHeroTitle, setSetHeroTitle] = useState(settings.heroTitle);
  const [setHeroSub, setSetHeroSub] = useState(settings.heroSubtitle);
  const [setTele, setSetTele] = useState(settings.telephone);
  const [setAddr, setSetAddr] = useState(settings.address);
  const [setEmail, setSetEmail] = useState(settings.email);
  const [setCurr, setSetCurr] = useState(settings.curriculum);
  const [setFounderMsg, setSetFounderMsg] = useState(settings.founderMessage);
  const [setVision, setSetVision] = useState(settings.vision);

  // NOTIFICATION CRUD
  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifMessage.trim()) {
      toast.error("Announcement content cannot be empty.");
      return;
    }
    await addNotification(notifMessage, notifLevel);
    setNotifMessage("");
  };

  const handleToggleNoticeActive = async (id: string, currentVal: boolean) => {
    await updateNotification(id, { active: !currentVal });
  };

  // EVENT CRUD
  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventMediaUrl.trim()) {
      toast.error("Title and media URL link are mandatory.");
      return;
    }
    await addEvent({
      title: eventTitle,
      description: eventDesc,
      date: eventDate || new Date().toISOString().split("T")[0],
      location: eventLoc || "Main Campus Deolai",
      mediaType: eventMediaType,
      mediaUrl: eventMediaUrl,
      thumbnail: eventThumbUrl || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600"
    });
    // Reset
    setEventTitle("");
    setEventDesc("");
    setEventDate("");
    setEventLoc("");
    setEventMediaUrl("");
    setEventThumbUrl("");
  };

  // STUDENT TRANSCRIPT MULTI-MODULE CRUD
  const handleAddSubjectTemp = () => {
    if (!subjectNameInput.trim()) {
      toast.error("Please insert a subject identifier.");
      return;
    }
    setTempSubjects((prev) => [...prev, { subjectName: subjectNameInput, scored: Number(scoredInput), total: Number(totalInput) }]);
    setSubjectNameInput("");
    setScoredInput(0);
    setTotalInput(100);
  };

  const handleRemoveSubjectTemp = (idx: number) => {
    setTempSubjects((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddResultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentRoll.trim() || !studentName.trim()) {
      toast.error("Roll number and student names are missing.");
      return;
    }
    if (tempSubjects.length === 0) {
      toast.error("Please add at least one subject scoring module.");
      return;
    }
    await addResult({
      rollNumber: studentRoll,
      studentName: studentName,
      gradeClass: studentClass,
      examTerm: studentTerm,
      marks: tempSubjects,
      status: studentStatus,
      remarks: studentRemarks || "Completed Terminal Assessments."
    });
    // Reset
    setStudentRoll("");
    setStudentName("");
    setStudentRemarks("");
    setTempSubjects([
      { subjectName: "English Grammar", scored: 85, total: 100 },
      { subjectName: "Mathematics", scored: 90, total: 100 }
    ]);
  };

  // REORGANIZATION CONFIG CRUD
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings({
      heroTitle: setHeroTitle,
      heroSubtitle: setHeroSub,
      telephone: setTele,
      address: setAddr,
      email: setEmail,
      curriculum: setCurr,
      founderMessage: setFounderMsg,
      vision: setVision
    });
  };

  return (
    <div id="admin-desk-view" className="py-12 bg-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro */}
        <div className="text-left mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="bg-[#d4af37] text-[#0e3b2b] px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest leading-none">
              Control Panel Workspace
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-slate-900 mt-2">
              Yosu School Executive Registrar Office
            </h2>
            <p className="text-slate-500 text-xs">
              Review coordinates, modify bulletins, register student marks, and update activities instant real-time.
            </p>
          </div>
          <div className="bg-amber-100 text-amber-900 text-[10px] tracking-wide border border-amber-300 px-4 py-2 rounded-xl max-w-sm">
            <span className="font-bold">Playground Sandbox Active:</span> Authenticated actions write to Firebase. Standard edits update local preview reactively.
          </div>
        </div>

        {/* Workspace Hub Tabs Navigation */}
        <div className="flex flex-wrap border-b border-slate-300 gap-1 md:gap-2 mb-8 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm justify-start md:justify-center">
          {[
            { id: "notices", label: "Notice Desk", icon: Bell },
            { id: "events", label: "Media & Event Panel", icon: Calendar },
            { id: "results", label: "Results Registry", icon: GraduationCap },
            { id: "settings", label: "About & Info Settings", icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex items-center space-x-2 px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === item.id 
                  ? "bg-[#0e3b2b] text-white shadow-md scale-102 font-bold" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#0e3b2b]"
              }`}
            >
              <item.icon className="w-4 h-4 text-[#d4af37]" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* WORKSPACE ACTIVE TAB INNER RENDER */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-200 text-left">
          
          {/* TAB A: PUBLIC ANNOUNCEMENT/NOTICE DESK */}
          {activeTab === "notices" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Form Side */}
              <form onSubmit={handleAddNotice} className="lg:col-span-5 space-y-5 border-b lg:border-b-0 lg:border-r border-slate-200 pb-10 lg:pb-0 lg:pr-10">
                <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center">
                  <Plus className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                  Publish New Announcement
                </h3>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-2">
                    Message Body Content
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={notifMessage}
                    onChange={(e) => setNotifMessage(e.target.value)}
                    placeholder="Enter urgent updates, parent-teacher briefings, or schedule notices..."
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b] resize-none"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-2">
                    Highlight Category Level
                  </label>
                  <select
                    value={notifLevel}
                    onChange={(e) => setNotifLevel(e.target.value as any)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b] bg-white text-slate-700"
                  >
                    <option value="info">Info (Teal - General Notice)</option>
                    <option value="holiday">Holiday (Amber - Closures & Festivals)</option>
                    <option value="urgent">Urgent (Red - High Alert Headline)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#0e3b2b] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#061e15] shadow transition-all cursor-pointer"
                  >
                    DEPLOY BROADCAST
                  </button>
                </div>
              </form>

              {/* List Management Side */}
              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center">
                  <Bell className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                  Manage Active Bulletins ({notifications.length})
                </h3>

                <div className="space-y-3.5 max-h-[24rem] overflow-y-auto pr-2 divide-y divide-slate-100">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="pt-3.5 first:pt-0 flex justify-between items-start gap-4">
                      <div className="space-y-1 max-w-[80%]">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider ${
                            notif.level === "urgent" 
                              ? "bg-red-100 text-red-800" 
                              : notif.level === "holiday" 
                              ? "bg-amber-100 text-amber-800" 
                              : "bg-teal-100 text-teal-800"
                          }`}>
                            {notif.level}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono">
                            {new Date(notif.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-slate-800 font-semibold text-xs leading-relaxed line-clamp-3">
                          {notif.message}
                        </p>
                      </div>

                      <div className="flex items-center space-x-1 shrink-0">
                        <button
                          onClick={() => handleToggleNoticeActive(notif.id, notif.active)}
                          className={`px-2 py-1 rounded text-[9px] font-mono font-bold ${
                            notif.active ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
                          }`}
                          title="Toggle active status"
                        >
                          {notif.active ? "ON" : "OFF"}
                        </button>
                        <button
                          onClick={() => deleteNotification(notif.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Retract bulletin"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          )}

          {/* TAB B: ACTIVITY GALLERY & EVENTS PANELS */}
          {activeTab === "events" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Form Side */}
              <form onSubmit={handleAddEvent} className="lg:col-span-5 space-y-4 border-b lg:border-b-0 lg:border-r border-slate-200 pb-10 lg:pb-0 lg:pr-10">
                <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center">
                  <Plus className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                  Add New Event Media Catalog
                </h3>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                    1. Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Science Fair, Sports Day"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    className="w-full px-4 py-2 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                    2. Description
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Enter highlights of the activity..."
                    value={eventDesc}
                    onChange={(e) => setEventDesc(e.target.value)}
                    className="w-full px-4 py-2 text-xs md:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0e3b2b] resize-none"
                  ></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      3. Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      4. Location
                    </label>
                    <input
                      type="text"
                      placeholder="Campus Grounds"
                      value={eventLoc}
                      onChange={(e) => setEventLoc(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <label className="flex items-center space-x-2 text-slate-700 text-xs font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="mediaType"
                      checked={eventMediaType === "image"}
                      onChange={() => setEventMediaType("image")}
                    />
                    <ImageIcon className="w-4 h-4 text-slate-500" />
                    <span>Still Image</span>
                  </label>
                  <label className="flex items-center space-x-2 text-slate-700 text-xs font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="mediaType"
                      checked={eventMediaType === "video"}
                      onChange={() => setEventMediaType("video")}
                    />
                    <Video className="w-4 h-4 text-slate-500" />
                    <span>Embedded Video</span>
                  </label>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                    5. Media URLs *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder={eventMediaType === "video" ? "e.g. YouTube url link" : "e.g. Unsplash image link url"}
                    value={eventMediaUrl}
                    onChange={(e) => setEventMediaUrl(e.target.value)}
                    className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none"
                  />
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">Use standard web hosted images or YouTube links.</p>
                </div>

                {eventMediaType === "video" && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      6. Cover Thumbnail URL
                    </label>
                    <input
                      type="url"
                      placeholder="Thumbnail image URL"
                      value={eventThumbUrl}
                      onChange={(e) => setEventThumbUrl(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none"
                    />
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#0e3b2b] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#0c2f21] transition-all cursor-pointer"
                  >
                    COMMIT ENTRY
                  </button>
                </div>
              </form>

              {/* List Management Side */}
              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center">
                  <Calendar className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                  Existing Activity Registry ({events.length})
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[30rem] overflow-y-auto pr-2">
                  {events.map((evt) => (
                    <div key={evt.id} className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-200">
                          <img
                            src={evt.mediaType === "video" ? (evt.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=300") : evt.mediaUrl}
                            className="w-full h-full object-cover opacity-85"
                            referrerPolicy="no-referrer"
                          />
                          {evt.mediaType === "video" && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Play className="w-6 h-6 text-[#d4af37] fill-[#d4af37]/30" />
                            </div>
                          )}
                          <span className="absolute top-1.5 left-1.5 bg-black/60 text-white font-mono text-[8px] px-1.5 py-0.5 rounded">
                            {evt.mediaType}
                          </span>
                        </div>
                        <h4 className="font-serif text-xs font-bold text-slate-900 line-clamp-1">{evt.title}</h4>
                        <p className="text-[10px] text-slate-400 font-mono tracking-tight">{evt.date} | {evt.location}</p>
                      </div>

                      <div className="mt-3.5 pt-2 border-t border-slate-200 flex justify-end">
                        <button
                          onClick={() => deleteEvent(evt.id)}
                          className="text-red-500 hover:bg-red-50 p-1 rounded transition-colors text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          )}

          {/* TAB C: SECURE STUDENT RESULTS REGISTRY */}
          {activeTab === "results" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Form Side */}
              <form onSubmit={handleAddResultSubmit} className="lg:col-span-6 space-y-5 border-b lg:border-b-0 lg:border-r border-slate-200 pb-10 lg:pb-0 lg:pr-8">
                <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center">
                  <Plus className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                  Register New Academic Transcript ID
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Roll Number *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 1011"
                      value={studentRoll}
                      onChange={(e) => setStudentRoll(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ayesha Gul"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      School Class *
                    </label>
                    <select
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl bg-white text-slate-700"
                    >
                      <option value="Grade 8">Grade 8</option>
                      <option value="Grade 9">Grade 9</option>
                      <option value="Grade 10">Grade 10</option>
                      <option value="Montessori">Montessori</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Exam Session *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. First Term Assessment 2026"
                      value={studentTerm}
                      onChange={(e) => setStudentTerm(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                {/* Subject Adder Inner Panel */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3.5">
                  <p className="text-[10px] font-extrabold text-[#0e3b2b] uppercase tracking-widest font-mono">
                    Nested Marks Modules Entry Panel:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    <div>
                      <input
                        type="text"
                        placeholder="Subject name"
                        value={subjectNameInput}
                        onChange={(e) => setSubjectNameInput(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        placeholder="Score"
                        value={scoredInput === 0 ? "" : scoredInput}
                        onChange={(e) => setScoredInput(Number(e.target.value))}
                        className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        placeholder="Total Possible"
                        value={totalInput}
                        onChange={(e) => setTotalInput(Number(e.target.value))}
                        className="w-full px-3 py-1.5 text-xs border border-slate-200 rounded-lg"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddSubjectTemp}
                    className="w-full text-center bg-teal-50 border border-teal-200 hover:bg-teal-100 text-[#0e3b2b] py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest flex items-center justify-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    <span>Lock Subject Component</span>
                  </button>

                  {/* Temporary Added Subject Grid */}
                  <div className="space-y-1.5 max-h-[8rem] overflow-y-auto pt-2 border-t border-slate-200 divide-y divide-slate-100">
                    {tempSubjects.map((sub, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs py-1.5">
                        <span className="font-semibold text-slate-800">{sub.subjectName}</span>
                        <div className="flex items-center space-x-4">
                          <span className="font-mono text-slate-500">{sub.scored} / {sub.total} marks</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSubjectTemp(idx)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Academic Status
                    </label>
                    <select
                      value={studentStatus}
                      onChange={(e) => setStudentStatus(e.target.value as any)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl bg-white text-slate-700"
                    >
                      <option value="Pass">PASS / VERIFIED</option>
                      <option value="Fail">FAIL / RE-ASSESS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">
                      Teacher Remarks
                    </label>
                    <input
                      type="text"
                      placeholder="Adhere to coursework benchmarks..."
                      value={studentRemarks}
                      onChange={(e) => setStudentRemarks(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#0e3b2b] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#071d15] shadow-md cursor-pointer"
                  >
                    ADD MARKS REGISTER ENTRY
                  </button>
                </div>
              </form>

              {/* List Management Side */}
              <div className="lg:col-span-6 space-y-5">
                <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center">
                  <GraduationCap className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                  Active Transcripts Record ({results.length})
                </h3>

                <div className="space-y-3.5 max-h-[30rem] overflow-y-auto pr-2 divide-y divide-slate-100">
                  {results.map((res) => (
                    <div key={res.id} className="pt-3.5 first:pt-0 flex justify-between items-center gap-4">
                      <div className="text-left space-y-1">
                        <h4 className="font-serif text-xs font-black text-slate-800">
                          {res.studentName} (Roll: <span className="font-mono text-[#0e3b2b]">{res.rollNumber}</span>)
                        </h4>
                        <p className="text-[10px] text-slate-400 font-mono italic leading-none">{res.gradeClass} — {res.examTerm}</p>
                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                          Modules: {res.marks.map(m => `${m.subjectName}(${m.scored}/${m.total})`).join(", ")}
                        </p>
                      </div>

                      <button
                        onClick={() => deleteResult(res.id)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors shrink-0"
                        title="Delete academic record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          )}

          {/* TAB D: GLOBAL COORDINATES & LANDING PAGE CONFIGS */}
          {activeTab === "settings" && (
            <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
              <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center">
                <Settings className="w-5 h-5 text-[#d4af37] mr-1.5 shrink-0" />
                Change Custom Organization Settings
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                    Hero Main Title Header
                  </label>
                  <input
                    type="text"
                    required
                    value={setHeroTitle}
                    onChange={(e) => setSetHeroTitle(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                    Hero Subtitle Identifier
                  </label>
                  <input
                    type="text"
                    required
                    value={setHeroSub}
                    onChange={(e) => setSetHeroSub(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                    School Admissions Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={setTele}
                    onChange={(e) => setSetTele(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                    School Registrar Email
                  </label>
                  <input
                    type="email"
                    required
                    value={setEmail}
                    onChange={(e) => setSetEmail(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                    Physical Campus Coordinates Address
                  </label>
                  <input
                    type="text"
                    required
                    value={setAddr}
                    onChange={(e) => setSetAddr(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                    Curricular Banners Statement Summary (STEM etc)
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={setCurr}
                    onChange={(e) => setSetCurr(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl resize-none leading-relaxed"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                    School Founder & Managing Director Message Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={setFounderMsg}
                    onChange={(e) => setSetFounderMsg(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs md:text-sm border border-slate-200 rounded-xl resize-none leading-relaxed"
                  ></textarea>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                  Academic Vision Statement Code
                </label>
                <textarea
                  required
                  rows={2}
                  value={setVision}
                  onChange={(e) => setSetVision(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs border border-slate-200 rounded-xl resize-none"
                ></textarea>
              </div>

              <div className="text-right border-t border-slate-200 pt-5">
                <button
                  type="submit"
                  className="bg-[#0e3b2b] text-[#f4eedb] px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#071d15] shadow-md transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <Save className="w-4 h-4 text-[#d4af37]" />
                  <span>Save Configuration Settings</span>
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
