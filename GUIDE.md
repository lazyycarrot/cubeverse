# 🎲 CubeVerse — Complete Beginner's Guide

> A premium interactive 3D Rubik's Cube experience built with React + Three.js

---

## 📁 Folder Structure

```
cubeverse/
├── public/
│   └── cube.svg              ← Browser tab favicon (the little cube icon)
├── src/
│   ├── components/
│   │   ├── RubiksCubeCanvas.jsx   ← The 3D cube (Three.js magic lives here)
│   │   ├── ControlsPanel.jsx      ← Scramble/Solve/Reset buttons + move buttons
│   │   ├── HeroSection.jsx        ← "CubeVerse" title at the top
│   │   ├── ParticlesBackground.jsx← Floating particle effects
│   │   ├── SolvedCelebration.jsx  ← 🎉 popup when cube is solved
│   │   └── Footer.jsx             ← Bottom tips bar
│   ├── hooks/
│   │   └── useCube.js             ← All cube state logic (timer, moves, scramble)
│   ├── utils/
│   │   └── cubeLogic.js           ← Pure cube math (rotate faces, scramble, solve)
│   ├── App.jsx                    ← Main layout that connects everything
│   ├── index.css                  ← All global styles and animations
│   └── main.jsx                   ← Entry point (you won't need to touch this)
├── index.html                     ← HTML shell page
├── vite.config.js                 ← Build tool config
└── package.json                   ← Project dependencies list
```

---

## 🚀 Step 1: Install Node.js

Node.js is the JavaScript runtime you need to run this project locally.

### Windows:
1. Go to https://nodejs.org
2. Click the big green **LTS** button (Long Term Support — most stable)
3. Download the `.msi` installer and run it
4. Click "Next" through all the steps, keep all defaults checked
5. Restart your computer after installation

### Mac:
**Option A — Easiest (direct download):**
1. Go to https://nodejs.org
2. Download the **LTS macOS Installer** (`.pkg` file)
3. Run it and follow the prompts

**Option B — Using Homebrew (recommended for developers):**
```bash
# Install Homebrew first (if you don't have it):
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Then install Node.js:
brew install node
```

### Linux (Ubuntu/Debian):
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### ✅ Verify installation:
Open a terminal (Mac: `Cmd+Space` → type "Terminal" → Enter) and run:
```bash
node --version    # Should print something like: v22.x.x
npm --version     # Should print something like: 10.x.x
```
If both print version numbers, you're good!

---

## 📦 Step 2: Create the Project

Open your terminal and run these commands one at a time:

```bash
# Navigate to where you want the project (e.g., your Desktop)
cd ~/Desktop

# Create a new Vite + React project called "cubeverse"
npm create vite@latest cubeverse -- --template react

# Move into the project folder
cd cubeverse
```

You should now see a `cubeverse/` folder on your Desktop.

---

## ⬇️ Step 3: Install Dependencies

Copy ALL the source files from this project into your `cubeverse/src/` folder (replace existing ones), then run:

```bash
# Install base dependencies (listed in package.json)
npm install

# Install the 3D / animation libraries
npm install @react-three/fiber @react-three/drei three framer-motion

# Install Tailwind CSS v4 and its Vite plugin
npm install tailwindcss @tailwindcss/vite autoprefixer
```

**What each library does:**
| Library | What it does |
|---------|-------------|
| `three` | The 3D engine — renders the cube using WebGL |
| `@react-three/fiber` | Lets you write Three.js using React components |
| `@react-three/drei` | Pre-built 3D helpers (camera controls, lighting, etc.) |
| `framer-motion` | Smooth UI animations (button springs, fades, etc.) |
| `tailwindcss` | Utility CSS classes for layout and spacing |

---

## ▶️ Step 4: Run Locally

```bash
# Start the development server
npm run dev
```

You'll see output like:
```
VITE v6.x.x  ready in 400ms
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.x.x:5173/
```

Open `http://localhost:5173/` in your browser — your app is running! 🎉

**Hot reload:** Any time you save a file, the browser updates instantly.

To stop the server: press `Ctrl+C` in the terminal.

---

## 🔧 Step 5: Fixing Common Errors

### Error: `Cannot find module 'three'`
```bash
npm install three @react-three/fiber @react-three/drei
```

### Error: `Failed to resolve import "framer-motion"`
```bash
npm install framer-motion
```

### Error: `@import rules must precede all rules`
This is just a CSS warning, not a real error. It won't break anything. To fix it, in `src/index.css` make sure the `@import url(...)` line for Google Fonts comes **before** `@import "tailwindcss";`.

### Error: Port 5173 already in use
```bash
npm run dev -- --port 3000
```
Then open `http://localhost:3000` instead.

### White/blank screen in browser
Open browser DevTools (`F12` → Console tab) and look for red errors. Most common causes:
- Missing `import` statement — check the component file paths
- Syntax error — look for the line number in the error message

### Three.js canvas not showing
Make sure your browser supports WebGL. Test at: https://get.webgl.org/

### `npm install` fails with permission errors (Mac/Linux)
```bash
sudo npm install  # use sudo (requires your Mac login password)
```

---

## 🏗️ Step 6: Build for Production

When you're ready to share/deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized, minified files ready for hosting.

To preview the production build locally:
```bash
npm run preview
# Opens at http://localhost:4173
```

---

## 🌐 Step 7: Deploying Your Website

### 🔺 Deploy to Vercel (Recommended — fastest and free)

Vercel is the easiest way to deploy. It works directly with GitHub.

**Method A — Drag & Drop (no GitHub needed):**
1. Run `npm run build` to create the `dist/` folder
2. Go to https://vercel.com and create a free account
3. On your dashboard, look for "Import Project" or drag your `dist/` folder into the browser

