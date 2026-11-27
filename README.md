# Deepak Desai Gannamaneni — Engineering Portfolio

A modern, high-performance, animated single-page portfolio website showcasing work as an **AI / Machine Learning / Cloud Engineer**.

Built with **Vite**, **React 18**, **Tailwind CSS**, **Framer Motion**, **GSAP ScrollTrigger**, and **Lenis Smooth Scroll**. Designed for zero-lag performance on free static hosting platforms (Vercel, Netlify, Cloudflare Pages, AWS S3 / CloudFront).

---

## ⚡ Tech Stack & Performance Highlights

- **Vite & React 18**: Ultra-fast build times, tree-shaking, and code-split chunks.
- **Tailwind CSS**: Modern utility styling, minimal CSS footprint (~6.4 KB gzip).
- **Framer Motion**: Smooth scroll reveals, layout animations for project filter tabs, and modal transitions with hardware-accelerated transforms and opacity.
- **GSAP with ScrollTrigger**: Minimal, showpiece hero depth effects loaded lazily.
- **Lenis Smooth Scroll**: Buttery-smooth scrolling with support for `prefers-reduced-motion`.
- **Zero Heavy 3D / Particle Overhead**: Avoids heavy Three.js or canvas libraries to ensure 60fps mobile performance and fast LCP/FCP.
- **Optimized WebP Assets**: All screenshots and images converted to modern WebP format with explicit dimensions to eliminate Cumulative Layout Shift (CLS).

---

## 📂 Project Structure

```
Portfolio/
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── tri-voice-agents/      # Real screenshots (thumbnail, session-screen, Language Coach)
│       ├── cloudvote/             # AWS Serverless Polling Platform assets
│       ├── pathfinder/            # Multi-Agent Web Traversal assets
│       ├── satellite-road-graph/  # CVPR satellite road extraction research assets
│       ├── power-bi/              # 8 Interactive BI dashboards assets
│       ├── hospital-management/   # Full-stack healthcare portal assets
│       ├── social-distancing/     # YOLOv8 Computer Vision assets
│       ├── cricket-predictor/     # ML Regression match prediction assets
│       ├── social-media-automation/# n8n multi-channel automation assets
│       ├── gym-management/        # PostgreSQL DBMS & Node.js backend assets
│       ├── problem-solving/       # LeetCode, CodeChef, Codeforces, AtCoder, GFG & GitHub graphs
│       └── streaks/               # LinkedIn Games Streaks (Queens, Zip, Sudoku, Patches, Wend)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Sticky navigation with theme toggle & mobile drawer
│   │   ├── Hero.jsx               # Headline, typing text rotation, CTA buttons & GSAP depth
│   │   ├── Stats.jsx              # Count-up animated numbers (727+ solved, 662d streak)
│   │   ├── Projects.jsx           # Filter tabs & glass project cards
│   │   ├── ProjectModal.jsx       # Code-split modal with image carousel & full project story
│   │   ├── Skills.jsx             # All 7 categorized technical competencies
│   │   ├── ProblemSolving.jsx     # Profile badges, contest ratings & submission heatmaps
│   │   ├── Streaks.jsx            # LinkedIn daily games streaks showcase
│   │   ├── GitHubSection.jsx      # GitHub activity graph & pinned repositories
│   │   ├── Education.jsx          # IIITDM Kurnool, NxtWave, academic scores & hackathons
│   │   ├── Contact.jsx            # Direct mailto CTA & copy email button
│   │   └── Footer.jsx             # Copyright & back-to-top button
│   ├── data/
│   │   └── portfolioData.js       # Master dataset of projects, skills, links & education
│   ├── utils/
│   │   └── smoothScroll.js        # Lenis smooth scrolling helper
│   ├── App.jsx
│   ├── index.css                  # Tailwind styles & glass card definitions
│   └── main.jsx
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 🖼️ How to Swap Images & Screenshots

All visual assets reside inside `public/assets/<folder-name>/`. To replace any placeholder with your own screenshot:

1. **Take your screenshot** (recommended resolution: 1200×675 px or 16:9 aspect ratio for cards; square 800×800 px for streaks).
2. **Convert to WebP** (or leave as PNG/WebP) and rename it to match the expected filename:
   - **CloudVote**:
     - `public/assets/cloudvote/thumbnail.webp` (Card thumbnail & slide 1)
     - `public/assets/cloudvote/results-screen.webp` (Slide 2: Voting results & Cognito)
     - `public/assets/cloudvote/architecture.webp` (Slide 3: AWS Architecture)
   - **Pathfinder**:
     - `public/assets/pathfinder/thumbnail.webp`
     - `public/assets/pathfinder/agents-view.webp`
   - **Satellite Road Graph**:
     - `public/assets/satellite-road-graph/thumbnail.webp`
     - `public/assets/satellite-road-graph/bezier-topo.webp`
   - **Power BI Portfolio**:
     - `public/assets/power-bi/thumbnail.webp`
     - `public/assets/power-bi/bank-analytics.webp`
   - **Hospital Management**:
     - `public/assets/hospital-management/thumbnail.webp`
     - `public/assets/hospital-management/appointments.webp`
   - **Problem Solving & Streaks**:
     - `public/assets/problem-solving/leetcode-overview.webp`
     - `public/assets/problem-solving/github-contributions.webp`
     - `public/assets/streaks/queens-streak.webp`
3. Drop the new file into the respective folder. Vite will immediately serve the updated asset!

---

## 📝 How to Edit Projects, Skills or Links

All text, bullets, links, and project descriptions are centralized in **`src/data/portfolioData.js`**:

- **To add or update a project**: Edit the `projectsData` array. Set `liveUrl` or `githubUrl` to null if not available (buttons will automatically hide cleanly).
- **To update skills**: Edit the `skillsData` array under the appropriate category.
- **To update competitive coding numbers**: Update `statsData` or `problemSolvingPlatforms`.

---

## 🚀 Local Development

```bash
# Navigate to portfolio directory
cd Portfolio

# Install dependencies (already installed)
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 🌐 Deploy Free to Vercel or Netlify

### Deploy on Vercel:
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **"New Project"**.
3. Import your GitHub repository.
4. Set the **Root Directory** to `Portfolio`.
5. Framework Preset: **Vite**.
6. Build Command: `npm run build` | Output Directory: `dist`.
7. Click **Deploy**. Vercel provides a free global CDN, automatic HTTPS, and instant preview branches!

### Deploy on Netlify:
1. Sign in to [Netlify](https://www.netlify.com).
2. Click **"Add new site" -> "Import an existing project"**.
3. Select your repository.
4. Base directory: `Portfolio`.
5. Build command: `npm run build`.
6. Publish directory: `Portfolio/dist`.
7. Click **Deploy Site**.

---

## 🔒 Privacy & Compliance

- **No phone numbers or roll numbers** are displayed on the public site.
- Academic achievements and percentages (JEE Mains 97.03 percentile, B.Tech CGPA 7.47, Narayana 95.7%, Viswabharathi 10.0 GPA) are respectfully showcased.
