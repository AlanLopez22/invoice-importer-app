# 🧾 Invoice Manager — Modern React Setup (2025)

This version uses **the latest stable tech stack (as of November 2025)** with full TypeScript support, Auth0 authentication, XML invoice import, and PDF generation.

## 🧩 Tech Stack

| Feature | Library | Version (as of Nov 2025) |
|----------|----------|---------------------------|
| UI Framework | React | 19.x |
| Routing | React Router | 7.x |
| State Management | Zustand | 5.x |
| Animations | Framer Motion | 12.x |
| Authentication | Auth0 React SDK | 2.8.x |
| Styling | Tailwind CSS | 4.1.x |
| Build Tool | Vite | 7.x |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/invoice-manager-react.git
cd invoice-manager-react
```

### 2️⃣ Initialize project
Make sure you have **Node.js ≥ 20.x** and **npm ≥ 10.x** installed.
```bash
npm install
```

### 3️⃣ Configure Auth0
Create a `.env` file in your project root:
```bash
VITE_AUTH0_DOMAIN=your-auth0-domain.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
```

### 4️⃣ Run development server
```bash
npm run dev
```
Visit [http://localhost:5173](http://localhost:5173).

---

## 📂 Project Structure
```
📦 invoice-manager-react
├── src/
│   ├── components/
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── CustomersPage.tsx
│   │   └── InvoicesPage.tsx
│   ├── store/
│   │   └── useStore.ts
│   ├── utils/
│   │   ├── pdf.ts
│   │   └── xml.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env
├── package.json
└── vite.config.ts
```

---

## 🧠 Key Features
- ✅ Secure login with Auth0
- 📦 XML-based invoice import
- 🧾 PDF invoice export (via jsPDF)
- 💾 Global state with Zustand
- ⚡ Modern UI powered by Tailwind & Framer Motion
- 🌙 Dark mode ready

---

## 🧱 Build for Production
```bash
npm run build
npm run preview
```

This creates a fully optimized build in the `/dist` directory.
