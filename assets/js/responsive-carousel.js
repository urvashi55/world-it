// Enhanced Responsive Carousel for Our Services Section
document.addEventListener('DOMContentLoaded', function() {
    
    // Hamburger Menu Functionality
    const toggle = document.querySelector('.as_toggle');
    const menuWrapper = document.querySelector('.as_menu_wrapper');
    
    if (toggle) {
        toggle.addEventListener('click', function() {
            menuWrapper.classList.toggle('menu_open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuWrapper.contains(e.target) && !toggle.contains(e.target)) {
                menuWrapper.classList.remove('menu_open');
            }
        });
    }
    
    // Enhanced Carousel Functionality
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    
    if (track && prevBtn && nextBtn) {
        let index = 0;
        let cardsToShow = getCardsToShow();
        let totalCards = track.children.length;
        let maxIndex = Math.max(0, totalCards - cardsToShow);
        
        function getCardsToShow() {
            const width = window.innerWidth;
            if (width <= 768) return 1;
            if (width <= 992) return 2;
            if (width <= 1200) return 3;
            return 4;
        }
        
        function updateCarousel() {
            const cardWidth = track.children[0].offsetWidth;
            const gap = 20;
            const translateX = index * (cardWidth + gap);
            track.style.transform = `translateX(-${translateX}px)`;
        }
        
        function nextSlide() {
            if (index < maxIndex) {
                index++;
            } else {
                index = 0;
            }
            updateCarousel();
        }
        
        function prevSlide() {
            if (index > 0) {
                index--;
            } else {
                index = maxIndex;
            }
            updateCarousel();
        }
        
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        // Auto-slide functionality
        let autoSlideInterval = setInterval(nextSlide, 4000);
        
        // Pause auto-slide on hover
        track.addEventListener('mouseenter', function() {
            clearInterval(autoSlideInterval);
        });
        
        track.addEventListener('mouseleave', function() {
            autoSlideInterval = setInterval(nextSlide, 4000);
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            cardsToShow = getCardsToShow();
            maxIndex = Math.max(0, totalCards - cardsToShow);
            
            // Reset index if it's beyond the new max
            if (index > maxIndex) {
                index = maxIndex;
            }
            
            updateCarousel();
            
            // Hide/show arrows based on screen size
            if (window.innerWidth <= 768) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'none';
            } else {
                prevBtn.style.display = 'flex';
                nextBtn.style.display = 'flex';
            }
        });
        
        // Initial setup
        window.dispatchEvent(new Event('resize'));
        
        // Touch/swipe support for mobile
        let startX = 0;
        let endX = 0;
        
        track.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        });
        
        track.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        });
        
        function handleSwipe() {
            const threshold = 50;
            const diff = startX - endX;
            
            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        }
    }
    
    // Gallery Lightbox Functionality
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('galleryLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeLightbox = document.getElementById('closeLightbox');
    
    if (galleryItems.length > 0 && lightbox) {
        galleryItems.forEach(img => {
            img.addEventListener('click', function() {
                lightbox.style.display = 'flex';
                lightboxImg.src = this.src;
            });
        });
        
        if (closeLightbox) {
            closeLightbox.addEventListener('click', function() {
                lightbox.style.display = 'none';
                lightboxImg.src = '';
            });
        }
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
                lightboxImg.src = '';
            }
        });
    }
    
    // Counter Animation
    function animateCounters() {
        const counters = document.querySelectorAll('.counter-number');
        const speed = 200;
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const increment = target / speed;
            
            function updateCounter() {
                if (count < target) {
                    count += increment;
                    counter.textContent = Math.ceil(count);
                    setTimeout(updateCounter, 1);
                } else {
                    counter.textContent = target.toFixed(target % 1 ? 1 : 0);
                }
            }
            
            updateCounter();
        });
    }
    
    // Intersection Observer for counter animation
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Trigger counter animation if it's a counter section
                if (entry.target.classList.contains('counter-section')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);
    
    // Observe counter items
    document.querySelectorAll('.counter-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease';
        observer.observe(item);
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Additional utility functions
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

// Optimize resize events
window.addEventListener('resize', debounce(function() {
    // Handle any additional resize logic here
}, 250));