// JavaScript for Task 4: Personal Portfolio & Workspace Hub

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. SHARED MOBILE NAVIGATION MENU TOGGLE
    // ==========================================================================
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileNavToggle && navLinks) {
        mobileNavToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const isOpen = navLinks.classList.contains('open');
            mobileNavToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }


    // ==========================================================================
    // 2. PERSISTENT NOTE-TAKING APP (notes.html Context)
    // ==========================================================================
    const noteForm = document.getElementById('noteForm');
    const noteTitle = document.getElementById('noteTitle');
    const noteCategory = document.getElementById('noteCategory');
    const noteContent = document.getElementById('noteContent');
    const colorPicker = document.getElementById('colorPicker');
    const notesGrid = document.getElementById('notesGrid');
    const noteSearch = document.getElementById('noteSearch');
    const categoryFilters = document.getElementById('categoryFilters');
    const emptyPlaceholder = document.getElementById('emptyPlaceholder');

    // Only run if elements are present on notes.html
    if (noteForm && notesGrid) {
        let notes = JSON.parse(localStorage.getItem('workspaceNotes')) || [
            {
                id: 'note-1',
                title: 'Internship Task Checklist',
                content: 'Task 1: Basic Webpage [Done]\nTask 2: Workspace Dashboard [Done]\nTask 3: Interactive Dev Hub [Done]\nTask 4: Full Multi-Page Portfolio [In Progress]',
                category: 'Work',
                color: '#3b82f6',
                date: 'Jul 17, 2026'
            },
            {
                id: 'note-2',
                title: 'Setup Upgrade Ideas',
                content: '- Mechanical Keyboard (Brown switches)\n- Desk shelf (Walnut wood)\n- High-accuracy desk lightbar',
                category: 'Ideas',
                color: '#8b5cf6',
                date: 'Jul 17, 2026'
            }
        ];

        let activeColor = '#3b82f6';
        let activeCategoryFilter = 'All';

        // Initialize display
        renderNotes();

        // Color selector dots behavior
        if (colorPicker) {
            const dots = colorPicker.querySelectorAll('.color-dot');
            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    dots.forEach(d => d.classList.remove('active'));
                    dot.classList.add('active');
                    activeColor = dot.getAttribute('data-color');
                });
            });
        }

        // Note Submission
        noteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate Title
            if (noteTitle.value.trim() === '') {
                showFieldWarning(noteTitle);
                isValid = false;
            } else {
                clearFieldWarning(noteTitle);
            }
            
            // Validate Content
            if (noteContent.value.trim() === '') {
                showFieldWarning(noteContent);
                isValid = false;
            } else {
                clearFieldWarning(noteContent);
            }

            if (isValid) {
                // Construct note object
                const newNote = {
                    id: 'note-' + Date.now(),
                    title: noteTitle.value.trim(),
                    content: noteContent.value.trim(),
                    category: noteCategory.value,
                    color: activeColor,
                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                };

                // Add to array, sync to localStorage, re-render
                notes.unshift(newNote);
                saveNotesToStorage();
                renderNotes();

                // Reset Form
                noteForm.reset();
                // Reset color picker active dot
                if (colorPicker) {
                    const dots = colorPicker.querySelectorAll('.color-dot');
                    dots.forEach(d => d.classList.remove('active'));
                    dots[0].classList.add('active');
                    activeColor = '#3b82f6';
                }
            }
        });

        // Real-time search filter input
        noteSearch.addEventListener('input', renderNotes);

        // Category filter tags behavior
        if (categoryFilters) {
            const tags = categoryFilters.querySelectorAll('.filter-tag');
            tags.forEach(tag => {
                tag.addEventListener('click', () => {
                    tags.forEach(t => t.classList.remove('active'));
                    tag.classList.add('active');
                    activeCategoryFilter = tag.getAttribute('data-filter');
                    renderNotes();
                });
            });
        }

        /**
         * Function: Render notes card list, matching search keyword and category tag
         */
        function renderNotes() {
            notesGrid.innerHTML = '';
            const searchKeyword = noteSearch.value.toLowerCase().trim();

            const filteredNotes = notes.filter(note => {
                const matchesSearch = note.title.toLowerCase().includes(searchKeyword) || note.content.toLowerCase().includes(searchKeyword);
                const matchesCategory = activeCategoryFilter === 'All' || note.category === activeCategoryFilter;
                return matchesSearch && matchesCategory;
            });

            // Toggle empty placeholder if no notes match
            if (filteredNotes.length === 0) {
                emptyPlaceholder.style.display = 'block';
                notesGrid.style.display = 'none';
            } else {
                emptyPlaceholder.style.display = 'none';
                notesGrid.style.display = 'grid';

                filteredNotes.forEach(note => {
                    const card = document.createElement('article');
                    card.className = 'note-card';
                    card.style.setProperty('--note-color', note.color);

                    card.innerHTML = `
                        <div class="note-card-inner">
                            <header class="note-card-header">
                                <h4 class="note-card-title">${note.title}</h4>
                                <span class="note-card-badge">${note.category}</span>
                            </header>
                            <p class="note-card-content">${note.content}</p>
                        </div>
                        <footer class="note-card-footer">
                            <span>${note.date}</span>
                            <button class="note-delete-btn" aria-label="Delete note">
                                <i class="fas fa-trash-can"></i>
                            </button>
                        </footer>
                    `;

                    // Bind delete action
                    const deleteBtn = card.querySelector('.note-delete-btn');
                    deleteBtn.addEventListener('click', () => {
                        card.classList.add('removing');
                        card.addEventListener('animationend', () => {
                            notes = notes.filter(n => n.id !== note.id);
                            saveNotesToStorage();
                            renderNotes();
                        });
                    });

                    notesGrid.appendChild(card);
                });
            }
        }

        function saveNotesToStorage() {
            localStorage.setItem('workspaceNotes', JSON.stringify(notes));
        }
    }


    // ==========================================================================
    // 3. INTERACTIVE PRODUCT CATALOG (products.html Context)
    // ==========================================================================
    const productsGrid = document.getElementById('productsGrid');
    const productSearch = document.getElementById('productSearch');
    const priceRange = document.getElementById('priceRange');
    const priceVal = document.getElementById('priceVal');
    const productSort = document.getElementById('productSort');
    const emptyProductsPlaceholder = document.getElementById('emptyProductsPlaceholder');

    // Only run if elements are present on products.html
    if (productsGrid) {
        // Setup Gear Mock Data
        const products = [
            {
                id: 'prod-1',
                name: 'Viper Mech Keyboard',
                category: 'Keyboards',
                price: 140,
                rating: 4.8,
                reviews: 124,
                icon: 'fa-keyboard',
                description: 'Aluminum hot-swappable keyboard with mechanical tactile switches and customizable keycaps.'
            },
            {
                id: 'prod-2',
                name: 'Studio Pro Headphones',
                category: 'Audio',
                price: 190,
                rating: 4.9,
                reviews: 84,
                icon: 'fa-headphones',
                description: 'Wireless studio headphones with acoustic sound stages, active noise canceling, and 40h battery life.'
            },
            {
                id: 'prod-3',
                name: 'Minimal Walnut Desk Shelf',
                category: 'Accessories',
                price: 90,
                rating: 4.6,
                reviews: 210,
                icon: 'fa-table-cells',
                description: 'Solid walnut monitor riser shelf designed to structure your workstation utilities cleanly.'
            },
            {
                id: 'prod-4',
                name: 'Smart Monitor Lightbar',
                category: 'Lighting',
                price: 80,
                rating: 4.7,
                reviews: 154,
                icon: 'fa-lightbulb',
                description: 'Asymmetric screen monitor lightbar with step-less dimming temperature and wireless dial controls.'
            },
            {
                id: 'prod-5',
                name: 'Leather Desk Blotter',
                category: 'Accessories',
                price: 45,
                rating: 4.5,
                reviews: 320,
                icon: 'fa-scroll',
                description: 'Saffiano leather desk mat protecting workstations while optimizing optical mouse tracking.'
            },
            {
                id: 'prod-6',
                name: 'Pro XLR Cardioid Mic',
                category: 'Audio',
                price: 240,
                rating: 4.8,
                reviews: 62,
                icon: 'fa-microphone',
                description: 'Professional podcast XLR cardioid microphone delivering warm voice recordings.'
            },
            {
                id: 'prod-7',
                name: 'Ambient Neon Tube',
                category: 'Lighting',
                price: 35,
                rating: 4.3,
                reviews: 95,
                icon: 'fa-wand-magic-sparkles',
                description: 'Smart ambient lightbars providing glowing room gradient colors behind workstation monitors.'
            },
            {
                id: 'prod-8',
                name: 'Compact Travel Numpad',
                category: 'Keyboards',
                price: 55,
                rating: 4.4,
                reviews: 42,
                icon: 'fa-calculator',
                description: 'Bluetooth compact numpad. Matches layouts for mechanical coder setups.'
            }
        ];

        // Select category radios
        const categoryRadios = document.querySelectorAll('input[name="category"]');

        // Initial catalog load
        priceVal.textContent = `$${priceRange.value}`;
        renderProducts();

        // Listen for filter inputs changes
        productSearch.addEventListener('input', renderProducts);
        priceRange.addEventListener('input', () => {
            priceVal.textContent = `$${priceRange.value}`;
            renderProducts();
        });
        productSort.addEventListener('change', renderProducts);

        // Bind radio button inputs
        categoryRadios.forEach(radio => {
            radio.addEventListener('change', renderProducts);
        });

        /**
         * Function: Render products grid matching filters & sorts
         */
        function renderProducts() {
            productsGrid.innerHTML = '';
            
            const searchKeyword = productSearch.value.toLowerCase().trim();
            const maxPrice = parseInt(priceRange.value);
            
            // Get active category radio
            let selectedCategory = 'All';
            categoryRadios.forEach(radio => {
                if (radio.checked) selectedCategory = radio.value;
            });

            // 1. FILTERING
            let filteredProducts = products.filter(prod => {
                const matchesSearch = prod.name.toLowerCase().includes(searchKeyword) || prod.description.toLowerCase().includes(searchKeyword);
                const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
                const matchesPrice = prod.price <= maxPrice;
                return matchesSearch && matchesCategory && matchesPrice;
            });

            // 2. SORTING
            const sortBy = productSort.value;
            if (sortBy === 'price-low') {
                filteredProducts.sort((a, b) => a.price - b.price);
            } else if (sortBy === 'price-high') {
                filteredProducts.sort((a, b) => b.price - a.price);
            } else if (sortBy === 'rating-high') {
                filteredProducts.sort((a, b) => b.rating - a.rating);
            }

            // Toggle empty state placeholder
            if (filteredProducts.length === 0) {
                emptyProductsPlaceholder.style.display = 'block';
                productsGrid.style.display = 'none';
            } else {
                emptyProductsPlaceholder.style.display = 'none';
                productsGrid.style.display = 'grid';

                filteredProducts.forEach(prod => {
                    const card = document.createElement('article');
                    card.className = `product-card ${prod.category}`;
                    
                    // Render rating stars HTML
                    let starsHTML = '';
                    const fullStars = Math.floor(prod.rating);
                    const hasHalfStar = prod.rating % 1 !== 0;
                    for (let i = 1; i <= 5; i++) {
                        if (i <= fullStars) {
                            starsHTML += '<i class="fas fa-star"></i>';
                        } else if (i === fullStars + 1 && hasHalfStar) {
                            starsHTML += '<i class="fas fa-star-half-stroke"></i>';
                        } else {
                            starsHTML += '<i class="far fa-star"></i>';
                        }
                    }

                    card.innerHTML = `
                        <div class="product-img-wrapper">
                            <i class="fas ${prod.icon}"></i>
                        </div>
                        <div class="product-info-wrapper">
                            <header class="product-info-header">
                                <h4 class="product-name">${prod.name}</h4>
                                <span class="product-badge">${prod.category}</span>
                            </header>
                            <p class="product-desc">${prod.description}</p>
                            <div class="product-rating">
                                ${starsHTML} <span>${prod.rating} (${prod.reviews})</span>
                            </div>
                        </div>
                        <footer class="product-footer">
                            <span class="product-price">$${prod.price}</span>
                            <button class="btn-icon-only" aria-label="Add product to desk setup">
                                <i class="fas fa-plus"></i>
                            </button>
                        </footer>
                    `;

                    // Add dummy interaction to button
                    const cartBtn = card.querySelector('.btn-icon-only');
                    cartBtn.addEventListener('click', () => {
                        alert(`"${prod.name}" added to your virtual setup configuration!`);
                    });

                    productsGrid.appendChild(card);
                });
            }
        }
    }


    // ==========================================================================
    // 4. CONTACT FORM & ACCORDION (contact.html Context)
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const contactName = document.getElementById('contactName');
    const contactEmail = document.getElementById('contactEmail');
    const contactMessage = document.getElementById('contactMessage');
    const formSuccessMessage = document.getElementById('formSuccessMessage');
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    // Accordion Toggle Behavior
    if (faqTriggers.length > 0) {
        faqTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const item = trigger.closest('.faq-item');
                item.classList.toggle('active');
            });
        });
    }

    // Contact form validation
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            // Validate Name
            if (contactName.value.trim() === '') {
                showFieldWarning(contactName);
                isValid = false;
            } else {
                clearFieldWarning(contactName);
            }

            // Validate Email
            const emailVal = contactEmail.value.trim();
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (emailVal === '') {
                showFieldWarning(contactEmail, 'Email address is required.');
                isValid = false;
            } else if (!emailRegex.test(emailVal)) {
                showFieldWarning(contactEmail, 'Please enter a valid email address.');
                isValid = false;
            } else {
                clearFieldWarning(contactEmail);
            }

            // Validate Message
            if (contactMessage.value.trim() === '') {
                showFieldWarning(contactMessage);
                isValid = false;
            } else {
                clearFieldWarning(contactMessage);
            }

            if (isValid) {
                formSuccessMessage.style.display = 'flex';
                contactForm.reset();

                setTimeout(() => {
                    formSuccessMessage.style.display = 'none';
                }, 5000);
            }
        });

        // Typing inputs listeners to clear validation errors
        contactName.addEventListener('input', () => {
            if (contactName.value.trim() !== '') clearFieldWarning(contactName);
        });

        contactEmail.addEventListener('input', () => {
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (contactEmail.value.trim() !== '' && emailRegex.test(contactEmail.value.trim())) {
                clearFieldWarning(contactEmail);
            }
        });

        contactMessage.addEventListener('input', () => {
            if (contactMessage.value.trim() !== '') clearFieldWarning(contactMessage);
        });
    }

    // ==========================================================================
    // SHARED HELPER WARNING UTILITIES
    // ==========================================================================
    function showFieldWarning(inputElement, customMsg = '') {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.add('invalid');
        
        if (customMsg) {
            const errorLabel = formGroup.querySelector('.error-msg');
            errorLabel.textContent = customMsg;
        }
    }

    function clearFieldWarning(inputElement) {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.remove('invalid');
    }
});
