// JavaScript for Task 5: Capstone Store App

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. PRODUCT CATALOG DATA
    // ==========================================================================
    const products = [
        {
            id: 'tg-1',
            name: 'Apex Mechanical Keyboard',
            category: 'Keyboards',
            price: 150,
            rating: 4.8,
            reviewsCount: 245,
            icon: 'fa-keyboard',
            description: 'Machined aluminum chassis, custom tactile orange switches, and double-shot PBT keycaps.'
        },
        {
            id: 'tg-2',
            name: 'Studio Master Headphones',
            category: 'Audio',
            price: 195,
            rating: 4.9,
            reviewsCount: 182,
            icon: 'fa-headphones',
            description: 'Studio-reference open-back headphones with high-fidelity acoustic soundstage and plush velour pads.'
        },
        {
            id: 'tg-3',
            name: 'Walnut Monitor Desk Shelf',
            category: 'Accessories',
            price: 95,
            rating: 4.7,
            reviewsCount: 310,
            icon: 'fa-table-cells',
            description: 'Handcrafted solid walnut shelf with steel legs. Structurally optimizes desk space and monitors.'
        },
        {
            id: 'tg-4',
            name: 'Screen Glow Lightbar',
            category: 'Lighting',
            price: 85,
            rating: 4.6,
            reviewsCount: 165,
            icon: 'fa-lightbulb',
            description: 'Asymmetric screen bar with wireless touch dial. Reduces screen glare and eye fatigue.'
        },
        {
            id: 'tg-5',
            name: 'Suede Desktop Blotter',
            category: 'Accessories',
            price: 55,
            rating: 4.5,
            reviewsCount: 420,
            icon: 'fa-scroll',
            description: 'Vegan suede desk mat. Protects desk surfaces and ensures smooth, precise mouse tracking.'
        },
        {
            id: 'tg-6',
            name: 'Broadcast XLR Microphone',
            category: 'Audio',
            price: 260,
            rating: 4.8,
            reviewsCount: 92,
            icon: 'fa-microphone',
            description: 'Cardioid studio microphone designed for podcasts, streams, and professional voiceover recordings.'
        },
        {
            id: 'tg-7',
            name: 'Smart RGB Wall Bars',
            category: 'Lighting',
            price: 70,
            rating: 4.4,
            reviewsCount: 114,
            icon: 'fa-wand-magic-sparkles',
            description: 'Modular ambient light bars with voice controls and dynamic multi-color gradient presets.'
        },
        {
            id: 'tg-8',
            name: 'Wireless Macro Numpad',
            category: 'Keyboards',
            price: 60,
            rating: 4.5,
            reviewsCount: 54,
            icon: 'fa-calculator',
            description: 'Bluetooth numpad and macro pad with hot-swappable sockets and customizable rotary encoders.'
        }
    ];

    // ==========================================================================
    // DOM ELEMENTS INITIALIZATION
    // ==========================================================================
    // Storefront Elements
    const catalogGrid = document.getElementById('catalogGrid');
    const storeSearch = document.getElementById('storeSearch');
    const storeCategoryRadios = document.querySelectorAll('input[name="storeCategory"]');
    const storePriceRange = document.getElementById('storePriceRange');
    const storePriceValLabel = document.getElementById('storePriceValLabel');
    const storeSort = document.getElementById('storeSort');
    const emptyCatalogBox = document.getElementById('emptyCatalogBox');

    // Cart Elements
    const cartTrigger = document.getElementById('cartTrigger');
    const cartPanel = document.getElementById('cartPanel');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartEmptyPanel = document.getElementById('cartEmptyPanel');
    const cartSummaryFooter = document.getElementById('cartSummaryFooter');
    
    // Cart Value Elements
    const cartCountBadge = document.getElementById('cartCountBadge');
    const cartHeaderCount = document.getElementById('cartHeaderCount');
    const subtotalVal = document.getElementById('subtotalVal');
    const shippingVal = document.getElementById('shippingVal');
    const taxVal = document.getElementById('taxVal');
    const totalAmountVal = document.getElementById('totalAmountVal');

    // Checkout Modal Elements
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    const orderSuccessPanel = document.getElementById('orderSuccessPanel');
    const successDismissBtn = document.getElementById('successDismissBtn');
    const modalTotalVal = document.getElementById('modalTotalVal');

    // Checkout Inputs
    const shipName = document.getElementById('shipName');
    const shipEmail = document.getElementById('shipEmail');
    const shipAddress = document.getElementById('shipAddress');
    const payCard = document.getElementById('payCard');
    const payExpiry = document.getElementById('payExpiry');
    const payCvv = document.getElementById('payCvv');

    // Reviews Elements
    const reviewForm = document.getElementById('reviewForm');
    const reviewAuthor = document.getElementById('reviewAuthor');
    const ratingSelect = document.getElementById('ratingSelect');
    const reviewText = document.getElementById('reviewText');
    const reviewsListGrid = document.getElementById('reviewsListGrid');
    const averageScoreVal = document.getElementById('averageScoreVal');
    const averageStarsVal = document.getElementById('averageStarsVal');
    const totalReviewsCount = document.getElementById('totalReviewsCount');


    // ==========================================================================
    // STATE MANAGEMENTS
    // ==========================================================================
    let cart = JSON.parse(localStorage.getItem('techgearCart')) || [];
    
    let reviews = JSON.parse(localStorage.getItem('techgearReviews')) || [
        {
            author: 'Alex Mercer',
            rating: 5,
            text: 'TechGear.co has completely changed my desk aesthetic! The Walnut Desk Shelf is solid wood and looks incredibly premium. Highly recommend.'
        },
        {
            author: 'Jane Doe',
            rating: 4,
            text: 'Bought the Apex mechanical keyboard. Tactile orange switches feel amazing. Docking one star because delivery took a couple of extra days, but product is outstanding.'
        }
    ];

    let activeReviewRating = 5;

    // ==========================================================================
    // INITIALIZATION RUNS
    // ==========================================================================
    // Setup Price Range Label Value
    if (storePriceRange && storePriceValLabel) {
        storePriceValLabel.textContent = `$${storePriceRange.value}`;
    }

    // Render Storefront Grid
    renderStoreGrid();
    
    // Sync & Render Cart Panel
    syncAndRenderCart();

    // Render Reviews
    renderReviewsList();


    // ==========================================================================
    // 2. STOREFRONT CATALOG FILTER & SORT LOGICS
    // ==========================================================================
    if (catalogGrid) {
        // Event Listeners
        storeSearch.addEventListener('input', renderStoreGrid);
        
        storePriceRange.addEventListener('input', () => {
            storePriceValLabel.textContent = `$${storePriceRange.value}`;
            renderStoreGrid();
        });

        storeSort.addEventListener('change', renderStoreGrid);

        storeCategoryRadios.forEach(radio => {
            radio.addEventListener('change', renderStoreGrid);
        });
    }

    function renderStoreGrid() {
        if (!catalogGrid) return;

        catalogGrid.innerHTML = '';
        const searchKeyword = storeSearch.value.toLowerCase().trim();
        const maxPrice = parseInt(storePriceRange.value);
        
        // Find category radio checked
        let selectedCategory = 'All';
        storeCategoryRadios.forEach(radio => {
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
        const sortBy = storeSort.value;
        if (sortBy === 'price-low') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            filteredProducts.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating-high') {
            filteredProducts.sort((a, b) => b.rating - a.rating);
        }

        // Toggle visibility if grid is empty
        if (filteredProducts.length === 0) {
            emptyCatalogBox.style.display = 'block';
            catalogGrid.style.display = 'none';
        } else {
            emptyCatalogBox.style.display = 'none';
            catalogGrid.style.display = 'grid';

            filteredProducts.forEach(prod => {
                const card = document.createElement('article');
                card.className = `product-card ${prod.category}`;

                // Render star ratings
                let starsHTML = '';
                const fullStars = Math.floor(prod.rating);
                const hasHalf = prod.rating % 1 !== 0;
                for (let i = 1; i <= 5; i++) {
                    if (i <= fullStars) {
                        starsHTML += '<i class="fas fa-star"></i>';
                    } else if (i === fullStars + 1 && hasHalf) {
                        starsHTML += '<i class="fas fa-star-half-stroke"></i>';
                    } else {
                        starsHTML += '<i class="far fa-star"></i>';
                    }
                }

                card.innerHTML = `
                    <div class="prod-img-wrapper">
                        <i class="fas ${prod.icon}"></i>
                    </div>
                    <div class="prod-info-wrapper">
                        <header class="prod-info-header">
                            <h4 class="prod-name">${prod.name}</h4>
                            <span class="prod-badge">${prod.category}</span>
                        </header>
                        <p class="prod-desc">${prod.description}</p>
                        <div class="prod-rating">
                            ${starsHTML} <span>${prod.rating} (${prod.reviewsCount})</span>
                        </div>
                    </div>
                    <footer class="prod-footer">
                        <span class="prod-price">$${prod.price}</span>
                        <button class="btn btn-primary btn-small add-to-cart-btn">
                            Add to Cart <i class="fas fa-cart-plus"></i>
                        </button>
                    </footer>
                `;

                // Add to Cart event handler
                const addBtn = card.querySelector('.add-to-cart-btn');
                addBtn.addEventListener('click', () => {
                    addProductToCart(prod);
                });

                catalogGrid.appendChild(card);
            });
        }
    }


    // ==========================================================================
    // 3. SHOPPING CART OPERATIONS
    // ==========================================================================
    
    // Panel Toggle listeners
    if (cartTrigger) {
        cartTrigger.addEventListener('click', openCartPanel);
    }
    if (cartCloseBtn) {
        cartCloseBtn.addEventListener('click', closeCartPanel);
    }
    if (cartBackdrop) {
        cartBackdrop.addEventListener('click', closeCartPanel);
    }

    function openCartPanel() {
        cartPanel.classList.add('open');
        cartBackdrop.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    }

    function closeCartPanel() {
        cartPanel.classList.remove('open');
        cartBackdrop.style.display = 'none';
        document.body.style.overflow = 'auto'; // Unlock background scrolling
    }

    /**
     * Function: Add a product item to cart bag state
     * @param {Object} product - Product data object
     */
    function addProductToCart(product) {
        const existingItem = cart.find(item => item.product.id === product.id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ product, quantity: 1 });
        }

        saveCartAndSync();
        openCartPanel(); // Slide open cart panel on add
    }

    function saveCartAndSync() {
        localStorage.setItem('techgearCart', JSON.stringify(cart));
        syncAndRenderCart();
    }

    /**
     * Function: Dynamic rendering of shopping cart items and subtotals calculation
     */
    function syncAndRenderCart() {
        // Compute item badge count
        const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountBadge.textContent = totalItemsCount;
        cartHeaderCount.textContent = `${totalItemsCount} item${totalItemsCount !== 1 ? 's' : ''}`;

        // Toggle Empty Cart State panel
        if (cart.length === 0) {
            cartEmptyPanel.style.display = 'flex';
            cartItemsList.style.display = 'none';
            cartSummaryFooter.style.display = 'none';
        } else {
            cartEmptyPanel.style.display = 'none';
            cartItemsList.style.display = 'block';
            cartSummaryFooter.style.display = 'block';

            cartItemsList.innerHTML = '';
            
            let totalSubtotal = 0;

            cart.forEach(item => {
                const itemCost = item.product.price * item.quantity;
                totalSubtotal += itemCost;

                const itemRow = document.createElement('div');
                itemRow.className = 'cart-item';
                itemRow.innerHTML = `
                    <div class="cart-item-icon">
                        <i class="fas ${item.product.icon}"></i>
                    </div>
                    <div class="cart-item-details">
                        <div>
                            <h4 class="cart-item-name">${item.product.name}</h4>
                            <span class="cart-item-price">$${item.product.price} each</span>
                        </div>
                        <div class="cart-item-controls">
                            <div class="qty-adjusters">
                                <button class="qty-btn qty-minus" aria-label="Decrease quantity"><i class="fas fa-minus"></i></button>
                                <span class="qty-val">${item.quantity}</span>
                                <button class="qty-btn qty-plus" aria-label="Increase quantity"><i class="fas fa-plus"></i></button>
                            </div>
                            <button class="cart-item-delete" aria-label="Delete item"><i class="fas fa-trash-can"></i></button>
                        </div>
                    </div>
                `;

                // Quantity decrease
                itemRow.querySelector('.qty-minus').addEventListener('click', () => {
                    if (item.quantity > 1) {
                        item.quantity--;
                        saveCartAndSync();
                    }
                });

                // Quantity increase
                itemRow.querySelector('.qty-plus').addEventListener('click', () => {
                    item.quantity++;
                    saveCartAndSync();
                });

                // Delete item
                itemRow.querySelector('.cart-item-delete').addEventListener('click', () => {
                    itemRow.classList.add('removing');
                    itemRow.addEventListener('animationend', () => {
                        cart = cart.filter(c => c.product.id !== item.product.id);
                        saveCartAndSync();
                    });
                });

                cartItemsList.appendChild(itemRow);
            });

            // Perform calculations
            const taxCost = totalSubtotal * 0.05;
            // Free shipping on subtotals above $150, else $15
            const shippingCost = totalSubtotal > 150 ? 0 : 15;
            const grandTotal = totalSubtotal + taxCost + shippingCost;

            subtotalVal.textContent = `$${totalSubtotal.toFixed(2)}`;
            shippingVal.textContent = shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`;
            taxVal.textContent = `$${taxCost.toFixed(2)}`;
            
            const totalText = `$${grandTotal.toFixed(2)}`;
            totalAmountVal.textContent = totalText;
            modalTotalVal.textContent = totalText; // Update checkout modal total
        }
    }


    // ==========================================================================
    // 4. CHECKOUT MODAL & ORDER PROCESS
    // ==========================================================================
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            closeCartPanel();
            // Open Modal
            checkoutModal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Lock background
        });
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeCheckoutModal);
    }

    function closeCheckoutModal() {
        checkoutModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Unlock background
        // Reset form success/error states
        checkoutForm.style.display = 'flex';
        orderSuccessPanel.style.display = 'none';
    }

    // Input masks for Card formatting
    if (payCard) {
        payCard.addEventListener('input', (e) => {
            // Remove non-digit values
            let value = e.target.value.replace(/\D/g, '');
            // Space card every 4 digits
            let formatted = value.match(/.{1,4}/g);
            e.target.value = formatted ? formatted.join(' ') : '';
        });
    }

    if (payExpiry) {
        payExpiry.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                e.target.value = value.slice(0, 2) + '/' + value.slice(2, 4);
            } else {
                e.target.value = value;
            }
        });
    }

    if (payCvv) {
        payCvv.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }

    // Checkout Form Submit validations
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isFormValid = true;

            // Name
            if (shipName.value.trim() === '') {
                showFieldWarning(shipName);
                isFormValid = false;
            } else {
                clearFieldWarning(shipName);
            }

            // Email
            const emailVal = shipEmail.value.trim();
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (emailVal === '' || !emailRegex.test(emailVal)) {
                showFieldWarning(shipEmail);
                isFormValid = false;
            } else {
                clearFieldWarning(shipEmail);
            }

            // Address
            if (shipAddress.value.trim() === '') {
                showFieldWarning(shipAddress);
                isFormValid = false;
            } else {
                clearFieldWarning(shipAddress);
            }

            // Credit Card (Requires 16 digits spacing matches)
            const cardVal = payCard.value.replace(/\s/g, '');
            if (cardVal.length !== 16) {
                showFieldWarning(payCard);
                isFormValid = false;
            } else {
                clearFieldWarning(payCard);
            }

            // Expiry
            const expiryVal = payExpiry.value.trim();
            if (expiryVal.length !== 5 || !expiryVal.includes('/')) {
                showFieldWarning(payExpiry);
                isFormValid = false;
            } else {
                clearFieldWarning(payExpiry);
            }

            // CVV
            const cvvVal = payCvv.value.trim();
            if (cvvVal.length !== 3) {
                showFieldWarning(payCvv);
                isFormValid = false;
            } else {
                clearFieldWarning(payCvv);
            }

            if (isFormValid) {
                // Display success
                checkoutForm.style.display = 'none';
                orderSuccessPanel.style.display = 'flex';

                // Clear Cart
                cart = [];
                saveCartAndSync();
            }
        });
    }

    if (successDismissBtn) {
        successDismissBtn.addEventListener('click', closeCheckoutModal);
    }


    // ==========================================================================
    // 5. CUSTOMER REVIEWS WIDGET LOGICS
    // ==========================================================================
    
    // Stars rating select binds
    if (ratingSelect) {
        const starBtns = ratingSelect.querySelectorAll('.star-select-btn');
        starBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                starBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeReviewRating = parseInt(btn.getAttribute('data-rating'));
            });
        });
    }

    // Review Submission
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isFormValid = true;

            // Name
            if (reviewAuthor.value.trim() === '') {
                showFieldWarning(reviewAuthor);
                isFormValid = false;
            } else {
                clearFieldWarning(reviewAuthor);
            }

            // Review text
            if (reviewText.value.trim() === '') {
                showFieldWarning(reviewText);
                isFormValid = false;
            } else {
                clearFieldWarning(reviewText);
            }

            if (isFormValid) {
                const newReview = {
                    author: reviewAuthor.value.trim(),
                    rating: activeReviewRating,
                    text: reviewText.value.trim()
                };

                reviews.unshift(newReview);
                localStorage.setItem('techgearReviews', JSON.stringify(reviews));
                
                // Re-render
                renderReviewsList();

                // Reset review composer
                reviewForm.reset();
                if (ratingSelect) {
                    const starBtns = ratingSelect.querySelectorAll('.star-select-btn');
                    starBtns.forEach(b => b.classList.remove('active'));
                    starBtns[0].classList.add('active'); // Reset to 5 stars
                    activeReviewRating = 5;
                }
            }
        });
    }

    /**
     * Function: Dynamic rendering of reviews list and dynamic recalculation of average scores
     */
    function renderReviewsList() {
        if (!reviewsListGrid) return;

        reviewsListGrid.innerHTML = '';
        
        let ratingSum = 0;

        reviews.forEach(rev => {
            ratingSum += rev.rating;

            const reviewCard = document.createElement('div');
            reviewCard.className = 'review-card';

            let starsHTML = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= rev.rating) {
                    starsHTML += '<i class="fas fa-star"></i>';
                } else {
                    starsHTML += '<i class="far fa-star"></i>';
                }
            }

            reviewCard.innerHTML = `
                <header class="review-card-header">
                    <span class="review-card-author">${rev.author}</span>
                    <div class="review-card-stars">${starsHTML}</div>
                </header>
                <p class="review-card-body">"${rev.text}"</p>
            `;

            reviewsListGrid.appendChild(reviewCard);
        });

        // Compute averages
        const averageScore = reviews.length > 0 ? (ratingSum / reviews.length) : 5.0;
        averageScoreVal.textContent = averageScore.toFixed(1);
        totalReviewsCount.textContent = `Based on ${reviews.length} review${reviews.length !== 1 ? 's' : ''}`;

        // Set average stars
        averageStarsVal.innerHTML = '';
        const fullStars = Math.floor(averageScore);
        const hasHalf = averageScore % 1 >= 0.3; // Show half star if remainder is substantial
        
        for (let i = 1; i <= 5; i++) {
            const star = document.createElement('i');
            if (i <= fullStars) {
                star.className = 'fas fa-star';
            } else if (i === fullStars + 1 && hasHalf) {
                star.className = 'fas fa-star-half-stroke';
            } else {
                star.className = 'far fa-star';
            }
            averageStarsVal.appendChild(star);
        }
    }


    // ==========================================================================
    // SHARED INPUT FIELD ERROR HELPERS
    // ==========================================================================
    function showFieldWarning(inputElement) {
        const group = inputElement.closest('.form-group');
        if (group) group.classList.add('invalid');
    }

    function clearFieldWarning(inputElement) {
        const group = inputElement.closest('.form-group');
        if (group) group.classList.remove('invalid');
    }
});
