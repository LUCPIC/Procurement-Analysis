# PROCAN Procurement & Project Control (ConstructAI)

> **AI-Powered Construction Project Management, Procurement Analysis, & EVM Controls Platform**

[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Google Gemini API](https://img.shields.io/badge/Google_Gemini-2.5_/_3-4285F4?logo=google)](https://ai.google.dev/)

---

## 📌 Overview

**PROCAN Procurement Analysis** (ConstructAI) is a comprehensive web-based platform tailored for Senior Quantity Surveyors, Project Managers, Contract Administrators, and EPC Directors. It bridges modern project management controls (CAPEX/OPEX) with Google Gemini AI intelligence for automated risk analysis, tender compliance, Earned Value Management (EVM), and legal claim drafting.

---

## ✨ Key Features

- 📊 **Interactive Executive Dashboard**: Real-time CPI, SPI, budget variance, completion progress, and interactive chart visualizations.
- 🤖 **AI-Driven Project Controls**: 
  - **Tender Compliance Analysis**: RICS & FIDIC compliance checks for scope ambiguity and missing KPIs.
  - **Risk Assessment & Mitigation**: PMI-aligned critical risk identification and strategy recommendations.
  - **Claim Letter Drafting**: Automated formal notice of claim drafting (FIDIC Clause 20.1 aligned).
  - **AI EVM Intelligence**: Discrepancy detector comparing user-perceived vs. true AI-analyzed CPI/SPI indexes.
- 🏗️ **BIM 3D Model Viewer**: Interactive 3D element rendering, property inspector, collision check, and material breakdown.
- 📋 **Contract & Tender Hub**: Track CAPEX/OPEX contracts, FIDIC/NEC/JCT types, payment terms, and vendor performance.
- 💰 **Cost & Schedule Management**: Earned Value Management tracking (BCWS, BCWP, ACWP) and gantt task float monitoring.
- 📂 **Multi-Document Data Hub**: Analyze uploaded EPC documents (contracts, schedules, change orders, bonds, insurance).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS
- **Visualization**: Recharts, Lucide Icons
- **AI Intelligence**: `@google/genai` (Gemini 2.5 Flash & Gemini 3 Pro)

---

## 🚀 Quick Start Guide

### 1. Prerequisites
Ensure you have the following installed on your system:
- **Node.js**: v18.0 or higher ([Download Node.js](https://nodejs.org/))
- **Git**: [Download Git](https://git-scm.com/)

---

### 2. Clone the Repository
Open your terminal or command prompt and run:
```bash
git clone https://github.com/LUCPIC/Procurement-Analysis.git
cd Procurement-Analysis
```

---

### 3. Install Dependencies
Install all project dependencies using npm:
```bash
npm install
```

---

### 4. Configure Environment Variables (Optional for AI Features)
To enable Gemini AI features (Tender compliance, Risk assessment, Claim drafting):
1. Get a free API key from [Google AI Studio](https://aistudio.google.com/).
2. Create a `.env` file in the project root directory:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```

---

### 5. Launch Local Development Server
Start the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to: **`http://localhost:3000`**

---

## 📦 Scripts Overview

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local dev server on port 3000 |
| `npm run build` | Builds optimized production bundle in `/dist` |
| `npm run preview` | Previews the production build locally |

---

## 📁 Directory Structure

```
Procurement-Analysis/
├── components/
│   ├── BIMViewer.tsx             # 3D BIM model viewer & element inspector
│   ├── Contracts.tsx             # Contract management & tender tracking
│   ├── CostSchedule.tsx          # EVM cost & schedule control panel
│   ├── Dashboard.tsx             # Main executive project KPI dashboard
│   ├── DataHub.tsx               # Document upload & multi-file parser
│   ├── PerformanceAnalytics.tsx  # True AI vs perceived EVM index analytics
│   ├── Procurement.tsx           # Vendor procurement & RFQ tracking
│   ├── RiskRegister.tsx          # PMI risk register & mitigation planner
│   └── Settings.tsx              # API keys & application settings
├── services/
│   └── geminiService.ts          # Google Gemini AI SDK integration
├── App.tsx                       # Main application router & state manager
├── index.html                    # HTML entry point with Tailwind CDN
├── index.css                     # Global styles & Tailwind directives
├── index.tsx                     # React application root DOM renderer
├── vite.config.ts                # Vite config & environment binding
└── package.json                  # Dependencies & scripts
```

---

## 🔗 Connecting Antigravity to GitHub

To manage this repository directly within Google Antigravity and push/pull updates to GitHub:

### Step 1: Configure Git User & Credentials in Terminal
Ensure Git is configured with your GitHub account:
```bash
git config --global user.name "Your GitHub Username"
git config --global user.email "your.email@example.com"
```

### Step 2: Verify GitHub Remote Repository
Check the remote repository connection:
```bash
git remote -v
```
*(Should output `origin https://github.com/LUCPIC/Procurement-Analysis.git`)*

### Step 3: Push Changes to GitHub
When you make updates in Antigravity, stage and push them with:
```bash
git add .
git commit -m "Update documentation and styles"
git push origin main
```

---

## 📄 License

This project is licensed under the MIT License.