**Method B — GitHub + Auto-deploy (recommended for ongoing development):**
1. Create a free account at https://github.com
2. Create a new repository, upload your `cubeverse/` folder
3. Go to https://vercel.com → Sign in with GitHub
4. Click "New Project" → Select your `cubeverse` repo
5. Set these settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy** — done! You get a live URL like `cubeverse.vercel.app`

Every time you push to GitHub, Vercel auto-redeploys. ✨

---

### 🟢 Deploy to Netlify

1. Run `npm run build`
2. Go to https://app.netlify.com
3. Drag the entire `dist/` folder into the Netlify drop zone
4. Your site is live instantly at a random URL like `amazing-cube-123.netlify.app`

**For custom domain + auto-deploy from GitHub:**
1. Connect GitHub repo in Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

---

### 📄 Deploy to GitHub Pages

1. Install the deployment helper:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts section:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Add to `vite.config.js`:
```js
export default defineConfig({
  base: '/cubeverse/',  // ← your repo name
  plugins: [react(), tailwindcss()],
})
```

4. Push your code to GitHub, then run:
```bash
npm run deploy
```

5. In GitHub: Settings → Pages → Source: `gh-pages` branch

Your site will be at: `https://yourusername.github.io/cubeverse/`

---

## 🎨 How to Customize

### Change the Background Colors

In `src/App.jsx`, find this section:
```jsx
background: 'linear-gradient(135deg, #ff6eb4 0%, #ff9a3c 55%, #ffd166 100%)',
```

Change the hex colors to whatever you like. Try:
- Ocean: `#00b4db 0%, #0083b0 100%`
- Purple: `#667eea 0%, #764ba2 100%`
- Sunset: `#f953c6 0%, #b91d73 100%`

### Change the Title

In `src/components/HeroSection.jsx`, find:
```jsx
<span className="text-shimmer">CubeVerse</span>
```
Replace `CubeVerse` with anything you want.

### Change the Subtitle

Same file, find:
```jsx
Drag to rotate · Click controls to twist · Solve the cube
```

### Change Cube Colors

In `src/components/RubiksCubeCanvas.jsx`, find the `COLOR_HEX` object:
```js
const COLOR_HEX = {
  U: '#f8f8f8', // white top face
  D: '#ffd700', // yellow bottom face
  F: '#ee2200', // red front face
  B: '#ff7700', // orange back face
  L: '#00aa44', // green left face
  R: '#1144ff', // blue right face
  X: '#1a1a1a', // black inner (don't change)
};
```
Change any of the hex colors to customize the cube faces.

### Change Fonts

In `src/index.css`, the Google Fonts import is at the top:
```css
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
```

Replace `Syne` (display/title font) or `DM+Sans` (body font) with any font from https://fonts.google.com. Then update the CSS variables and `font-family` references in the CSS.

### Adjust Scramble Difficulty

In `src/hooks/useCube.js`, find:
```js
const { cube, moves } = scrambleCube(initCube(), 20);
```
Change `20` to any number. Higher = harder scramble.

### Change Animation Speed

In `src/hooks/useCube.js`, the solve animation speed:
```js
await new Promise(r => setTimeout(r, 180));
```
Change `180` (milliseconds per move). Lower = faster solve animation.

### Adjust Particle Count / Style

In `src/components/ParticlesBackground.jsx`:
```js
for (let i = 0; i < 80; i++) particles.push(new Particle());
```
Change `80` to more or fewer particles.

To change particle colors, find the color array:
```js
this.color = ['255,255,255', '255,209,102', '255,154,60', '255,110,180'][...]
```

### Change 3D Lighting

In `src/components/RubiksCubeCanvas.jsx`, find the `Scene` component's lights:
```jsx
<ambientLight intensity={0.7} />
<directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
```
Increase `intensity` for brighter, decrease for dimmer. Change `color` prop for colored lighting.

---

## ➕ How to Add New Pages

1. Create a new component file, e.g. `src/pages/LeaderboardPage.jsx`
2. Install React Router: `npm install react-router-dom`
3. In `src/main.jsx`:
```jsx
import { BrowserRouter } from 'react-router-dom'
// wrap <App /> with <BrowserRouter>
```
4. In `src/App.jsx`:
```jsx
import { Routes, Route, Link } from 'react-router-dom'
// Add navigation and Route definitions
```

---

## 🎮 How to Add Sound Effects

1. Add audio files to `public/sounds/` (e.g., `click.mp3`)
2. In `src/hooks/useCube.js`:
```js
const clickSound = new Audio('/sounds/click.mp3');
// Call clickSound.play() inside makeMove()
```

---

## 🛠️ Tech Stack Summary

| Technology | Version | Role |
|-----------|---------|------|
| React | 18+ | UI framework |
| Vite | 6+ | Build tool & dev server |
| Three.js | 0.184+ | 3D WebGL engine |
| React Three Fiber | 9+ | React bindings for Three.js |
| Drei | 10+ | Three.js helper library |
| Framer Motion | 12+ | UI animation library |
| Tailwind CSS | 4+ | Utility-first CSS |

---

## 💡 Pro Tips

- **Performance:** The cube runs at 60fps on modern hardware. If it's slow, reduce `numMoves` in scramble or lower particle count.
- **Mobile:** Pinch to zoom, one-finger drag to rotate the view, tap buttons to make moves.
- **Debug:** Open browser DevTools (F12) → Console for any JavaScript errors.
- **Customize freely:** Every color, text, animation timing, and particle count is just a number or string you can change.

---

*Built with ❤️ using React, Three.js, and Framer Motion*
