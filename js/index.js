// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            mainNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking outside or on backdrop
        document.addEventListener('click', function(event) {
            const isClickInsideNav = mainNav.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);
            const isClickOnBackdrop = event.target === mainNav || event.target.classList.contains('main-nav');

            if ((!isClickInsideNav && !isClickOnToggle) && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });

        // Prevent body scroll when menu is open
        if (mainNav) {
            const observer = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                    if (mutation.attributeName === 'class') {
                        if (mainNav.classList.contains('active')) {
                            document.body.style.overflow = 'hidden';
                        } else {
                            document.body.style.overflow = '';
                        }
                    }
                });
            });
            observer.observe(mainNav, { attributes: true });
        }

        // Close menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-list li a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;
    let autoplayInterval;

    // Function to show a specific slide
    function showSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Add active class to current slide and dot
        if (slides[index]) {
            slides[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }

        currentSlide = index;
    }

    // Function to go to next slide
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    // Function to go to previous slide
    function prevSlide() {
        const prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    // Event listeners for buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            resetAutoplay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            resetAutoplay();
        });
    }

    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showSlide(index);
            resetAutoplay();
        });
    });

    // Autoplay function
    function startAutoplay() {
        autoplayInterval = setInterval(function() {
            nextSlide();
        }, 5000); // Change slide every 5 seconds
    }

    // Reset autoplay when user interacts
    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    // Start autoplay
    if (slides.length > 0) {
        startAutoplay();
    }

    // Pause autoplay on hover (optional)
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', function() {
            clearInterval(autoplayInterval);
        });

        heroSection.addEventListener('mouseleave', function() {
            startAutoplay();
        });
    }

    // Header blur effect on scroll
    const header = document.querySelector('.header');
    if (header && heroSection) {
        function handleScroll() {
            const heroHeight = heroSection.offsetHeight;
            const scrollPosition = window.scrollY || window.pageYOffset;

            if (scrollPosition > heroHeight) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Check on initial load
        handleScroll();

        // Listen for scroll events
        window.addEventListener('scroll', handleScroll);
    }

    // Photo Albums Slider
    const photoAlbumsSlider = document.querySelector('.photo-albums-slider');
    const photoAlbumsSlides = document.querySelectorAll('.photo-albums-slide');
    const photoAlbumsPrevBtn = document.getElementById('photoAlbumsPrev');
    const photoAlbumsNextBtn = document.getElementById('photoAlbumsNext');
    let currentPhotoAlbumSlide = 0;

    // Function to get number of slides to show based on screen size
    function getSlidesToShow() {
        const width = window.innerWidth;
        if (width <= 600) {
            return 1; // Mobile: 1 slide
        } else if (width <= 768) {
            return 2; // Tablet: 2 slides
        } else {
            return 3; // Desktop: 3 slides
        }
    }

    if (photoAlbumsSlides.length > 0 && photoAlbumsSlider) {
        // Function to update slider position
        function updateSliderPosition() {
            const slidesToShow = getSlidesToShow();
            // Calculate how many slides we can move
            const maxIndex = Math.max(0, photoAlbumsSlides.length - slidesToShow);
            
            // Ensure current index is within bounds
            if (currentPhotoAlbumSlide > maxIndex) {
                currentPhotoAlbumSlide = maxIndex;
            }
            if (currentPhotoAlbumSlide < 0) {
                currentPhotoAlbumSlide = 0;
            }

            // Calculate translateX - move by one slide width
            const slideWidth = 100 / slidesToShow;
            const translateX = -(currentPhotoAlbumSlide * slideWidth);
            photoAlbumsSlider.style.transform = `translateX(${translateX}%)`;
        }

        // Function to go to next slide
        function nextPhotoAlbumSlide() {
            const slidesToShow = getSlidesToShow();
            const maxIndex = Math.max(0, photoAlbumsSlides.length - slidesToShow);
            if (currentPhotoAlbumSlide < maxIndex) {
                currentPhotoAlbumSlide++;
            } else {
                // Loop back to start
                currentPhotoAlbumSlide = 0;
            }
            updateSliderPosition();
        }

        // Function to go to previous slide
        function prevPhotoAlbumSlide() {
            const slidesToShow = getSlidesToShow();
            const maxIndex = Math.max(0, photoAlbumsSlides.length - slidesToShow);
            if (currentPhotoAlbumSlide > 0) {
                currentPhotoAlbumSlide--;
            } else {
                // Loop to end
                currentPhotoAlbumSlide = maxIndex;
            }
            updateSliderPosition();
        }

        // Event listeners for navigation buttons
        if (photoAlbumsNextBtn) {
            photoAlbumsNextBtn.addEventListener('click', function(e) {
                e.preventDefault();
                nextPhotoAlbumSlide();
            });
        }

        if (photoAlbumsPrevBtn) {
            photoAlbumsPrevBtn.addEventListener('click', function(e) {
                e.preventDefault();
                prevPhotoAlbumSlide();
            });
        }

        // Handle window resize to recalculate slider
        let resizeTimeout;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(function() {
                updateSliderPosition();
            }, 100);
        });

        // Initialize slider position
        updateSliderPosition();
    }

    // Why Choose Us - switch right content on item click
    const whyItems = document.querySelectorAll('.why-choose-item');
    const whyImage = document.querySelector('.why-choose-image');
    const whyCardLogo = document.querySelector('.why-choose-card-logo');
    const whyCardDesc = document.querySelector('.why-choose-card-desc');
    const whyStatsNums = document.querySelectorAll('.why-choose-stat-num');
    const whyStatsLabels = document.querySelectorAll('.why-choose-stat-label');

    if (
        whyItems.length > 0 &&
        whyImage &&
        whyCardLogo &&
        whyCardDesc &&
        whyStatsNums.length >= 2 &&
        whyStatsLabels.length >= 2
    ) {
        whyItems.forEach((item) => {
            item.addEventListener('click', () => {
                // Update active state on list
                whyItems.forEach((li) => li.classList.remove('active'));
                item.classList.add('active');

                // Read dataset from clicked item
                const {
                    whyImage: imageSrc,
                    whyLogo,
                    whyDesc,
                    statOne,
                    statOneLabel,
                    statTwo,
                    statTwoLabel,
                } = item.dataset;

                // Update image if provided
                if (imageSrc) {
                    whyImage.src = imageSrc;
                }

                // Update card content
                if (whyLogo) {
                    whyCardLogo.src = whyLogo;
                }
                if (whyDesc) {
                    whyCardDesc.textContent = whyDesc;
                }

                // Update stats
                if (statOne) {
                    whyStatsNums[0].textContent = statOne;
                }
                if (statOneLabel) {
                    whyStatsLabels[0].textContent = statOneLabel;
                }
                if (statTwo) {
                    whyStatsNums[1].textContent = statTwo;
                }
                if (statTwoLabel) {
                    whyStatsLabels[1].textContent = statTwoLabel;
                }
            });
        });
    }
});
