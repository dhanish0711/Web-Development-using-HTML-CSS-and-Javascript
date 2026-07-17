# Task 4: Full Project Implementation

This directory contains the final task of the Web Development Internship. It implements a fully responsive, **Multi-Page Developer Portfolio** representing a production-grade frontend workspace.

## Objective
Combine HTML, CSS, and JavaScript to design and develop fully functional project interfaces, implementing Web Storage APIs, dynamic data filters, and layout responsiveness.

## Components Implemented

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

## Directory Structure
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

## How to Run Locally
1. Navigate into the `task4` folder:
   ```bash
   cd task4
   ```
2. Open `index.html` in your web browser.
3. Cycle through the pages using the navbar.
4. Try creating notes on the **Note-Taking App** page and refreshing the browser to verify data persistence.
5. Adjust the sliders, search text, and radio filters on the **Product Catalog** page to verify dynamic filtering.
