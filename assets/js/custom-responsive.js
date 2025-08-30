$(document).ready(function(){
    // Enhanced banner slider with responsive arrows
    $('.as_banner_slider').slick({
        dots: false,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        prevArrow: '<button type="button" class="slick-prev as_btn"><span><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" preserveAspectRatio="xMidYMid" width="8" height="15" viewBox="0 0 8 15"> <image xlink:href="data:img/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAPCAMAAADu1H4BAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAaVBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAAD8pYtkAAAAIXRSTlMA1ea/6671JJ/9LZA7gUx28linaftidVeLPJczoSy1+sniUnu2AAAAAWJLR0QAiAUdSAAAAAlwSFlzAAAuIwAALiMBeKU/dgAAAE1JREFUCNcly0USwDAMBEE77DA4jPP/T6Zk6dJzWBkTzkZqTBJMyXKxwJViBbXYQCt29EMYwqifE37WWmDV2mDXOnCn1oW/tR5eDfPZHwl7BIGPaP/tAAAAAElFTkSuQmCC" width="8" height="15"/> </svg></span></button>',
        nextArrow: '<button type="button" class="slick-next as_btn"><span><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" preserveAspectRatio="xMidYMid" width="8" height="15" viewBox="0 0 8 15"> <image xlink:href="data:img/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAPCAMAAADu1H4BAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAflBMVEUAAAD///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AAADvEKCAAAAAKHRSTlMAwukcx+QNCdLUAwjfyRbuuyX4qzDhmWw27Iwt/p73uREP2svRBLXYnrw30wAAAAFiS0dEAIgFHUgAAAAJcEhZcwAALiMAAC4jAXilP3YAAABVSURBVAjXJctVEsAwCEXRpC6pu6epvf2vsBPg554ZQEjHFTQe/IAQRogTUqqQ8TIvULKqGg2r7dCzBoA6TphtlxUbfe04bLWCtD0NLjq8YR7C+2nqDzu8BZoG2fHJAAAAAElFTkSuQmCC" width="8" height="15"/> </svg></span></button>',
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    arrows: true
                }
            },
            {
                breakpoint: 991,
                settings: {
                    arrows: true
                }
            },
            {
                breakpoint: 768,
                settings: {
                    arrows: true
                }
            },
            {
                breakpoint: 576,
                settings: {
                    arrows: true
                }
            }
        ]
    });

    // Enhanced hamburger menu functionality
    $('.as_toggle').on('click', function(e){
        e.preventDefault();
        e.stopPropagation();
        $(this).closest('.as_menu_wrapper').toggleClass('menu_open');
        $('body').toggleClass('menu-open');
    });
    
    // Close menu when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.as_menu_wrapper').length) {
            $('.as_menu_wrapper').removeClass('menu_open');
            $('body').removeClass('menu-open');
        }
    });
    
    // Submenu functionality for mobile
    $('.as_menu > ul > li > a').on('click', function(e) {
        if ($(window).width() <= 991) {
            if ($(this).siblings('.as_submenu').length > 0) {
                e.preventDefault();
                $(this).siblings('.as_submenu').slideToggle();
                $(this).parent().toggleClass('submenu-open');
            }
        }
    });

    // Enhanced Our Services Carousel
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
            const gap = parseInt(getComputedStyle(track).gap) || 20;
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
        
        // Auto-slide
        let autoSlideInterval = setInterval(nextSlide, 4000);
        
        // Pause on hover
        $(track).hover(
            function() { clearInterval(autoSlideInterval); },
            function() { autoSlideInterval = setInterval(nextSlide, 4000); }
        );
        
        // Handle resize
        $(window).on('resize', function() {
            cardsToShow = getCardsToShow();
            maxIndex = Math.max(0, totalCards - cardsToShow);
            
            if (index > maxIndex) {
                index = maxIndex;
            }
            
            updateCarousel();
            
            // Hide/show arrows on mobile
            if (window.innerWidth <= 768) {
                $('.carousel-btn').hide();
            } else {
                $('.carousel-btn').show();
            }
        });
        
        // Initial setup
        $(window).trigger('resize');
        
        // Touch support for mobile
        let startX = 0;
        let endX = 0;
        
        track.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        });
        
        track.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });
    }

    // Customer slider
    $('.as_customer_for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        speed: 800,
        dots: false,
        arrows: false,
        fade: true,
        asNavFor: '.as_customer_nav'
    });
    
    $('.as_customer_nav').slick({
        slidesToShow: 6,
        arrows: false,
        slidesToScroll: 1,
        asNavFor: '.as_customer_for',
        dots: false,
        centerMode: true,
        focusOnSelect: true,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 4
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 3
                }
            }
        ]
    });

    // Gallery lightbox
    $('.gallery-item img').on('click', function() {
        $('#galleryLightbox').fadeIn();
        $('#lightboxImg').attr('src', $(this).attr('src'));
    });
    
    $('#closeLightbox, #galleryLightbox').on('click', function(e) {
        if (e.target === this) {
            $('#galleryLightbox').fadeOut();
            $('#lightboxImg').attr('src', '');
        }
    });

    // Counter animation
    $('.as_number > span > span').countTo();

    // Search functionality
    $('.as_search').on('click', function(){
        $(this).parent().find('.as_search_boxpopup').addClass('popup_open');
    });
    
    $('.as_cancel').on('click', function(){
        $(this).parent().removeClass('popup_open');
    });

    // Cart functionality
    $('.as_cart_wrapper').on('click', function(){
        $(this).parent().toggleClass('cart_open');
    });

    // Login/Signup modal
    $('.as_signup').on('click', function(){
        $(this).closest('.modal-body').find('.as_login_box').removeClass('active');
        $(this).closest('.modal-body').find('.as_signup_box').addClass('active');
        $(this).closest('.modal-content').find('.modal-title').text('Sign Up');
    });
    
    $('.as_login').on('click', function(){
        $(this).closest('.modal-body').find('.as_login_box').addClass('active');
        $(this).closest('.modal-body').find('.as_signup_box').removeClass('active');
        $(this).closest('.modal-content').find('.modal-title').text('Login');
    });

    // Select2 initialization
    if($('.as_select_box').length){
        $(".as_select_box select").select2({
            placeholder: 'data-placeholder',
            allowClear: true
        });
    }

    // Datepicker
    $('.as_datepicker').datepicker({
        language: 'en'
    });

    // Timepicker
    $('.as_timepicker').datepicker({
        dateFormat: ' ',
        timepicker: true,
        classes: 'only-timepicker',
        language: 'en' 
    });

    // Quantity controls
    $('.quantity .plus').on('click', function(){
        var num = parseInt($(this).closest('.quantity').find('input').val()) + 1; 
        $(this).closest('.quantity').find('input').val(num);
    }); 
    
    $('.quantity .minus').on('click', function(){
        var num = parseInt($(this).closest('.quantity').find('input').val()) - 1; 
        if (num >= 0) {
            $(this).closest('.quantity').find('input').val(num);
        }
    });

    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 100
            }, 800);
        }
    });
});

// Window load events
$(window).on('load', function(){
    $('.as_loader').addClass('hide');
});

// Window resize events
$(window).on('resize', function() {
    // Adjust carousel on resize
    if (typeof updateCarousel === 'function') {
        updateCarousel();
    }
    
    // Close mobile menu on resize to desktop
    if ($(window).width() > 991) {
        $('.as_menu_wrapper').removeClass('menu_open');
        $('body').removeClass('menu-open');
    }
});