// JavaScript for Task 3: Interactive Dev Hub

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. INTERACTIVE FE TRIVIA QUIZ
    // ==========================================================================
    
    // Quiz Questions Data
    const quizData = [
        {
            question: "Which HTML5 element is used to define semantic navigation links?",
            options: ["<navigate>", "<nav>", "<links>", "<menu>"],
            correct: 1
        },
        {
            question: "What does the 'flex-flow' shorthand property combine in CSS?",
            options: [
                "flex-wrap and justify-content",
                "flex-grow and flex-shrink",
                "flex-direction and flex-wrap",
                "flex-basis and align-items"
            ],
            correct: 2
        },
        {
            question: "Which method is used in JavaScript to select elements by their CSS class name?",
            options: [
                "document.selectClass()",
                "document.getElementsByClassName()",
                "document.querySelectorClass()",
                "document.findClassElements()"
            ],
            correct: 1
        },
        {
            question: "How do you check for a specific email syntax format in JavaScript?",
            options: [
                "Using string.split('@')",
                "Using a Regular Expression (Regex)",
                "Using the email.validate() method",
                "Using an array lookup loop"
            ],
            correct: 1
        },
        {
            question: "What is the primary purpose of the CSS media query rules?",
            options: [
                "To optimize load times for images",
                "To write script hooks for screen readers",
                "To target specific device properties and adapt layouts",
                "To define query logic for databases"
            ],
            correct: 2
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOptionIndex = null;
    let hasAnswered = false;

    // DOM Elements
    const questionText = document.getElementById('questionText');
    const optionsGrid = document.getElementById('optionsGrid');
    const nextBtn = document.getElementById('nextBtn');
    const currentScoreSpan = document.getElementById('currentScore');
    const quizProgressTag = document.getElementById('quizProgressTag');
    const progressBar = document.getElementById('progressBar');
    
    const quizActiveBody = document.getElementById('quizActiveBody');
    const quizResultBody = document.getElementById('quizResultBody');
    const finalScoreText = document.getElementById('finalScoreText');
    const totalQuestionsText = document.getElementById('totalQuestionsText');
    const resultFeedback = document.getElementById('resultFeedback');
    const restartBtn = document.getElementById('restartBtn');

    // Initialize Quiz
    loadQuestion();

    // Event Listener: Next Button click
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showQuizResults();
        }
    });

    // Event Listener: Restart Quiz
    restartBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        selectedOptionIndex = null;
        hasAnswered = false;
        
        currentScoreSpan.textContent = '0';
        quizResultBody.style.display = 'none';
        quizActiveBody.style.display = 'block';
        
        loadQuestion();
    });

    /**
     * Function: Loads current question details into the DOM
     */
    function loadQuestion() {
        // Reset states
        selectedOptionIndex = null;
        hasAnswered = false;
        nextBtn.disabled = true;
        
        const currentData = quizData[currentQuestionIndex];
        
        // Update headers/counter
        quizProgressTag.textContent = `Question ${currentQuestionIndex + 1}/${quizData.length}`;
        questionText.textContent = currentData.question;
        
        // Update progress bar width
        const progressPercentage = ((currentQuestionIndex + 1) / quizData.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Render option buttons
        optionsGrid.innerHTML = '';
        currentData.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.addEventListener('click', () => handleOptionSelection(index, button));
            optionsGrid.appendChild(button);
        });
    }

    /**
     * Function: Handles option button selections
     * @param {number} selectedIndex - Index of option selected
     * @param {HTMLButtonElement} btn - Selected button element
     */
    function handleOptionSelection(selectedIndex, btn) {
        if (hasAnswered) return; // Prevent double clicking/changing answer

        selectedOptionIndex = selectedIndex;
        hasAnswered = true;
        
        const currentData = quizData[currentQuestionIndex];
        const isCorrect = selectedOptionIndex === currentData.correct;
        
        // Update scores
        if (isCorrect) {
            score++;
            currentScoreSpan.textContent = score;
            btn.classList.add('correct');
        } else {
            btn.classList.add('incorrect');
            // Highlight the correct answer
            const optionBtns = optionsGrid.querySelectorAll('.option-btn');
            optionBtns[currentData.correct].classList.add('correct');
        }

        // Disable all buttons
        const allOptionBtns = optionsGrid.querySelectorAll('.option-btn');
        allOptionBtns.forEach((button) => {
            button.disabled = true;
        });

        // Enable next question button
        nextBtn.disabled = false;
    }

    /**
     * Function: Displays the quiz result screen
     */
    function showQuizResults() {
        quizActiveBody.style.display = 'none';
        quizResultBody.style.display = 'block';
        
        finalScoreText.textContent = score;
        totalQuestionsText.textContent = quizData.length;

        // Custom feedback messaging based on scores
        if (score === quizData.length) {
            resultFeedback.textContent = "Outstanding! You got a perfect score. You are ready for advanced frontend tasks!";
        } else if (score >= quizData.length - 2) {
            resultFeedback.textContent = "Great job! You have a solid grasp of web development basics. Keep refining your skills.";
        } else {
            resultFeedback.textContent = "Nice attempt! Review the questions and try again to improve your score.";
        }
    }


    // ==========================================================================
    // 2. LIVE METEOROLOGICAL STATION (API FETCHING)
    // ==========================================================================
    
    // DOM Elements
    const cityBtns = document.querySelectorAll('.city-btn');
    const cityNameHeader = document.getElementById('cityName');
    const cityCoordsSpan = document.getElementById('cityCoords');
    const tempValSpan = document.getElementById('tempVal');
    const humidityValSpan = document.getElementById('humidityVal');
    const windValSpan = document.getElementById('windVal');
    const weatherIconDiv = document.getElementById('weatherIcon');

    const weatherPanel = document.getElementById('weatherPanel');
    const weatherLoading = document.getElementById('weatherLoading');
    const weatherError = document.getElementById('weatherError');

    // Bind event handlers to City Buttons
    cityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active states
            cityBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Fetch weather metrics
            const city = btn.getAttribute('data-city');
            const lat = btn.getAttribute('data-lat');
            const lon = btn.getAttribute('data-lon');
            
            fetchWeather(city, lat, lon);
        });
    });

    // Initial weather load for default city (Bangalore)
    fetchWeather('Bangalore', '12.9716', '77.5946');

    /**
     * Function: Asynchronously fetches weather data from Open-Meteo API
     * @param {string} city - Name of the city
     * @param {string} lat - Latitude
     * @param {string} lon - Longitude
     */
    async function fetchWeather(city, lat, lon) {
        // Toggle view states
        weatherPanel.style.display = 'none';
        weatherError.style.display = 'none';
        weatherLoading.style.display = 'flex';

        cityNameHeader.textContent = city;
        cityCoordsSpan.textContent = `${parseFloat(lat).toFixed(2)}°N, ${parseFloat(lon).toFixed(2)}°E`;

        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

        try {
            const response = await fetch(apiUrl);
            
            if (!response.ok) {
                throw new Error('Network response check failed');
            }

            const data = await response.json();
            
            // Map metrics to DOM
            tempValSpan.textContent = Math.round(data.current.temperature_2m);
            humidityValSpan.textContent = `${data.current.relative_humidity_2m}%`;
            windValSpan.textContent = `${data.current.wind_speed_10m} km/h`;
            
            // Set Weather Status Icon
            setWeatherStatusIcon(data.current.weather_code);

            // Display results
            weatherLoading.style.display = 'none';
            weatherPanel.style.display = 'block';

        } catch (error) {
            console.error('API Fetch Error:', error);
            weatherLoading.style.display = 'none';
            weatherError.style.display = 'flex';
        }
    }

    /**
     * Function: Sets corresponding weather icon based on Open-Meteo weather code
     * @param {number} code - WMO weather code
     */
    function setWeatherStatusIcon(code) {
        weatherIconDiv.innerHTML = '';
        const icon = document.createElement('i');

        // WMO Weather interpretation codes
        if (code === 0) {
            icon.className = 'fas fa-sun'; // Sunny
        } else if (code >= 1 && code <= 3) {
            icon.className = 'fas fa-cloud-sun'; // Partly cloudy
        } else if (code === 45 || code === 48) {
            icon.className = 'fas fa-smog'; // Fog
        } else if ((code >= 51 && code <= 55) || (code >= 61 && code <= 65)) {
            icon.className = 'fas fa-cloud-showers-heavy'; // Rain/Drizzle
        } else if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
            icon.className = 'fas fa-snowflake'; // Snow
        } else if (code >= 95 && code <= 99) {
            icon.className = 'fas fa-cloud-bolt'; // Thunderstorm
        } else {
            icon.className = 'fas fa-cloud'; // Cloudy default
        }

        weatherIconDiv.appendChild(icon);
    }


    // ==========================================================================
    // 3. DAILY ADVICE GENERATOR (API FETCHING)
    // ==========================================================================
    
    // DOM Elements
    const fetchQuoteBtn = document.getElementById('fetchQuoteBtn');
    const quoteText = document.getElementById('quoteText');

    // Fetch initial advice on load
    fetchAdvice();

    // Bind click listener
    fetchQuoteBtn.addEventListener('click', fetchAdvice);

    /**
     * Function: Asynchronously fetches a random piece of advice
     */
    async function fetchAdvice() {
        quoteText.textContent = "Fetching advice...";
        fetchQuoteBtn.disabled = true;

        // Advice Slip API is free, keyless, and returns random quotes
        const adviceUrl = 'https://api.adviceslip.com/advice';

        try {
            // Add cache busting query parameter to bypass browser caching
            const response = await fetch(`${adviceUrl}?cb=${new Date().getTime()}`);
            
            if (!response.ok) {
                throw new Error('Advice API failed');
            }

            const data = await response.json();
            quoteText.textContent = `"${data.slip.advice}"`;
            
        } catch (error) {
            console.error('Advice Fetch Error:', error);
            quoteText.textContent = `"The only constant in software development is change. Keep building!"`;
        } finally {
            fetchQuoteBtn.disabled = false;
        }
    }
});
