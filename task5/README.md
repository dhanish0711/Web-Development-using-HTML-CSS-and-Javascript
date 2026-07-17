# Task 5: Final Project and Optimization

This directory contains the **Capstone Project** and optimization suite of the Web Development Internship, introducing **TechGear.co** - a premium e-commerce storefront for developer workspaces.

## Objective
Design and implement a comprehensive, performance-optimized, responsive, and cross-browser compatible single-page e-commerce application integrating HTML5, CSS3, and JavaScript state managers.

## Features & Implementations

### 1. Full E-Commerce Web Application (Capstone)
- **Dynamic Catalog**: Renders shop listings from structured data arrays. Features real-time search queries, category filters (Keyboards, Audio, Accessories, Lighting), price range boundaries, and sort menus.
- **Slide-out Shopping Cart Sidebar**:
  - Toggles a side panel using fixed translations with backdrop blurs.
  - Dynamically calculates subtotal, tax (5%), shipping fee ($15, or FREE for orders over $150), and grand totals in real-time.
  - Cart states are persistent using the **Web Storage API** (`localStorage.setItem('techgearCart')`).
- **Validated Checkout Modal**: Overlay collection form checking address lines, card digits length (16 digits), expiry formats (MM/YY), CVV length, and email regex. Resets cart stats on success.
- **Dynamic Reviews Feed**: Includes review author name validation and a star ratings picker. Dynamically appends cards to a list and recalculates the average review scores in real-time.

### 2. Performance Optimizations
- **Consolidated Resource Queries**: Standardized assets and reduced external HTTP request payloads.
- **Lazy Loading**: Integrated native `loading="lazy"` tags on image resources (e.g., hero illustrations) to optimize page load speeds.
- **Clean Rendering**: Replaces DOM elements efficiently, preventing memory leaks and keeping rendering times near 0ms.

### 3. Responsive Layout & Cross-Browser Compatibility
- **Fluid Layout Breaks**: Media queries collapse columns into stacked flex directions on tablets and mobile screens.
- **Safe Pseudo-Elements**: Uses separate `.custom-radio` spans in the HTML to avoid input pseudo-element rendering bugs.
- **Slider Thumb Rules**: Custom styles range inputs across Chrome (`-webkit-slider-thumb`) and Firefox (`-moz-range-thumb`).
- **Vendor Prefixes**: Employs vendor prefixes like `-webkit-backdrop-filter` for glassmorphic elements.

### 4. Task Switcher Navigation
- Navigation header select dropdown coordinates links to all tasks (`task1`, `task2`, `task3`, `task4`).

## Directory Structure
```text
task5/
├── index.html   # Capstone E-Commerce Storefront
├── style.css    # Colors variables, slide cart sidebar transitions, inputs checks
├── script.js     # Cart managers, localStorage updates, forms validation, reviews calculation
└── README.md    # Task documentation (this file)
```

## How to Run Locally
1. Navigate into the `task5` folder:
   ```bash
   cd task5
   ```
2. Open `index.html` in your web browser.
3. Test the features:
   - Filter and sort the products catalog.
   - Add items to the cart, modify quantities, and checkout.
   - Write a comment review with star counts and verify average scores update dynamically.
