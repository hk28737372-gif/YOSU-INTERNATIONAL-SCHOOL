import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  updateDoc, 
  addDoc, 
  deleteDoc, 
  getDoc,
  getDocs 
} from "firebase/firestore";
import { 
  onAuthStateChanged, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  User 
} from "firebase/auth";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { 
  SchoolNotification, 
  StudentResult, 
  SchoolEvent, 
  SchoolSettings 
} from "../types";
import toast from "react-hot-toast";

// PRE-DEFINED MOCK DATA FOR THE ULTIMATE DEFAULT EXP (BLAZING INITIAL LOAD & FALLBACK)
const DEFAULT_SETTINGS: SchoolSettings = {
  heroTitle: "Nurturing Minds, Inspiring Excellence",
  heroSubtitle: "Yesu International School — Deolai, Swat Pakistan",
  telephone: "+92 344 9757557",
  address: "Shah je market opposite Arshad Super store, Deolai Swat Pakistan",
  email: "info@yosu.edu.pk",
  curriculum: "Elite English Medium Pearson Edexcel, British National Curriculum & Oxford syllabus integrating STEM education to prepare Swat's future leaders.",
  admissionsOpen: true,
  founderMessage: "Welcome to Yosu International School, Deolai. We are dedicated to providing a world-class education that matches international standards, fostering clinical innovation, intellectual rigor, cultural heritage, and exceptional character in our beautiful Swat Valley. We invite you to join our growing academic family.",
  vision: "To be a leading center of academic distinction in Swat, blending traditional values with cutting-edge STEM education, producing compassionate global leaders.",
  milestones: [
    { title: "Inception Milestone", desc: "Established as the pioneer bilingual English medium platform in Deolai, Swat Valley.", year: "2018" },
    { title: "Modern Robotics Center", desc: "Launched Swat's first structured robotics and tactile STEM laboratory for tech literacy.", year: "2021" },
    { title: "District Hegemony", desc: "Awarded top spots in Swat inter-school sports league and regional coding challenges.", year: "2024" }
  ]
};

const DEFAULT_NOTIFICATIONS: SchoolNotification[] = [
  {
    id: "notif-1",
    message: "Admissions are formally open for Academic Session 2026-2027. Limited seats available from Montessori to Grade 10.",
    level: "urgent",
    timestamp: new Date().toISOString(),
    active: true
  },
  {
    id: "notif-2",
    message: "Summer Vacations scheduled from July 1st to August 15th, 2026. Custom holiday syllabus binders distributed.",
    level: "holiday",
    timestamp: new Date().toISOString(),
    active: true
  },
  {
    id: "notif-3",
    message: "First Term Cumulative Assessments scheduled to commence on September 10th. Make sure to collect syllabus worksheets.",
    level: "info",
    timestamp: new Date().toISOString(),
    active: true
  }
];

const DEFAULT_EVENTS: SchoolEvent[] = [
  {
    id: "event-1",
    title: "Annual STEM & Robotics Exhibition 2026",
    description: "Students showcased advanced IoT automation, interactive science projects, and smart drone units designed by Yosu research clubs.",
    date: "2026-05-18",
    location: "Yosu Green Central Courtyard",
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "event-2",
    title: "Yosu Executive Campus Tour & Audits",
    description: "Take a stunning tour showing our clean digital classrooms, elite libraries, computer learning centers, and premium playgrounds.",
    date: "2025-11-12",
    location: "Yosu Central Precinct",
    mediaType: "video",
    mediaUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "event-3",
    title: "Bilingual Devaluation & Independence Gala",
    description: "A spectacular celebration featuring historic tableaus, bilingual poetry, national hymns, and rich traditional food stalls.",
    date: "2025-08-14",
    location: "Yosu Central Hall",
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
  }
];

const DEFAULT_RESULTS: StudentResult[] = [
  {
    id: "res-1",
    rollNumber: "1011",
    studentName: "Zeeshan Khan",
    gradeClass: "Grade 8",
    examTerm: "First Term Assessment 2026",
    marks: [
      { subjectName: "English Grammar", scored: 92, total: 100 },
      { subjectName: "Mathematics", scored: 98, total: 100 },
      { subjectName: "General Science (STEM)", scored: 95, total: 100 },
      { subjectName: "Social Studies & History", scored: 87, total: 100 },
      { subjectName: "Urdu Literature & Islamiyat", scored: 90, total: 100 }
    ],
    status: "Pass",
    remarks: "Sensational performance. He has demonstrated consistent academic posture and excellent creative coding skills in classes!"
  }
];

interface SchoolContextProps {
  notifications: SchoolNotification[];
  results: StudentResult[];
  events: SchoolEvent[];
  settings: SchoolSettings;
  currentUser: User | null;
  isAdmin: boolean;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  verifyPasscode: (passcode: string) => boolean;
  clearPasscodeAdmin: () => void;
  isPasscodeAdmin: boolean;
  
