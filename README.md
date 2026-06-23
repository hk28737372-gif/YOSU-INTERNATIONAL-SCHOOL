# Yosu International School Portal

Welcome to the **Yosu International School Management Portal & Public Website** (designed for d.yosu.edu.pk), based in Deolai, Swat, Pakistan.

This application is built using **React 18+, TypeScript, Tailwind CSS, Framer Motion**, and **Firebase (Cloud Firestore & Authentication)** to deliver an elite British academic experience for students, parents, and administrators.

---

## 🗄️ Database Architecture & Cloud Configurations

The database runs on **Firebase Firestore** with robust, secured rule definitions and fully typed schema integrations.

### 1. `firebase-blueprint.json`
Acts as the static Intermediate Representation (IR) defining abstract entities and collection mappings:
* `/notifications/{id}`: Live announcements and holiday closures.
* `/results/{id}`: Parent verification transcripts.
* `/events/{id}`: Still-images & embedded YouTube activities.
* `/schoolSettings/primary`: General school contact channels.

### 2. `firestore.rules`
Strict Attribute-Based Access Control (ABAC) defining permission thresholds:
* **Public Reads**: Allowed for general announcements, events, and roll-numbered queries so parents can access transcripts easily.
* **Secured Writes**: Mandates that the authenticated actor is verified under email `hk28737372@gmail.com` (administrative email bootstrapped from environment) or flagged inside `/admins/` to block any unverified data mutation.

---

## 🔑 Administrative Access Parameters

To enter the **SECURE ADMIN DESK**, developers and coordinators have two distinct options integrated in the header under **"Admin Login"**:

1. **Option A: Secure Passcode Gate (Demo Playground Mode)**
   * Passcode: **`yosuadmin`** or **`Yosu2026`**
   * This authorizes the local reactive state to simulate full administrative CRUD additions, updates, settings modification, and deletions without requiring real-time Google account credentials.
2. **Option B: Google Workspace Identity**
   * Clicking "Authorize with Google Workspace" prompts standard sign-in. Users with authenticated email **`hk28737372@gmail.com`** gain instant administrative access directly synced with Firestore databases.

---

## 🌐 Environment Variables Configuration

The application reads configurations from `.env.example` at the root. Copy these coordinates to your real deployment.

```env
# ==============================================================================
# KEY ENVIRONMENTAL VARIABLES & FIREBASE SETTINGS
# ==============================================================================

# GEMINI_API_KEY: Used for any future AI integration or auto-categorization.
# Configured via the Secrets panel in the Google AI Studio UI.
GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"

# APP_URL: The self-referential URL where the live application is hosted on Google Cloud.
# Auto-injected at runtime during developer deployment streams.
APP_URL="YOUR_APP_URL_HERE"
```

*Note: Since the Firebase SDK is designed for web integration, details like API keys, appId, and projectId are parsed cleanly via `/firebase-applet-config.json` inside the container.*

---

## 🏛️ Features Breakdown

1. **Landing & Admissions**: High-quality visual sliders, live marquees, active bulletins, and dynamic statistics tracker widgets.
2. **About Us Desk**: Message from the Principal, milestones progression, and STEM pedagogy descriptions.
3. **Events Gallery**: Responsive grid supporting video lightboxes and YouTube iframe playback.
4. **Secure Result Transcript Checker**: Dual query parameters (Roll Number, Class, Assessment Term) returning a watermarked print-formatted report. Hitting "Print Transcript" formats the page on a pristine letterhead.
5. **Direct Navigation Channels**: Prefilled clickable WhatsApp triggers routing directly to `+92 344 9757557` with real-time Google Maps campus navigation.
