# Task 3: Advanced Styling and JavaScript

This directory contains the third task of the Web Development Internship. It implements an **Interactive Dev Hub** combining custom viewport media queries, an interactive trivia challenge, and real-time public API integrations.

## Objective
Gain advanced capabilities in responsive layout scaling and asynchronous JavaScript scripting, focusing on client-side state engines and third-party data fetching.

## Features Implemented

### 1. Responsive Design using Media Queries
- **Grid Column Shifting**: Configured CSS Grid columns to flow from a 2-column sidebar/main layout on desktop to a 1-column layout on smaller viewports.
- **Fluid Typography**: Adjusted text sizing dynamically (e.g., header labels, temperature displays, and quiz options) to prevent text overflow on mobile screens.
- **Adaptive Spacing**: Adjusted card padding and margins using relative units to optimize visual space on tablets and phones.

### 2. Interactive Frontend Trivia Quiz
- **Quiz Loop Engine**: Manages quiz state loops, loading structured question arrays, mapping options, disabling selections after answers, tracking scores, and displaying final score dashboards.
- **Visual Score Indicators**: Styles options dynamically on click:
  - Selected options highlighted in violet/purple.
  - Correct selections styled in green with trailing checkmark icons.
  - Incorrect selections styled in red with trailing cross-mark icons.
- **Linear Progress Bar**: Updates a gradient header progress line in real-time.

### 3. Asynchronous Data Fetching (Public APIs)
- **Live Meteorological Feed (Open-Meteo API)**:
  - Fetches temperature, wind speed, relative humidity, and condition parameters dynamically on select.
  - Map WMO weather codes dynamically to custom weather icons (Sun, Clouds, smogs, rain showers, snowflake).
  - Handles loading placeholders and fetch network errors securely.
- **Wisdom Advice Widget (SlipAdvice API)**:
  - Makes asynchronous fetch calls using cache-busting queries to pull random advice slips.
  - Restores fallback wisdom locally if API connections timeout.

## Directory Structure
```text
task3/
├── index.html   # Main Trivia & API hub layout
├── style.css    # Responsive grid media queries and state options colors
├── script.js     # Quiz state engine, Open-Meteo & Advice API fetching
└── README.md    # Task documentation (this file)
```

## How to Run Locally
1. Navigate into the `task3` folder:
   ```bash
   cd task3
   ```
2. Open `index.html` in your web browser.
3. Test the features:
   - Go through the **Trivia Challenge** to verify score tracking and button colors.
   - Click different preset cities under **Meteorological Feed** to verify live weather data fetches.
   - Click **Fetch Wisdom** to fetch random programming quotes.
