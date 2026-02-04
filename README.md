## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

# PartSelect Chat Assistant Case Study

A modern, context-aware AI chatbot built for the PartSelect case study. The assistant helps users find parts for appliances, check compatibility, and troubleshoot issues using natural language.

## 🚀 Overview

This project implements a Full-Stack AI Agent with the following core capabilities:
- **Natural Language & Intent Recognition**: Understands "Search", "Troubleshoot", "Install", and "Compatibility" intents.
- **Context Awareness**: Handles follow-up questions with pronouns (e.g., *"Is **it** compatible?"*) by tracking the conversation state implicitly.
- **Robust Parsing**: Custom regex engine (No external LLM dependency) for reliable part/model extraction.
- **Modern UI**: A minimalist, clean interface ("Just a chat box") with a floating input bar and rounded messaging UI.

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Brand colors: Dark Blue `#004B7A`, Orange `#F99D1C`)
- **Icons**: Lucide React
- **Mock Data**: Custom in-memory database (`lib/data/mock-db.ts`) simulating a real catalog.

## ✨ Key Features

### 1. Context-Aware Conversations (Hidden Context)
The agent tracks the "active product" even when product cards are not displayed (e.g., during installation advice).
- **User**: "How do I install PS11752778?" (Text response only)
- **User**: "Is **it** compatible with my model?" 
- **System**: Resolves "it" -> `PS11752778` and checks compatibility.

### 2. Compatibility Checking
Validates parts against model numbers with "Safety First" logic.
- **Strict Matching**: Ensures parts are explicitly listed for a model.
- **Cross-Category Checks**: Correctly identifies mismatches (e.g., Fridge Part vs. Dishwasher Model).

### 3. Smart Troubleshooting
Diagnoses appliance issues based on symptoms.
- "Ice maker not working" -> Suggests Ice Maker Assembly.
- "Oven not heating" -> Suggests Bake Element.

### 4. Modern "Chat Box" UI
- Completely standalone interface (No headers/footers).
- Floating "Pill" input area.
- Clean, avatar-free message bubbles (`rounded-2xl`).

## 📂 Project Structure

```
frontend/
├── app/
│   ├── api/chat/route.ts       # 🧠 Core Agent Logic (Intents, Context, Tools)
│   └── page.tsx                # Main Chat Page
├── components/ui/chat/
│   ├── ChatInterface.tsx       # Chat State & Context Management
│   ├── MessageBubble.tsx       # Modern UI Component
│   └── ProductCard.tsx         # Product Visualization
└── lib/
    ├── agent/tools.ts          # Helper Functions
    └── data/mock-db.ts         # Mock Database (Products, Models, KB)
```

## ⚡️ Getting Started

1. **Install Dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Open Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## ✅ Verification

The system has been verified against the case study requirements:
1.  **Installation Help**: Verified steps for `PS11752778`.
2.  **Compatibility**: Verified Part <-> Model compatibility logic.
3.  **Troubleshooting**: Verified symptom-to-part suggestion flow.
4.  **UI Modernization**: Verified removal of global headers/footers.

*See `walkthrough.md` for detailed verification logs and screenshots.*
