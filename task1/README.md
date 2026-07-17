# Task 1: Basics of Web Development

This directory contains the first task of the Web Development Internship, focused on understanding and applying foundational web development concepts: **HTML5**, **CSS3**, and **JavaScript**.

## Objective
Learn and apply the basics of webpage structure, presentation styling, and simple client-side scripting to create a responsive, modern developer portfolio profile page.

## Implementation Details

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
- **Micro-Animations**: Added keyframe floating animations on the hero image and smooth transition transitions for hover effects on buttons and cards.

### 3. Interactivity (`script.js`)
- **DOM Event Handling**: Wrote JavaScript logic utilizing `DOMContentLoaded` to safely register interactive elements.
- **Alert Event**: Attached a click listener to the primary CTA button to trigger a standard browser `alert()` pop-up displaying a custom welcoming message.

## Directory Structure
```text
task1/
├── assets/
│   └── developer_avatar.png  # Generated developer illustration
├── index.html                # Semantic HTML layout
├── style.css                 # Custom CSS design & animations
├── script.js                 # JavaScript alert interactivity
└── README.md                 # Task documentation (this file)
```

## How to Run Locally
1. Navigate into the `task1` folder:
   ```bash
   cd task1
   ```
2. Open `index.html` in your web browser of choice (e.g., double-click or drag-and-drop the file into Google Chrome, Microsoft Edge, Firefox, or Safari).
3. Click the **"Say Hello!"** button to trigger the JavaScript alert.
