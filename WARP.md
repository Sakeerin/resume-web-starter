# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project overview
- Stack: React 18 with Vite, Tailwind CSS v4, PostCSS
- Entrypoint: src/App.jsx with component-based architecture
- Data: Resume content in src/data/resumeData.js for easy editing
- Goal: Modern, accessible, print-friendly résumé with PDF export capability

Common commands (Windows PowerShell)
- Install dependencies:
```powershell path=null start=null
npm.cmd install
```
- Start development server:
```powershell path=null start=null
npm.cmd run dev
# Opens at http://localhost:5173/ (or next available port)
```
- Build for production:
```powershell path=null start=null
npm.cmd run build
```
- Preview production build:
```powershell path=null start=null
npm.cmd run preview
```
- Export to PDF (after building, using Edge):
```powershell path=null start=null
npm.cmd run build
$edge = "$env:ProgramFiles (x86)\Microsoft\Edge\Application\msedge.exe"
$in   = "http://localhost:4173/"
Start-Process powershell -ArgumentList "npm.cmd run preview" -WindowStyle Hidden
Start-Sleep -Seconds 3
& $edge --headless=new --disable-gpu --print-to-pdf="resume.pdf" $in
Stop-Process -Name "node" -Force -ErrorAction SilentlyContinue
```

Notes on build/lint/tests
- Build: Vite handles bundling with `npm.cmd run build`
- Lint/format: No ESLint/Prettier configured yet
- Tests: No test framework configured yet

High-level architecture and structure
- src/App.jsx
  - Main app component that orchestrates all resume sections
  - Imports data from src/data/resumeData.js
  - Maintains semantic HTML with accessibility attributes
  - Skip link for keyboard navigation
  
- src/data/resumeData.js
  - Single source of truth for all resume content
  - Structured JSON object with personal info, experience, projects, skills, education
  - Easy to edit without touching component code
  
- src/components/
  - Header.jsx: Personal info, contact links, PDF download button
  - Summary.jsx: Professional summary section
  - Experience.jsx: Work history with bullets and tech stack
  - Projects.jsx: Portfolio/side projects with links
  - Skills.jsx: Two-column skills categorization
  - Education.jsx: Academic background
  - Footer.jsx: Copyright and last updated timestamp
  
- Styling approach
  - Tailwind CSS v4 with PostCSS
  - Custom color palette defined in tailwind.config.js (resume-* colors)
  - Print-specific utilities for clean PDF export
  - Responsive design with md: breakpoint for skills columns
  
- Key features preserved from original
  - Semantic HTML with ARIA labels
  - Print-friendly layout with @media print styles
  - Accessible skip link
  - Download PDF button triggers window.print()
  - Clean, professional design with customizable colors
  
- Static file backup
  - Original HTML/CSS/JS files preserved in backup-static/ folder

Customization workflow
1. Edit src/data/resumeData.js with your information
2. Adjust colors in tailwind.config.js if desired
3. Run `npm.cmd run dev` to preview changes
4. Build with `npm.cmd run build` for deployment

Deployment options
- GitHub Pages: Build to dist/, deploy that folder
- Vercel/Netlify: Auto-builds from repository
- Any static host: Upload dist/ folder contents after building

Operational guidance for Warp
- Index the entire repository except node_modules/ and dist/
- Use npm.cmd instead of npm on Windows PowerShell
- When editing, focus on src/data/resumeData.js for content changes
- Component changes should maintain accessibility and print styles