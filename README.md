# Web Development Internship Portfolio

Welcome to my Web Development Internship repository! This workspace showcases a series of progressive frontend tasks, starting from foundational HTML structures to building a complete performance-optimized Capstone E-Commerce application.

---

## 🛠️ Technologies & Badges
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)
![Markdown](https://img.shields.io/badge/markdown-%23000000.svg?style=for-the-badge&logo=markdown&logoColor=white)

---

## 📐 Project Architecture Diagram

This diagram displays the unified layout structure of the repository, highlighting individual task modules and the persistent task selector linking them together:

```mermaid
graph TD
    Root["Root Directory"] --> README["Root README.md"]
    Root --> Task1["task1: Basics Page"]
    Root --> Task2["task2: Dashboard"]
    Root --> Task3["task3: Interactive Hub"]
    Root --> Task4["task4: Portfolio Website"]
    Root --> Task5["task5: Capstone Store"]

    Task1 -.-> |Dropdown Router| Task2
    Task2 -.-> |Dropdown Router| Task3
    Task3 -.-> |Dropdown Router| Task4
    Task4 -.-> |Dropdown Router| Task5
    Task5 -.-> |Dropdown Router| Task1

    style Root fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#f8fafc
    style Task1 fill:#1e293b,stroke:#475569,stroke-width:1px,color:#cbd5e1
    style Task2 fill:#1e293b,stroke:#475569,stroke-width:1px,color:#cbd5e1
    style Task3 fill:#1e293b,stroke:#475569,stroke-width:1px,color:#cbd5e1
    style Task4 fill:#1e293b,stroke:#475569,stroke-width:1px,color:#cbd5e1
    style Task5 fill:#1e293b,stroke:#6366f1,stroke-width:2px,color:#f8fafc
```

---

## 📂 Repository Structure & Tasks Overview

Each folder is self-contained and holds its own stylesheet (`style.css`), script (`script.js`), design assets, and task-specific documentation (`README.md`).

| Folder | Task Title & Description | Key Focus Area | Status |
| :--- | :--- | :--- | :---: |
| **[task1](file:///f:/Web%20Development%20Using%20HTML,%20CSS%20and%20Javascript/task1)** | **Basics of Web Development**<br>Responsive developer landing page highlighting semantic markup and layout rules. | HTML5 Semantics, Dark Mode, JS Alerts | `Completed` |
| **[task2](file:///f:/Web%20Development%20Using%20HTML,%20CSS%20and%20Javascript/task2)** | **Intermediate Web Development**<br>Glassmorphic Workspace Dashboard with CSS Grid lists, Flexbox headers, a dynamic To-Do manager, and email contact forms. | Grid & Flexbox, DOM lists, Form validation | `Completed` |
| **[task3](file:///f:/Web%20Development%20Using%20HTML,%20CSS%20and%20Javascript/task3)** | **Advanced Styling & JS**<br>Interactive Dev Hub featuring quiz game state loaders and live async meteorology/advice JSON API fetches. | Media queries, Fetch API, Game states | `Completed` |
| **[task4](file:///f:/Web%20Development%20Using%20HTML,%20CSS%20and%20Javascript/task4)** | **Full Project Implementation**<br>Multi-page developer portfolio with persistent LocalStorage notes app and filtered product setup listings. | LocalStorage, Multi-page Routing, Custom inputs | `Completed` |
| **[task5](file:///f:/Web%20Development%20Using%20HTML,%20CSS%20and%20Javascript/task5)** | **Final Project and Optimization**<br>Capstone Developer Setup E-Commerce web app with persistent shopping bag state, validated checkout modalities, customer reviews score widget, and speed optimizations. | State Management, Speed optimizations, Capstone | `Completed` |

---

## 🚀 How to Run the Tasks Locally

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/dhanish0711/Web-Development-using-HTML-CSS-and-Javascript.git
   ```
2. **Navigate into a Task Folder:**
   ```bash
   cd task5
   ```
3. **Open the Entry Page:**
   Open the `index.html` file in any modern web browser (e.g., Chrome, Firefox, Safari, or Edge) to test the interactions.

---

## 👨‍💻 Author Info
Made with ❤️ by **[Dhanish Ladwani](https://github.com/dhanish0711)**
