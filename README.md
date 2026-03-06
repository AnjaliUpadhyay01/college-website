# AKGEC Website

A modern, fully responsive recreation of the **Ajay Kumar Garg Engineering College (AKGEC)** website — built with pure HTML5, CSS3, and Vanilla JavaScript. No frameworks. No dependencies.

🌐 **Live Demo:** [https://github.com/AnjaliUpadhyay01/college-website](https://github.com/AnjaliUpadhyay01/college-website)

---

## ✨ Features

- 🎠 Auto-rotating hero slider with dot navigation
- 📢 Scrolling notice ticker (pauses on hover)
- 📊 Animated stats strip with backdrop blur
- 🏫 About, Courses, Departments sections
- 💼 Placements & Recruiters section
- 📅 Events section with featured card layout
- 💬 Testimonials from industry leaders
- 🤝 Industry Partners grid
- 📱 Fully responsive — mobile, tablet, desktop
- ✨ Scroll-reveal animations via IntersectionObserver
- 🔝 Sticky header with dynamic shadow on scroll
- 🎓 Floating Admissions CTA with pulse animation

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic structure, accessibility |
| **CSS3** | Custom properties, Grid, Flexbox, Animations, clamp(), backdrop-filter |
| **Vanilla JavaScript** | Slider, scroll-reveal, smooth scroll, ticker pause |
| **Google Fonts** | Playfair Display · DM Sans · Space Mono |

---

## 📁 Project Structure

```
akgec-website/
├── index.html        ← Main HTML (all sections)
├── css/
│   └── style.css     ← All styles + CSS variables + responsive
├── js/
│   └── script.js     ← Slider, animations, scroll effects
└── README.md
```

---

## 🚀 Run Locally

No build tools needed:

```bash
# Option 1 — Direct open
open index.html

# Option 2 — Python server
python -m http.server 8000
# Visit: http://localhost:8000

# Option 3 — VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

---

## 🌐 Deploy on GitHub Pages

1. Push this repo to GitHub (Public)
2. Go to **Settings → Pages**
3. Branch: `main` · Folder: `/ (root)` → **Save**
4. Live at: `https://your-username.github.io/akgec-website`

---

## 🎨 CSS Custom Properties

```css
:root {
  --navy:       #0a1628;   /* Primary dark */
  --royal:      #1a3a6e;   /* Mid blue */
  --gold:       #c9933a;   /* Accent */
  --gold-light: #e8b46a;   /* Hover gold */
  --gold-pale:  #f5e6cc;   /* Soft background */
}
```

---

## 📄 License

Educational purposes only. All content belongs to [AKGEC](https://www.akgec.ac.in/).

