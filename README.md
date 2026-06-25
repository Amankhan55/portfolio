# Amanulla Khan | Professional Portfolio Website

A premium, modern, and highly interactive single-page portfolio website showcasing the credentials, skills, and career milestones of **Amanulla Khan**, a Senior Frontend Developer and UI & Tech Lead with over 8 years of enterprise experience.

Built with **Angular 22**, **TypeScript**, and the latest **Tailwind CSS v4**, this application features a sleek dark-mode-first aesthetic, fluid glassmorphic layouts, micro-animations, and unique interactive playgrounds.

---

## 🚀 Live Interactions & Core Features

### 1. Dynamic Typist Hero Section
- A bold, minimal welcome view featuring a custom looping typing animation showcasing professional titles ("Frontend Architect", "UI & Tech Lead", etc.).
- Backed by randomized floating background neon glow orbs (`blur-3xl`) and an absolute CSS-grid pattern layout.
- Provides prominent, glowing Call-To-Action buttons, including a native **Download CV** action.

### 2. Interactive Split-Pane Experience Timeline
- A sophisticated, responsive dashboard replacing generic static timelines.
- Clickable sidebar tabs for major career chapters (**Cognizant**, **PwC**, **Tata Consultancy Services**).
- Clicking a tab dynamically updates the detail pane, sliding in achievements, key responsibilities, and specific integrated technology tags.
- Fully optimized to stack vertically into a streamlined timeline on mobile displays.

### 3. Modular Bento Grid (Skills Showcase)
- A modern, responsive bento grid structure organizing capabilities logically.
- Categorized cards for **Frontend Development**, **Backend & Cloud**, **Leadership**, and **Testing & Tools**.
- **AI-Powered Developer Workflow Card**: Dedicated highlight of forward-ready practices (Cursor, Copilot, ChatGPT) demonstrating how prompt-driven engineering improves dev efficiency by up to 30%.
- Subtle glow borders that highlight cards dynamically upon hover.

### 4. Retro-Futuristic CLI Developer Console
- A macOS-style retro terminal emulator built into the page.
- Users can type interactive CLI commands or click suggestion shortcut chips to query credentials directly from the command line.
- Supported console commands:
  - `help`: Lists all available operations.
  - `about`: High-level profile summary.
  - `skills`: Categorized list of technical skills.
  - `experience`: Full text-based career history.
  - `accomplishments`: High-impact career milestones.
  - `contact`: Direct connection links (Email, Phone, LinkedIn, GitHub).
  - `resume` / `download`: Programmatically triggers a native resume PDF download.
  - `clear`: Clears the console logs.
- Automatic scroll tracking ensuring the active line is always focused.

### 5. High-Impact Accomplishments Grid
- Visual cards displaying major career milestones, such as leading a Global Automotive Platform UI build or parallel multi-project delivery.
- Large, blurred, low-opacity metric overlays (e.g. `30%`) that light up on hover.

### 6. Seamless Brand Assets & Navigation
- **Custom Brand Logo**: Integrated custom-designed glowing hexagonal **"AK UI Developer" monogram** logo in the header and footer.
- **Glassmorphic Header**: Sticky top navigation bar with smooth-scroll page anchors and an animated glowing "Available for roles" status dot.
- **Robust SEO**: Configured with professional index titles, keyword listings, and descriptive metadata tags.

---

## 🛠️ Technical Stack & Tools

- **Framework**: Angular 22 (using standalone components, signals, effects, and modern control flow)
- **Styling**: Tailwind CSS v4 (using CSS-first `@theme` variables, CSS keyframe animations, and custom utility classes)
- **Programming Language**: TypeScript / ES6+ JavaScript
- **Package Manager**: npm
- **Build Engine**: Vite / Angular Application Builder

---

## 📂 Project Structure

```text
portfolio/
├── public/                 # Static assets folder
│   ├── favicon.ico         # Page tab icon
│   ├── logo.png            # Custom neon brand logo
│   └── resume.pdf          # Your downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── components/     # Standalone interface components
│   │   │   ├── header/     # Floating navigation header
│   │   │   ├── hero/       # Typing intro and header CTAs
│   │   │   ├── bento/      # Modular skills bento grid
│   │   │   ├── experience/ # Interactive timeline dashboard
│   │   │   ├── accomplishments/ # Milestone cards
│   │   │   ├── terminal/   # Retro CLI console emulator
│   │   │   └── footer/     # Social links and copyright
│   │   ├── services/       # Core services and business logic
│   │   │   ├── portfolio.service.ts # Centralized resume data store
│   │   │   └── terminal.service.ts  # CLI parser and command history
│   │   ├── app.ts          # Main App module registration
│   │   └── app.html        # SPA layout composition
│   ├── index.html          # Main HTML5 page template (SEO metadata)
│   ├── main.ts             # Application entry bootstrap
│   └── styles.css          # Global styles & Tailwind CSS v4 config
├── angular.json            # Workspace settings & asset configurations
├── package.json            # Node project metadata and script commands
└── tsconfig.json           # TypeScript configuration
```

---

## 🚀 Getting Started

To preview and develop the portfolio website locally, follow these steps:

### 1. Install Dependencies
Navigate to the project root directory and install all required packages:
```bash
npm install
```

### 2. Run the Development Server
Launch the Angular development server:
```bash
npm run start
```
*Note: The CLI might also be run via `npx ng serve`.*

Once compilation is complete, open your web browser and navigate to:
**[http://localhost:4200](http://localhost:4200)**

### 3. Build for Production
To compile a highly optimized, production-ready static bundle:
```bash
npm run build
```
The output files will be generated inside the `dist/portfolio/browser/` directory, ready to be deployed to any static hosting provider (GitHub Pages, Vercel, Netlify, Firebase, etc.).

---

## 📄 Customizing Content

All professional data displayed across the website (including skills, bio, job details, phone, email, and social links) is centrally configured inside a single file:
👉 **[src/app/services/portfolio.service.ts](file:///Users/amanullakhan/Developer/portfolio/src/app/services/portfolio.service.ts)**

To personalize the portfolio with your own details, simply open this file and update the values inside the `personalInfo`, `skillCategories`, `experiences`, and `accomplishments` signals.
