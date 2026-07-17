# Task 1: Basics of Web Development

This directory contains the first task of the Web Development Internship, focused on understanding and applying foundational web development concepts: **HTML5**, **CSS3**, and **JavaScript**.

---

## 🛠️ Tech Stack & Badges
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📐 Layout Architecture Diagram

This diagram displays the DOM and styling architecture of the portfolio page:

```mermaid
graph TD
    Body["HTML Body"] --> Header["header.navbar"]
    Body --> Main["main.hero-section"]
    Body --> Footer["footer"]

    Header --> Logo["a.logo"]
    Header --> Nav["nav.nav-links"]
    Nav --> NavLinks["Links: About, Skills"]
    Nav --> TaskSel["div.task-selector-wrapper"]

    Main --> Container["div.hero-container"]
    Container --> Content["div.hero-content"]
    Container --> Visual["div.hero-visual"]
    
    Content --> Badge["span.badge"]
    Content --> Title["h1 (Dhanish)"]
    Content --> SubTitle["h2 (Role)"]
    Content --> Button["button.btn (Say Hello)"]

    Visual --> Image["img.hero-illustration"]

    style Body fill:#0b0f19,stroke:#1e293b,color:#f8fafc
    style Header fill:#0f172a,stroke:#3b82f6,color:#cbd5e1
    style Main fill:#0f172a,stroke:#3b82f6,color:#cbd5e1
    style Button fill:#0ea5e9,stroke:#38bdf8,color:#ffffff
    style Visual fill:#1e293b,stroke:#475569,color:#cbd5e1
```

---

## 🎯 Objective
Learn and apply the basics of webpage structure, presentation styling, and simple client-side scripting to create a responsive, modern developer portfolio profile page.

---

## ⚙️ Implementation Details

The page is built from scratch and consists of the following components:

### 1. Structure (`index.html`)
- **Semantic HTML**: Implemented semantic HTML5 tags such as `<header>`, `<main>`, `<section>`, `<nav>`, and `<footer>` to organize the layout.
- **Headings & Text**: Used `<h1>`, `<h2>`, `<p>` tags for content descriptions.
- **Media**: Displayed a high-quality developer illustration using the `<img>` tag.
- **Navigation & Links**: Configured navbar and action buttons using the `<a>` tag to navigate locally or link to GitHub repositories.
- **Interactive Trigger**: Created a styled primary `<button>` designated for user interaction.

### 2. Styling (`style.css`)
- **Modern Typography**: Integrated **Google Fonts** (`Outfit` for headings and `Plus Jakarta Sans` for body text).
- **Responsive Layout**: Designed a fully responsive layout using **CSS Flexbox** and **CSS Grid** to scale perfectly from mobile devices to desktop monitors.
- **Dark Theme Palette**: Used a rich dark mode color system with glowing accent gradients (cyan, purple) and backdrop filters (`backdrop-filter`) for modern glassmorphism panels.
- **Micro-Animations**: Added keyframe floating animations on the hero image and smooth transitions for hover effects on buttons and cards.

### 3. Interactivity (`script.js`)
- **DOM Event Handling**: Wrote JavaScript logic utilizing `DOMContentLoaded` to safely register interactive elements.
- **Alert Event**: Attached a click listener to the primary CTA button to trigger a standard browser `alert()` pop-up displaying a custom welcoming message.

---

## 📂 Directory Structure
```text
task1/
├── assets/
│   └── developer_avatar.png  # Generated developer illustration
├── index.html                # Semantic HTML layout
├── style.css                 # Custom CSS design & animations
├── script.js                 # JavaScript alert interactivity
└── README.md                 # Task documentation (this file)
```

---

## 🚀 How to Run Locally
1. Navigate into the `task1` folder:
   ```bash
   cd task1
   ```
2. Open `index.html` in your web browser of choice (e.g., double-click or drag-and-drop the file into Google Chrome, Microsoft Edge, Firefox, or Safari).
3. Click the **"Say Hello!"** button to trigger the JavaScript alert.

---

## 👨‍💻 Author Info
Made with ❤️ by **[Dhanish Ladwani](https://github.com/dhanish0711)**
