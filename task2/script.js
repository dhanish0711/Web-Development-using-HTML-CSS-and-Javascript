// JavaScript for Task 2: Workspace Dashboard

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. DYNAMIC TO-DO LIST (DOM MANIPULATION)
    // ==========================================================================
    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodoBtn');
    const todoList = document.getElementById('todoList');
    const taskCount = document.getElementById('taskCount');
    const clearCompletedBtn = document.getElementById('clearCompletedBtn');

    // Default checklist items to populate the dashboard on load
    const initialTasks = [
        { text: 'Review Task 1 guidelines', completed: true },
        { text: 'Integrate Flexbox navigation header', completed: false },
        { text: 'Establish CSS Grid template', completed: false },
        { text: 'Write JavaScript email validation rules', completed: false }
    ];

    // Initialize list with defaults
    initialTasks.forEach(task => createTaskElement(task.text, task.completed));
    updateTaskCounter();

    // Event listener: Add task on button click
    addTodoBtn.addEventListener('click', () => {
        const text = todoInput.value.trim();
        if (text) {
            createTaskElement(text, false);
            todoInput.value = '';
            updateTaskCounter();
        }
    });

    // Event listener: Add task on Enter press
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = todoInput.value.trim();
            if (text) {
                createTaskElement(text, false);
                todoInput.value = '';
                updateTaskCounter();
            }
        }
    });

    // Event listener: Clear all completed tasks
    clearCompletedBtn.addEventListener('click', () => {
        const completedItems = todoList.querySelectorAll('.todo-item.completed');
        completedItems.forEach(item => {
            item.classList.add('removing');
            item.addEventListener('animationend', () => {
                item.remove();
                updateTaskCounter();
            });
        });
    });

    /**
     * Function: Create and append task elements to DOM
     * @param {string} text - Task content
     * @param {boolean} completed - Task completion state
     */
    function createTaskElement(text, completed = false) {
        // Create <li> container
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (completed) {
            li.classList.add('completed');
        }

        // Create inner content wrapper
        const contentDiv = document.createElement('div');
        contentDiv.className = 'todo-item-content';
        
        // Create custom checkbox
        const checkbox = document.createElement('div');
        checkbox.className = 'todo-checkbox';
        checkbox.innerHTML = '<i class="fas fa-check"></i>';
        
        // Create task text
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-item-text';
        textSpan.textContent = text;
        
        contentDiv.appendChild(checkbox);
        contentDiv.appendChild(textSpan);

        // Toggle completion on click
        contentDiv.addEventListener('click', () => {
            li.classList.toggle('completed');
            updateTaskCounter();
        });

        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'todo-item-delete';
        deleteBtn.innerHTML = '<i class="fas fa-trash-can"></i>';
        deleteBtn.setAttribute('aria-label', 'Delete task');
        
        // Remove task on click (with animation transition)
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering completion click
            li.classList.add('removing');
            li.addEventListener('animationend', () => {
                li.remove();
                updateTaskCounter();
            });
        });

        li.appendChild(contentDiv);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    }

    /**
     * Function: Update the active task remaining counter
     */
    function updateTaskCounter() {
        const totalActive = todoList.querySelectorAll('.todo-item:not(.completed)').length;
        taskCount.textContent = `${totalActive} task${totalActive !== 1 ? 's' : ''} remaining`;
    }


    // ==========================================================================
    // 2. CONTACT FORM VALIDATION
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const formSuccessMessage = document.getElementById('formSuccessMessage');

    // Add submit listener
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent standard page reload

        let isFormValid = true;

        // 1. Validate Name (Required)
        if (nameInput.value.trim() === '') {
            showError(nameInput);
            isFormValid = false;
        } else {
            clearError(nameInput);
        }

        // 2. Validate Email (Required & Match Email Format Syntax)
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        
        if (emailValue === '') {
            showError(emailInput, 'Email address is required.');
            isFormValid = false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailInput, 'Please enter a valid email address.');
            isFormValid = false;
        } else {
            clearError(emailInput);
        }

        // 3. Validate Message (Required)
        if (messageInput.value.trim() === '') {
            showError(messageInput);
            isFormValid = false;
        } else {
            clearError(messageInput);
        }

        // 4. Handle Success State
        if (isFormValid) {
            // Display success banner
            formSuccessMessage.style.display = 'flex';
            
            // Clean/Reset form fields
            contactForm.reset();
            
            // Hide success message automatically after 5 seconds
            setTimeout(() => {
                formSuccessMessage.style.display = 'none';
            }, 5000);
        }
    });

    // Event listeners to clear errors on typing
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') {
            clearError(nameInput);
        }
    });

    emailInput.addEventListener('input', () => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (emailInput.value.trim() !== '' && emailRegex.test(emailInput.value.trim())) {
            clearError(emailInput);
        }
    });

    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() !== '') {
            clearError(messageInput);
        }
    });

    /**
     * Function: Shows helper error indicators
     * @param {HTMLElement} inputElement - Form field element
     * @param {string} customMsg - Custom error message string
     */
    function showError(inputElement, customMsg = '') {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.add('invalid');
        
        if (customMsg) {
            const errorLabel = formGroup.querySelector('.error-msg');
            errorLabel.textContent = customMsg;
        }
    }

    /**
     * Function: Clears helper error indicators
     * @param {HTMLElement} inputElement - Form field element
     */
    function clearError(inputElement) {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.remove('invalid');
    }
});
