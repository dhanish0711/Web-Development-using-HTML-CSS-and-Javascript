# Task 2: Intermediate HTML, CSS, and JavaScript

This directory contains the second task of the Web Development Internship. It implements an interactive **Workspace Dashboard** to demonstrate intermediate layout styling and client-side DOM manipulation.

---

## 🛠️ Tech Stack & Badges
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📐 Dashboard Layout & JS Flow

This diagram illustrates the Workspace Dashboard's CSS Grid structural composition and JavaScript event handlers:

```mermaid
graph TD
    Grid["dashboard-grid (CSS Grid Layout)"] --> Aside["aside.info-card (Sidebar Widget)"]
    Grid --> SectionTodo["section#todo-section (Task Manager)"]
    Grid --> SectionContact["section#contact-section (Contact Hub)"]

    SectionTodo --> InputField["input#todo-input"]
    SectionTodo --> AddBtn["button.todo-add-btn"]
    SectionTodo --> TodoList["ul#todo-list (Dynamic LI nodes)"]
    
    InputField --> |Trigger: Add Task| JS_Todo["JS: appendTodoListItem()"]
    AddBtn --> |Trigger: Click| JS_Todo
    JS_Todo --> |Insert DOM Node| TodoList
    
    SectionContact --> Form["form#contactForm"]
    Form --> |Trigger: Submit| JS_Validation["JS: validateContactForm()"]
    JS_Validation --> |Invalid Field| RenderErr["Add .invalid class (Show error-msg)"]
    JS_Validation --> |Valid Form| RenderToast["Show success toast popup"]

    style Grid fill:#0b0f19,stroke:#1e293b,color:#f8fafc
    style Aside fill:#1e293b,stroke:#475569,color:#cbd5e1
    style SectionTodo fill:#1e293b,stroke:#3b82f6,color:#cbd5e1
    style SectionContact fill:#1e293b,stroke:#3b82f6,color:#cbd5e1
    style JS_Todo fill:#4f46e5,stroke:#6366f1,color:#ffffff
    style JS_Validation fill:#4f46e5,stroke:#6366f1,color:#ffffff
```

---

## 🎯 Objective
Enhance HTML and CSS styling layout architectures and implement client-side JavaScript for DOM manipulation, interactive status checkups, and robust form validation.

---

## ⚙️ Features Implemented

### 1. Responsive Layout using Flexbox and CSS Grid
- **Flexbox Navigation Header**: Structured navigation brand, page options, and social links horizontally using CSS Flexbox. Features responsive wrap alignment for mobile.
- **CSS Grid Content Areas**: Divided the main workspace area into a multi-column template grid:
  - Intern Profile Sidebar (280px width)
  - Dynamic Task Manager Widget (1fr width)
  - Contact Hub Message Widget (1fr width)
- **Responsive Media Queries**: Applied styling breaks to transition the layout smoothly into two-column or single-column blocks on tablet and mobile viewports.

### 2. Dynamic To-Do List (DOM Manipulation)
- **Dynamic Element Appending**: Built logic to construct and append checkable task containers (`<li>` elements) containing text inputs, styled SVG icon checkboxes, and delete controls on form submit/enter key actions.
- **Dynamic Removal & Animations**: Leveraged keyframe CSS transitions to slide out task cards when delete is clicked, clean-removing elements from the DOM after exit animations complete.
- **Live Counter & Triggers**: Computed remaining task counts dynamically in real-time and added utility triggers to batch-remove completed items.

### 3. Contact Form & JavaScript Form Validation
- **Structured Form Inputs**: Form container containing text, email, and textarea input sections wrapped with custom icons.
- **Real-Time Input Verification**: Attached submission interceptors to validate inputs:
  - Evaluates name, email, and message for required/empty values.
  - Matches email text against standard regex rules (`/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`) to check correct syntax format.
- **Inline Warnings & Banner**: Adds classes to highlights fields with invalid states, revealing customized inline messages. Successfully submitting triggers a custom, auto-dismissing toast notification.

---

## 📂 Directory Structure
```text
task2/
├── index.html   # Main Dashboard HTML layout
├── style.css    # Flexbox navbar, CSS Grid dashboard, animations, and inputs
├── script.js     # DOM task list addition/removal and form email validation
└── README.md    # Task documentation (this file)
```

---

## 🚀 How to Run Locally
1. Navigate into the `task2` folder:
   ```bash
   cd task2
   ```
2. Open `index.html` in your web browser.
3. Interact with the dashboard:
   - Type in the **Task Manager** input and click **Add** or press **Enter** to add a task.
   - Click a task to mark it completed or click the trash icon to delete it.
   - Try submitting the **Contact Hub** form empty or with invalid email formats to test validation checks.

---

## 👨‍💻 Author Info
Made with ❤️ by **[Dhanish Ladwani](https://github.com/dhanish0711)**