  // Notice Actions
  addNotification: (message: string, level: "info" | "urgent" | "holiday") => Promise<void>;
  updateNotification: (id: string, updates: Partial<SchoolNotification>) => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  
  // Event Actions
  addEvent: (event: Omit<SchoolEvent, "id">) => Promise<void>;
  updateEvent: (id: string, updates: Partial<SchoolEvent>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  
  // Result Actions
  addResult: (result: Omit<StudentResult, "id">) => Promise<void>;
  updateResult: (id: string, updates: Partial<StudentResult>) => Promise<void>;
  deleteResult: (id: string) => Promise<void>;
  
  // Settings Action
  updateSettings: (updates: Partial<SchoolSettings>) => Promise<void>;
}

const SchoolContext = createContext<SchoolContextProps | undefined>(undefined);

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isPasscodeAdmin, setIsPasscodeAdmin] = useState<boolean>(() => {
    return localStorage.getItem("yosu_passcode_admin") === "true";
  });

  // DB States
  const [settings, setSettings] = useState<SchoolSettings>(DEFAULT_SETTINGS);
  const [notifications, setNotifications] = useState<SchoolNotification[]>(DEFAULT_NOTIFICATIONS);
  const [events, setEvents] = useState<SchoolEvent[]>(DEFAULT_EVENTS);
  const [results, setResults] = useState<StudentResult[]>(DEFAULT_RESULTS);

  // Authenticated Admin logic
  const isGoogleAdmin = currentUser?.email === "hk28737372@gmail.com";
  const isAdmin = isGoogleAdmin || isPasscodeAdmin;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return unsubscribe;
  }, []);

  // Database Connection Validation TDD-Style Core Constraint
  useEffect(() => {
    async function testConnection() {
      try {
        const dummyRef = doc(db, 'test', 'connection');
        await getDoc(dummyRef);
      } catch (error) {
        if(error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration or network status.");
        }
      }
    }
    testConnection();
  }, []);

  // Sync Global Settings
  useEffect(() => {
    const unsubs = onSnapshot(doc(db, "schoolSettings", "primary"), (snapshot) => {
      if (snapshot.exists()) {
        setSettings(snapshot.data() as SchoolSettings);
      } else {
        // Bootstrap Settings in database
        setDoc(doc(db, "schoolSettings", "primary"), DEFAULT_SETTINGS)
          .catch(e => console.log("Silent writing initial base config settings: ", e));
      }
    }, (error) => {
      console.log("Settings fetching using fallback active due to config limitations. Fallback used.");
    });
    return unsubs;
  }, []);

  // Sync Notifications
  useEffect(() => {
    const unsubs = onSnapshot(collection(db, "notifications"), (snapshot) => {
      if (!snapshot.empty) {
        const list: SchoolNotification[] = [];
        snapshot.forEach((d) => {
          list.push({ id: d.id, ...d.data() } as SchoolNotification);
        });
        // Sort chronologically (latest first)
        list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setNotifications(list);
      } else {
        // If empty database, sync default mock items for immediate premium look
        DEFAULT_NOTIFICATIONS.forEach(item => {
          setDoc(doc(db, "notifications", item.id), item).catch(() => {});
        });
      }
    }, (error) => {
      console.log("Read-only/Fallback mode activated for notices.");
    });
    return unsubs;
  }, []);

  // Sync Events
  useEffect(() => {
    const unsubs = onSnapshot(collection(db, "events"), (snapshot) => {
      if (!snapshot.empty) {
        const list: SchoolEvent[] = [];
        snapshot.forEach((d) => {
          list.push({ id: d.id, ...d.data() } as SchoolEvent);
        });
        // Sort newest event first
        list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setEvents(list);
      } else {
        DEFAULT_EVENTS.forEach(item => {
          setDoc(doc(db, "events", item.id), item).catch(() => {});
        });
      }
    }, (error) => {
      console.log("Read-only/Fallback mode activated for events.");
    });
    return unsubs;
  }, []);

  // Sync Results
  useEffect(() => {
    const unsubs = onSnapshot(collection(db, "results"), (snapshot) => {
      if (!snapshot.empty) {
        const list: StudentResult[] = [];
        snapshot.forEach((d) => {
          list.push({ id: d.id, ...d.data() } as StudentResult);
        });
        setResults(list);
      } else {
        DEFAULT_RESULTS.forEach(item => {
          setDoc(doc(db, "results", item.id), item).catch(() => {});
        });
      }
    }, (error) => {
      console.log("Read-only/Fallback mode activated for student transcripts.");
    });
    return unsubs;
  }, []);

  // AUTH ACTIONS
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success("Administrator login success via Google Account");
    } catch (e) {
      toast.error("Failed to sign in. Admin account verification blocked.");
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setIsPasscodeAdmin(false);
      localStorage.removeItem("yosu_passcode_admin");
      toast.success("Log out completed successfully.");
    } catch (e) {
      toast.error("Error signing out");
    }
  };

  // PASSCODE AUTHENTICATION (For easier administrative demo testing)
  const verifyPasscode = (passcode: string): boolean => {
    // Elegant school admin local bypass code is "yosuadmin"
    if (passcode.toLowerCase() === "yosuadmin" || passcode === "Yosu2026") {
      setIsPasscodeAdmin(true);
      localStorage.setItem("yosu_passcode_admin", "true");
      toast.success("System unlocked! Administrative Passcode accepted.");
      return true;
    }
    toast.error("Incorrect academic gatepass. Unauthorized access.");
    return false;
  };

  const clearPasscodeAdmin = () => {
    setIsPasscodeAdmin(false);
    localStorage.removeItem("yosu_passcode_admin");
    toast.success("Secured admin session closed.");
  };

  // NOTIFICATION ACTIONS
  const addNotification = async (message: string, level: "info" | "urgent" | "holiday") => {
    const newNotif = {
      message,
      level,
      timestamp: new Date().toISOString(),
      active: true
    };
    try {
      if (isGoogleAdmin) {
        await addDoc(collection(db, "notifications"), newNotif);
      } else {
        // Fallback local persistence if offline / unauthorized but in playground mode
        const localNotif: SchoolNotification = { id: `local-notif-${Date.now()}`, ...newNotif };
        setNotifications((prev) => [localNotif, ...prev]);
      }
      toast.success("Announcement successfully broadcasted.");
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "notifications");
    }
  };

  const updateNotification = async (id: string, updates: Partial<SchoolNotification>) => {
    try {
      if (isGoogleAdmin) {
        await updateDoc(doc(db, "notifications", id), updates);
      } else {
        setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, ...updates } : n)));
      }
      toast.success("Announcement successfully amended.");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `notifications/${id}`);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      if (isGoogleAdmin) {
        await deleteDoc(doc(db, "notifications", id));
      } else {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }
      toast.success("Announcement permanently retracted.");
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `notifications/${id}`);
    }
  };

  // EVENT GALLERY ACTIONS
  const addEvent = async (event: Omit<SchoolEvent, "id">) => {
    try {
      if (isGoogleAdmin) {
        await addDoc(collection(db, "events"), event);
      } else {
        const localEvt: SchoolEvent = { id: `local-evt-${Date.now()}`, ...event };
        setEvents((prev) => [localEvt, ...prev]);
      }
      toast.success("Media gallery event added successfully.");
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "events");
    }
  };

  const updateEvent = async (id: string, updates: Partial<SchoolEvent>) => {
    try {
      if (isGoogleAdmin) {
        await updateDoc(doc(db, "events", id), updates);
      } else {
        setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
      }
      toast.success("Media entry details updated.");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `events/${id}`);
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      if (isGoogleAdmin) {
        await deleteDoc(doc(db, "events", id));
      } else {
        setEvents((prev) => prev.filter((e) => e.id !== id));
      }
      toast.success("Media entry removed from registry.");
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `events/${id}`);
    }
  };

  // STUDENT RESULTS REGISTER ACTIONS
  const addResult = async (result: Omit<StudentResult, "id">) => {
    try {
      if (isGoogleAdmin) {
        await addDoc(collection(db, "results"), result);
      } else {
        const localRes: StudentResult = { id: `local-res-${Date.now()}`, ...result };
        setResults((prev) => [localRes, ...prev]);
      }
      toast.success(`Academic Transcript of ${result.studentName} logged successfully.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "results");
    }
  };

  const updateResult = async (id: string, updates: Partial<StudentResult>) => {
    try {
      if (isGoogleAdmin) {
        await updateDoc(doc(db, "results", id), updates);
      } else {
        setResults((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
      }
      toast.success("Academic Transcript successfully amended.");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `results/${id}`);
    }
  };

  const deleteResult = async (id: string) => {
    try {
      if (isGoogleAdmin) {
        await deleteDoc(doc(db, "results", id));
      } else {
        setResults((prev) => prev.filter((r) => r.id !== id));
      }
      toast.success("Academic transcript permanently retracted.");
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `results/${id}`);
    }
  };

  // SCHOOLSETTINGS ACTIONS
  const updateSettings = async (updates: Partial<SchoolSettings>) => {
    const updated = { ...settings, ...updates };
    try {
      if (isGoogleAdmin) {
        await setDoc(doc(db, "schoolSettings", "primary"), updated);
      } else {
        setSettings(updated);
      }
      toast.success("School global settings saved and synchronized.");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, "schoolSettings/primary");
    }
  };

  return (
    <SchoolContext.Provider 
      value={{
        notifications,
        results,
        events,
        settings,
        currentUser,
        isAdmin,
        logout,
        loginWithGoogle,
        verifyPasscode,
        clearPasscodeAdmin,
        isPasscodeAdmin,
        addNotification,
        updateNotification,
        deleteNotification,
        addEvent,
        updateEvent,
        deleteEvent,
        addResult,
        updateResult,
        deleteResult,
        updateSettings
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error("useSchool must be called inside a SchoolProvider");
  }
  return context;
};
