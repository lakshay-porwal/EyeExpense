# EyeExpense 👁️💸

**EyeExpense** is a premium, beautifully designed AI-powered personal finance dashboard built with modern web technologies. 

Designed for speed, privacy, and user experience, EyeExpense operates entirely within your browser utilizing `localStorage` to perfectly securely save your data without the need for an external backend server.

---

## ✨ Features

- **Multi-View Application Architecture:** Enjoy a seamless SPA experience modeled after professional iOS/Android structural design including a persistent Sidebar and a Mobile Bottom Tab Bar.
- **Dynamic Time Filtering:** View your ledger through the lens of *This Week*, *This Month*, *Last Month*, *This Year*, or *All Time*. Chart axes dynamically adjust logic perfectly.
- **AI Financial Assistant (Goku):** An integrated Gemini-powered AI chatbot (`gemini-2.5-flash`) specifically prompt-engineered to instantly analyze your expense JSON payload and answer complex mathematical logic regarding your spending habits right from the Dashboard.
- **Responsive Layout:** Exquisitely handles ultra-wide desktops and mobile screens precisely.
- **Visuals & Theming:** Deep, native support for CSS glassmorphism, fully automated Light/Dark mode transitions, and beautiful custom micro-animations.
- **Smart Tracking UI:** Create, edit, search, filter, sort, and export (CSV) all of your transactions within moments. Set universal native string prefixes to localize numbers out of the box (e.g., $, €, £, ₹).

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS V4 (utilizing extensive `@custom-variant` class logic)
- **Icons:** Lucide React
- **Charts:** Recharts
- **AI Engine:** `@google/generative-ai` (Gemini API)
- **Date & Mathematics:** `date-fns`
- **Notifications:** Sonner

## 🚀 Getting Started

### 1. Installation

Clone the repository and install the Node.js dependencies:

```bash
git clone https://github.com/your-username/eye-expense.git
cd eye-expense
npm install
```

### 2. Configure the Gemini AI (Optional but Recommended)

```env
VITE_GEMINI_API_KEY=your_copied_api_key_here
```

### 3. Start Development Server

Run the Vite development server to launch the client on `localhost`:

```bash
npm run dev
```

### 4. Build for Production

Compile the web application artifacts into static HTML/CSS/JS for rapid deployment (Netlify, Vercel, etc):

```bash
npm run build
```

---

*Built collaboratively to explore the limits of modern browser caching, UI/UX aesthetics, and intelligent integrations.*
