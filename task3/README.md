# Task 3: Advanced Styling and JavaScript

This directory contains the third task of the Web Development Internship. It implements an **Interactive Dev Hub** combining custom viewport media queries, an interactive trivia challenge, and real-time public API integrations.

---

## 🛠️ Tech Stack & Badges
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/json-5E5E5E.svg?style=for-the-badge&logo=json&logoColor=white)

---

## 📐 Async API & Quiz Game Loop Flow

This diagram outlines the game logic of the Trivia Quiz and the asynchronous flow of the third-party API fetches:

```mermaid
graph TD
    Dashboard["Dev Hub Dashboard"] --> Trivia["section.trivia-card (Trivia Challenge)"]
    Dashboard --> APIs["section.api-card (Live APIs Integration)"]

    Trivia --> InitialQuiz["JS: loadQuestion()"]
    InitialQuiz --> RenderOptions["Render choices buttons"]
    RenderOptions --> |User select choice| CheckAnswer["JS: checkAnswer()"]
    CheckAnswer --> |Correct| ShowGreen["Option turns Green (Score +1)"]
    CheckAnswer --> |Incorrect| ShowRed["Option turns Red & Correct turns Green"]
    CheckAnswer --> NextBtn["button#next-btn (Next Question)"]
    NextBtn --> |Loop back| InitialQuiz
    CheckAnswer --> |Is Final Question| ShowScore["Show final score card"]

    APIs --> Weather["Weather Widget (Open-Meteo API)"]
    APIs --> Wisdom["Wisdom Widget (Advice Slip API)"]
    
    Weather --> |Trigger: Select City| FetchWeather["JS: async fetch() Weather"]
    FetchWeather --> |Parse JSON| UpdateWeatherDOM["Update temp, humidity & icons"]
    
    Wisdom --> |Trigger: Click Button| FetchWisdom["JS: async fetch() Advice"]
    FetchWisdom --> |Parse JSON| UpdateWisdomDOM["Update wisdom quote card text"]

    style Dashboard fill:#0f172a,stroke:#3b82f6,color:#f8fafc
    style Trivia fill:#1e293b,stroke:#4f46e5,color:#cbd5e1
    style APIs fill:#1e293b,stroke:#0d9488,color:#cbd5e1
    style FetchWeather fill:#0284c7,stroke:#0ea5e9,color:#ffffff
    style FetchWisdom fill:#0284c7,stroke:#0ea5e9,color:#ffffff
```

---

## 🎯 Objective
Gain advanced capabilities in responsive layout scaling and asynchronous JavaScript scripting, focusing on client-side state engines and third-party data fetching.

---

## ⚙️ Features Implemented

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
  - Maps WMO weather codes dynamically to custom weather icons (Sun, Clouds, Fog, Rain showers, Snowflake).
  - Handles loading placeholders and fetch network errors securely.
- **Wisdom Advice Widget (SlipAdvice API)**:
  - Makes asynchronous fetch calls using cache-busting queries to pull random advice slips.
  - Restores fallback wisdom locally if API connections timeout.

---

## 📂 Directory Structure
```text
task3/
├── index.html   # Main Trivia & API hub layout
├── style.css    # Responsive grid media queries and state options colors
├── script.js     # Quiz state engine, Open-Meteo & Advice API fetching
└── README.md    # Task documentation (this file)
```

---

## 🚀 How to Run Locally
1. Navigate into the `task3` folder:
   ```bash
   cd task3
   ```
2. Open `index.html` in your web browser.
3. Test the features:
   - Go through the **Trivia Challenge** to verify score tracking and button colors.
   - Click different preset cities under **Meteorological Feed** to verify live weather data fetches.
   - Click **Fetch Wisdom** to fetch random programming quotes.

---

## 👨‍💻 Author Info
Made with ❤️ by **[Dhanish Ladwani](https://github.com/dhanish0711)**
