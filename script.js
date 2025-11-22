// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const html = document.documentElement;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

// Theme toggle functionality
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if (themeIcon) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Gallery Modal
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('galleryModal');
const modalImage = document.querySelector('.modal-image');
const modalClose = document.querySelector('.modal-close');
const modalPrev = document.querySelector('.modal-prev');
const modalNext = document.querySelector('.modal-next');

let currentImageIndex = 0;
const totalImages = galleryItems.length;

// Open modal on gallery item click
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openModal();
    });
});

function openModal() {
    if (modal && modalImage) {
        // Get the image source from the clicked gallery item
        const clickedItem = galleryItems[currentImageIndex];
        const galleryImg = clickedItem.querySelector('.gallery-image');
        
        if (galleryImg && galleryImg.src) {
            modalImage.src = galleryImg.src;
            modalImage.alt = galleryImg.alt || `Тату работа ${currentImageIndex + 1}`;
        } else {
            // Fallback to placeholder if image not found
            modalImage.src = `https://via.placeholder.com/800x600/000000/FFFFFF?text=Тату+Работа+${currentImageIndex + 1}`;
        }
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Navigation in modal
if (modalPrev) {
    modalPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages;
        updateModalImage();
    });
}

if (modalNext) {
    modalNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % totalImages;
        updateModalImage();
    });
}

function updateModalImage() {
    if (modalImage && galleryItems[currentImageIndex]) {
        const galleryImg = galleryItems[currentImageIndex].querySelector('.gallery-image');
        
        if (galleryImg && galleryImg.src) {
            modalImage.src = galleryImg.src;
            modalImage.alt = galleryImg.alt || `Тату работа ${currentImageIndex + 1}`;
        } else {
            // Fallback to placeholder if image not found
            modalImage.src = `https://via.placeholder.com/800x600/000000/FFFFFF?text=Тату+Работа+${currentImageIndex + 1}`;
        }
    }
}

// Keyboard navigation in modal
document.addEventListener('keydown', (e) => {
    if (modal && modal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'ArrowLeft') {
            currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages;
            updateModalImage();
        } else if (e.key === 'ArrowRight') {
            currentImageIndex = (currentImageIndex + 1) % totalImages;
            updateModalImage();
        }
    }
});

// Google Form is embedded via iframe, no JavaScript handling needed
// Form submissions are handled directly by Google Forms

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'none';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Animate on scroll (simple fade-in effect)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Set initial state for hero section (should be visible immediately)
const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroSection.style.opacity = '1';
    heroSection.style.transform = 'translateY(0)';
}

// Video error handling
const aboutVideo = document.querySelector('.about-video-player');
const videoPlaceholder = document.querySelector('.video-placeholder');

if (aboutVideo) {
    aboutVideo.addEventListener('error', () => {
        // If video fails to load, show placeholder
        if (videoPlaceholder) {
            aboutVideo.style.display = 'none';
            videoPlaceholder.style.display = 'flex';
        }
    });
    
    // Optional: Add play/pause animation
    aboutVideo.addEventListener('play', () => {
        aboutVideo.style.transform = 'scale(1.02)';
        aboutVideo.style.transition = 'transform 0.3s ease';
    });
    
    aboutVideo.addEventListener('pause', () => {
        aboutVideo.style.transform = 'scale(1)';
    });
    
    // Убеждаемся, что элементы управления видны
    aboutVideo.addEventListener('loadedmetadata', () => {
        // Принудительно показываем элементы управления
        aboutVideo.style.zIndex = '10';
    });
    
    // Улучшаем видимость элементов управления при наведении
    aboutVideo.addEventListener('mouseenter', () => {
        aboutVideo.style.zIndex = '10';
    });
}

// ============================================
// YANDEX MAP - ПОЛНАЯ ПЕРЕЗАПИСЬ
// ============================================

(function() {
    'use strict';
    
    // Координаты студии: 55.202507, 61.318256
    // Пробуем альтернативный вариант - возможно порядок координат другой
    // Если точка не там, попробуйте другой вариант:
    // Вариант 1: [61.318256, 55.202507] - стандартный формат Яндекс.Карт [долгота, широта]
    // Вариант 2: [55.202507, 61.318256] - альтернативный [широта, долгота]
    const STUDIO_COORDINATES = [55.202507, 61.318256]; // Пробуем альтернативный вариант
    
    console.log('Инициализация карты с координатами:', STUDIO_COORDINATES);
    console.log('Если точка не там, попробуйте поменять на: [61.318256, 55.202507]');
    
    let mapInitialized = false;
    
    function waitForYmaps(callback, maxAttempts = 100) {
        let attempts = 0;
        
        function check() {
            attempts++;
            if (typeof ymaps !== 'undefined') {
                callback();
            } else if (attempts < maxAttempts) {
                setTimeout(check, 100);
            } else {
                console.error('Не удалось загрузить API Яндекс.Карт');
            }
        }
        
        check();
    }
    
    function hidePlaceholder() {
        const placeholder = document.getElementById('map-placeholder');
        if (placeholder) {
            placeholder.style.display = 'none';
        }
    }
    
    function createYandexMap() {
        if (mapInitialized) {
            return;
        }
        
        const mapElement = document.getElementById('yandex-map');
        if (!mapElement) {
            console.error('Элемент карты #yandex-map не найден');
            return;
        }
        
        try {
            // Скрываем placeholder
            hidePlaceholder();
            
            // Создаем карту
            const map = new ymaps.Map('yandex-map', {
                center: STUDIO_COORDINATES,
                zoom: 17,
                controls: ['zoomControl', 'fullscreenControl', 'typeSelector']
            });
            
            // Создаем метку
            const placemark = new ymaps.Placemark(
                STUDIO_COORDINATES,
                {
                    balloonContentHeader: '<div style="font-weight: bold; font-size: 16px; margin-bottom: 5px;">Студия тату</div>',
                    balloonContentBody: '<div style="margin: 10px 0;">ул. Солнечная, д. 10<br>Челябинск</div>',
                    balloonContentFooter: '<div style="color: #666;">Тату-мастер voodoo</div>',
                    hintContent: 'Студия тату'
                },
                {
                    preset: 'islands#blackDotIcon',
                    iconColor: '#000000'
                }
            );
            
            // Добавляем метку на карту
            map.geoObjects.add(placemark);
            
            // Открываем балун
            setTimeout(function() {
                placemark.balloon.open();
            }, 500);
            
            mapInitialized = true;
            console.log('✅ Карта успешно создана');
            console.log('📍 Координаты метки:', STUDIO_COORDINATES);
            console.log('💡 Если точка не там, попробуйте поменять координаты местами в коде');
            
        } catch (error) {
            console.error('Ошибка при создании карты:', error);
        }
    }
    
    function initMap() {
        waitForYmaps(function() {
            ymaps.ready(function() {
                createYandexMap();
            });
        });
    }
    
    // Запускаем инициализацию
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMap);
    } else {
        initMap();
    }
})();
