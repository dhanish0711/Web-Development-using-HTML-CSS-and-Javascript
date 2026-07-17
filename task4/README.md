# Task 4: Full Project Implementation

This directory contains the fourth task of the Web Development Internship. It implements a fully responsive, **Multi-Page Developer Portfolio** representing a production-grade frontend workspace.

---

## 🛠️ Tech Stack & Badges
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![LocalStorage](https://img.shields.io/badge/WebStorage-localStorage-blue?style=for-the-badge)

---

## 📐 Multi-Page & Data Flow Architecture

This diagram illustrates how the pages are linked and the data flows between the user inputs, DOM, and Web Storage:

```mermaid
graph TD
    NavHeader["header.portfolio-header (Navbar Selector)"] --> Page1["index.html (About Me)"]
    NavHeader --> Page2["notes.html (Notes App)"]
    NavHeader --> Page3["products.html (Catalog)"]
    NavHeader --> Page4["contact.html (Contact Hub)"]

    Page2 --> FormNote["Note Composer Form"]
    FormNote --> |Trigger: Save| JS_Note["JS: saveNotes()"]
    JS_Note --> |Serialize JSON| LocalStore["Browser LocalStorage"]
    LocalStore --> |Read on Load| JS_Note
    JS_Note --> |Render Cards| GridNotes["div.notes-grid"]

    Page3 --> Sidebar["aside.filter-sidebar"]
    Sidebar --> |Search, Radios, Sliders| JS_Filter["JS: renderProducts()"]
    JS_Filter --> |Update DOM Grid| GridProducts["div.products-grid"]

    Page4 --> Accordion["div.faq-accordion"]
    Accordion --> |Click Header| TogglePanel["JS: Expand Panel height"]
    Page4 --> ContactForm["form#contactForm"]
    ContactForm --> |Trigger: Submit| JS_Validate["JS: Validation Form Checks"]

    style NavHeader fill:#0f172a,stroke:#3b82f6,color:#f8fafc
    style Page2 fill:#1e293b,stroke:#4f46e5,color:#cbd5e1
    style Page3 fill:#1e293b,stroke:#0d9488,color:#cbd5e1
    style Page4 fill:#1e293b,stroke:#a855f7,color:#cbd5e1
    style LocalStore fill:#b45309,stroke:#d97706,color:#ffffff
    style JS_Note fill:#4f46e5,stroke:#6366f1,color:#ffffff
    style JS_Filter fill:#0d9488,stroke:#14b8a6,color:#ffffff
```

---

## 🎯 Objective
Combine HTML, CSS, and JavaScript to design and develop fully functional project interfaces, implementing Web Storage APIs, dynamic data filters, and layout responsiveness.

---

## ⚙️ Components Implemented

### 1. Multi-Page Portfolio Website
- **Integrated Pages**: Built four linked pages containing cohesive design blocks:
  - **About Me (`index.html`)**: Features Dhanish's bio, skills bars, and roadmap highlights.
  - **Workspace Notes (`notes.html`)**: Hosts the persistent note-taking application.
  - **Setup Gear Catalog (`products.html`)**: Hosts the filtered product listing catalog.
  - **Contact Hub (`contact.html`)**: Hosts the validated contact form and accordions FAQ.
- **Responsive Navigation**: Flexbox header wraps links on tablets. On mobile, links collapse into a vertical accordion toggle menu controlled via JavaScript.

### 2. Note-Taking App with Local Storage
- **Workspace Form**: Editor card collecting title, content body, category tag (Work, Personal, Study, Ideas), and color-coding dots.
- **LocalStorage Persistence**: Commits note objects arrays to browser local storage (`localStorage.setItem('workspaceNotes')`). Notes load automatically on DOM ready and persist through reloads.
- **Search & Filters**: real-time search box matches keywords in title/content, and category buttons filter corresponding tag badges instantly.

### 3. Product Catalog with Filtering & Sorting
- **Interactive Controls Sidebar**:
  - Search box matching product names.
  - Radio selections filtering items by category (Keyboards, Audio, Accessories, Lighting).
  - Range input slider filtering items below dynamically selected price caps ($20 to $300).
  - Dropdown menu sorting by rating (star counts) and pricing indices.
- **DOM Rendering Grid**: Custom product cards render dynamically using JavaScript. Clicking the add button triggers alert indicators.

### 4. Interactive Accordion & Validation (Contact Hub)
- **FAQ Accordion**: Collapsible headers toggle `.active` class on click to expand height using max-height transitions.
- **Required Validation**: Submitting scans fields for empty strings and regex matches email address format.

---

## 📂 Directory Structure
```text
task4/
├── index.html     # Portfolio Home / About Page
├── notes.html     # Note-Taking Workspace with LocalStorage
├── products.html  # Product listing catalog with filters
├── contact.html   # Contact Hub & FAQ Accordion
├── style.css      # Shared design variables, mobile nav, page grids
├── script.js       # localStorage Note engine, Product filters, forms validation
└── README.md      # Task documentation (this file)
```

---

## 🚀 How to Run Locally
1. Navigate into the `task4` folder:
   ```bash
   cd task4
   ```
2. Open `index.html` in your web browser.
3. Cycle through the pages using the navbar.
4. Try creating notes on the **Note-Taking App** page and refreshing the browser to verify data persistence.
5. Adjust the sliders, search text, and radio filters on the **Product Catalog** page to verify dynamic filtering.

---

## 👨‍💻 Author Info
Made with ❤️ by **[Dhanish Ladwani](https://github.com/dhanish0711)**
