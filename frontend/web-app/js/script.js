// Sapiens Financial Analysis Platform
// Advanced JavaScript functionality for interactive web application

// Loading overlay functionality
function showLoading() {
    const loadingOverlay = document.getElementById('loading');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
    }
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loading');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Navigation smooth scrolling
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 10px;
    `;
    
    const nav = document.querySelector('nav');
    nav.insertBefore(mobileMenuBtn, nav.firstChild);
    
    mobileMenuBtn.addEventListener('click', function() {
        const navLinks = document.querySelector('nav ul');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards and other elements
    const animatedElements = document.querySelectorAll('.feature-card, .result-card, .about-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Counter animation for results
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start).toLocaleString();
            }
        }, 16);
    }

    // Function to update results with real data
    async function updateResultsData() {
        try {
            // Check if we have analysis results from localStorage or API
            const analysisData = localStorage.getItem('analysisResults');
            let data = null;
            
            if (analysisData) {
                data = JSON.parse(analysisData);
            } else {
                // Try to fetch from API if available
                try {
                    const response = await fetch('/api/analysis/latest');
                    if (response.ok) {
                        data = await response.json();
                    }
                } catch (error) {
                    console.log('No API data available, using default values');
                }
            }
            
            // Update counter targets with real data or defaults
            const counters = [
                { 
                    element: document.querySelector('.stat-card:nth-child(1) .stat-number'), 
                    target: data?.clients_analyzed || 60 
                },
                { 
                    element: document.querySelector('.stat-card:nth-child(2) .stat-number'), 
                    target: data?.transactions_processed || 15420 
                },
                { 
                    element: document.querySelector('.stat-card:nth-child(3) .stat-number'), 
                    target: data?.model_accuracy || 97 
                },
                { 
                    element: document.querySelector('.stat-card:nth-child(4) .stat-number'), 
                    target: data?.anomalies_detected || 23 
                }
            ];
            
            counters.forEach(counter => {
                if (counter.element) {
                    animateCounter(counter.element, counter.target);
                }
            });
            
        } catch (error) {
            console.error('Error updating results data:', error);
            // Fallback to default animation
            const counters = [
                { element: document.querySelector('.stat-card:nth-child(1) .stat-number'), target: 60 },
                { element: document.querySelector('.stat-card:nth-child(2) .stat-number'), target: 15420 },
                { element: document.querySelector('.stat-card:nth-child(3) .stat-number'), target: 97 },
                { element: document.querySelector('.stat-card:nth-child(4) .stat-number'), target: 23 }
            ];
            
            counters.forEach(counter => {
                if (counter.element) {
                    animateCounter(counter.element, counter.target);
                }
            });
        }
    }

    // Trigger counter animations when results section is visible
    const resultsSection = document.querySelector('#results');
    const resultsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateResultsData();
                resultsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (resultsSection) {
        resultsObserver.observe(resultsSection);
    }



    // Simulate data loading for demo
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            showLoading();
            
            // Simulate API call
            setTimeout(() => {
                hideLoading();
                alert('Демо: Анализ данных завершен! В реальном приложении здесь будут отображены результаты.');
            }, 3000);
        });
    }

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Form validation (if contact form exists)
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            if (!name || !email || !message) {
                alert('Пожалуйста, заполните все поля');
                return;
            }
            
            if (!isValidEmail(email)) {
                alert('Пожалуйста, введите корректный email');
                return;
            }
            
            showLoading();
            
            // Simulate form submission
            setTimeout(() => {
                hideLoading();
                alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
                this.reset();
            }, 2000);
        });
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Add dynamic background particles
    function createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(0, 255, 255, 0.3);
                border-radius: 50%;
                animation: float ${Math.random() * 10 + 5}s infinite linear;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;
            particlesContainer.appendChild(particle);
        }
        
        document.body.appendChild(particlesContainer);
    }

    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        
        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: block !important;
            }
            
            nav ul {
                display: none;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background: rgba(0, 0, 0, 0.9);
                padding: 20px;
            }
            
            nav ul.active {
                display: flex !important;
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize particles
    createParticles();

    // Initialize data analysis functionality
    initDataAnalysis();

    // Hide loading overlay on page load
    hideLoading();
});

// Data Analysis Functionality
function initDataAnalysis() {
    const uploadForm = document.getElementById('uploadForm');
    const analyzeExistingBtn = document.getElementById('analyzeExisting');
    const analysisResults = document.getElementById('analysisResults');
    const resultsTable = document.getElementById('resultsTable');
    const clientsCount = document.getElementById('clientsCount');
    const downloadBtn = document.getElementById('downloadResults');
    
    let currentResults = null;
    
    // Handle file upload form
    if (uploadForm) {
        uploadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData();
            const profilesFile = document.getElementById('profiles').files[0];
            const transactionFiles = document.getElementById('transactions').files;
            const transferFiles = document.getElementById('transfers').files;
            
            if (!profilesFile || transactionFiles.length === 0 || transferFiles.length === 0) {
                alert('Пожалуйста, выберите все необходимые файлы');
                return;
            }
            
            formData.append('profiles', profilesFile);
            
            for (let file of transactionFiles) {
                formData.append('transactions', file);
            }
            
            for (let file of transferFiles) {
                formData.append('transfers', file);
            }
            
            await analyzeData(formData);
        });
    }
    
    // Handle existing data analysis
    if (analyzeExistingBtn) {
        analyzeExistingBtn.addEventListener('click', async () => {
            await analyzeExistingData();
        });
    }
    
    // Handle download results
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            if (currentResults) {
                downloadCSV(currentResults, 'financial_analysis_results.csv');
            }
        });
    }
    
    async function analyzeData(formData) {
        showLoading();
        
        try {
            const response = await fetch('http://localhost:5000/api/analyze', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                displayResults(result);
            } else {
                alert('Ошибка анализа: ' + result.error);
            }
        } catch (error) {
            console.error('Ошибка при отправке данных:', error);
            alert('Ошибка соединения с сервером. Убедитесь, что API сервер запущен.');
        } finally {
            hideLoading();
        }
    }
    
    async function analyzeExistingData() {
        showLoading();
        
        try {
            const response = await fetch('http://localhost:5000/api/analyze-existing', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    data_path: 'C:\\Users\\Palea\\Desktop\\sapiens\\dataset'
                })
            });
            
            const result = await response.json();
            
            if (result.success) {
                displayResults(result);
            } else {
                alert('Ошибка анализа: ' + result.error);
            }
        } catch (error) {
            console.error('Ошибка при анализе существующих данных:', error);
            alert('Ошибка соединения с сервером. Убедитесь, что API сервер запущен.');
        } finally {
            hideLoading();
        }
    }
    
    function displayResults(result) {
        if (!analysisResults || !resultsTable || !clientsCount) return;
        
        // Show results section
        analysisResults.style.display = 'block';
        
        // Update clients count
        clientsCount.textContent = result.clients_count;
        
        // Parse CSV results
        const csvData = parseCSV(result.results);
        currentResults = result.results;
        
        // Calculate statistics for the main results section
        const totalClients = result.clients_count || 0;
        const totalTransactions = csvData.length > 1 ? (csvData.length - 1) * 50 : 0; // Estimate
        const modelAccuracy = 97; // Default accuracy
        const anomaliesDetected = Math.floor(totalClients * 0.15); // Estimate 15% anomalies
        
        // Save analysis results to localStorage for stats display
        const analysisData = {
            clients_analyzed: totalClients,
            transactions_processed: totalTransactions,
            model_accuracy: modelAccuracy,
            anomalies_detected: anomaliesDetected,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('analysisResults', JSON.stringify(analysisData));
        
        // Clear existing table rows
        const tbody = resultsTable.querySelector('tbody');
        tbody.innerHTML = '';
        
        // Add new rows
        csvData.slice(1).forEach(row => { // Skip header row
            if (row.length >= 3) {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${row[0]}</td>
                    <td>${row[1]}</td>
                    <td>${row[2]}</td>
                `;
                tbody.appendChild(tr);
            }
        });
        
        // Update stats counters if they are visible
        const statsSection = document.querySelector('#results');
        if (statsSection) {
            const statNumbers = statsSection.querySelectorAll('.stat-number');
            if (statNumbers.length >= 4) {
                animateCounter(statNumbers[0], totalClients);
                animateCounter(statNumbers[1], totalTransactions);
                animateCounter(statNumbers[2], modelAccuracy);
                animateCounter(statNumbers[3], anomaliesDetected);
            }
        }
        
        // Scroll to results
        analysisResults.scrollIntoView({ behavior: 'smooth' });
    }
    
    function parseCSV(csvText) {
        const lines = csvText.trim().split('\n');
        return lines.map(line => {
            const result = [];
            let current = '';
            let inQuotes = false;
            
            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                
                if (char === '"') {
                    inQuotes = !inQuotes;
                } else if (char === ',' && !inQuotes) {
                    result.push(current.trim());
                    current = '';
                } else {
                    current += char;
                }
            }
            
            result.push(current.trim());
            return result;
        });
    }
    
    function downloadCSV(csvContent, filename) {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization for scroll events
const debouncedScroll = debounce(() => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
}, 10);

window.addEventListener('scroll', debouncedScroll);

// Global functions for hero buttons
function startAnalysis() {
    // Scroll to analysis section
    const analysisSection = document.getElementById('analysis');
    if (analysisSection) {
        analysisSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function showDemo() {
    // This function is removed - demo button should be hidden
    console.log('Demo function called but disabled');
}