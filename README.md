# Chilukuri Chanukya Chandra — Premium Software Engineer Portfolio

A premium, recruiter-focused personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Express.js. Designed to communicate full-stack MERN development, AI agent engineering, and competitive programming achievements within the first 30 seconds.

## 👨‍💻 About

**Chilukuri Chanukya Chandra** — Software Engineer | Full-Stack MERN Developer | AI/ML Engineer | AI Agent Developer

Final-year B.Tech Information Technology student (8.35 CGPA) with 300+ LeetCode problems solved, enterprise AI agent experience (Salesforce Agentforce, ServiceNow AI), and full-stack MERN development experience.

- **Location:** Guntur, Andhra Pradesh, India
- **Email:** chandrachanukya924@gmail.com
- **Phone:** 9347556958
- **LinkedIn:** https://linkedin.com/in/chanukya-chandra-chilukuri
- **GitHub:** https://github.com/chanu2005-wq
- **LeetCode:** https://leetcode.com/chanu397

## 🚀 Features

- **Premium blue design system** — Deep navy (#071426), royal blue (#2563EB), bright blue (#3B82F6), cyan (#38BDF8)
- **SylvaHero 3D integration** — Exact registered source from @designcodeio/threeui, transformed to blue theme
- **Reusable animations** — TerminalLoader, CloudLoader, StatsGrid, ToggleSwitch
- **Interactive components** — ShiningButton, AnimatedTabs, ShapeWaves
- **Resume-accurate content** — All data sourced from the resume, no fabricated claims
- **Three featured projects** — AutoMate, AI-Powered Blog Platform, AI CRM Dashboard
- **Express backend** — Health check, projects API, contact form with validation
- **Responsive design** — Tested at 360px, 390px, 768px, 1024px, 1440px, 1920px
- **Accessibility** — Semantic HTML, keyboard navigation, ARIA labels, focus-visible styles, reduced-motion support

## 📁 Folder Structure

```
portfolio/
├── client/                 # Vite + React + Tailwind frontend
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── icons.svg
│   │   ├── images/         # Place example.png here for portrait
│   │   └── landing-pages/  # SylvaHero canonical source & assets
│   │       ├── inner-green-3d.html
│   │       └── inner-green-assets/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── animations/     # TerminalLoader, CloudLoader, StatsGrid, ToggleSwitch
│   │   │   ├── ui/             # ShiningButton, AnimatedTabs, ShapeWaves
│   │   │   ├── About.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── BrandIcons.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProjectModal.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Skills.jsx
│   │   │   └── TrustStrip.jsx
│   │   ├── data/
│   │   │   ├── certifications.js
│   │   │   ├── experience.js
│   │   │   ├── personal.js
│   │   │   ├── projects.js
│   │   │   └── skills.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css         # Blue design system tokens
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   └── .env.production
│
├── server/                 # Express.js backend
│   ├── config/
│   │   └── env.js
│   ├── controllers/
│   │   ├── contactController.js
│   │   └── projectController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── notFoundHandler.js
│   ├── routes/
│   │   ├── contactRoutes.js
│   │   ├── healthRoutes.js
│   │   └── projectRoutes.js
│   ├── services/
│   │   ├── contactService.js
│   │   └── projectService.js
│   ├── utils/
│   │   └── validation.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── package.json            # Root workspace scripts
├── vercel.json             # Vercel frontend deployment config
├── render.yaml             # Render backend deployment config
├── .gitignore
└── README.md
```

## 🛠 Technology Stack

### Frontend
- React 19, Vite 8, Tailwind CSS 4
- Framer Motion (animations)
- Lucide React (icons)
- @designcodeio/threeui (SylvaHero 3D)
- Three.js (via SylvaHero runtime)

### Backend
- Express.js 4
- CORS, dotenv

### Design System
- Deep Navy: #071426
- Main Background: #0A1628
- Royal Blue: #2563EB
- Bright Blue: #3B82F6
- Cyan: #38BDF8

## 📋 Sections

1. Navigation
2. Hero / Introduction (with SylvaHero 3D + AI Engineering System portrait card)
3. Professional Statistics (300+ LeetCode, 2 Enterprise AI Workflows, 3 Projects, 5 Certifications)
4. About Me
5. Technical Skills (categorized per resume)
6. Professional Experience (ServiceNow Intern, AI/ML Intern)
7. Featured Projects (AutoMate, AI Blog, AI CRM Dashboard)
8. AI and Engineering Showcase
9. Education (B.Tech IT, Intermediate, 10th Standard)
10. Certifications (5 resume-verified)
11. DSA / LeetCode Achievements (300+)
12. Contact (with backend API integration)
13. Footer

## 🔧 Local Setup

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd portfolio

# Install root dependencies (includes concurrently for dev)
npm install

# Install client dependencies
cd client && npm install

# Install server dependencies
cd ../server && npm install

# Return to root
cd ..
```

### Environment Configuration

Copy the example files and configure:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

**client/.env:**
```
VITE_API_URL=http://localhost:5001/api
```

**server/.env:**
```
PORT=5001
NODE_ENV=development
CLIENT_URL=http://localhost:5173
CONTACT_EMAIL=chandrachanukya924@gmail.com
```

### Running

**Development (both client and server):**
```bash
npm run dev
```

**Client only:**
```bash
npm run dev:client
```

**Server only:**
```bash
npm run dev:server
```

**Production build (client):**
```bash
npm run build
```

**Start server in production:**
```bash
npm start
```

### Required Assets (add manually)

1. **Resume PDF:** Place at `client/public/resume.pdf` (referenced as `/resume.pdf`)
2. **Portrait image:** Place at `client/public/images/example.png` (referenced as `/images/example.png`)

## 📡 API Documentation

### Base URL
Development: `http://localhost:5001/api`

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check — returns service status |
| GET | `/api/projects` | Returns list of 3 featured projects |
| POST | `/api/contact` | Contact form submission — validates and logs |

### Contact Form Payload

```json
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "message": "string (required, min 10 chars)"
}
```

### Response Format

All responses use consistent JSON format:
```json
{
  "success": true,
  "data": null,
  "message": "optional message"
}
```

Error responses:
```json
{
  "success": false,
  "error": "error message",
  "errors": { "field": "error detail" }
}
```

**Note:** The contact endpoint logs submissions but does not send email. A real email service (Resend, SendGrid, SMTP) must be configured before claiming successful email delivery.

## 🚀 Deployment

### Frontend (Vercel)

1. Connect your GitHub repository to Vercel
2. Configure build command: `cd client && npm run build`
3. Configure output directory: `client/dist`
4. Set environment variable: `VITE_API_URL` to your backend URL
5. Add `vercel.json` (included in repo) for route configuration

### Backend (Render)

1. Connect your GitHub repository to Render
2. Use `render.yaml` (included in repo) for configuration
3. Build command: `cd server && npm install`
4. Start command: `cd server && npm start`
5. Set environment variables: `PORT`, `NODE_ENV`, `CLIENT_URL`, `CONTACT_EMAIL`

## 🧪 Testing

### Build Check
```bash
cd client && npm run build
```

### Lint Check
```bash
cd client && npm run lint
```

### Server Check
```bash
cd server && npm start
# Then test:
curl http://localhost:5001/api/health
curl http://localhost:5001/api/projects
```

### Responsive Breakpoints Tested
- 360px, 390px (mobile)
- 768px (tablet)
- 1024px, 1440px, 1920px (desktop)

## 🔒 Security

- CORS configured with configurable origin
- Input validation on contact form
- Centralized error handling (no stack traces in production)
- No committed `.env` files (`.env.example` only)
- No exposed API credentials
- No unnecessary database or authentication complexity

## 📜 License

MIT
