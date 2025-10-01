'use strict';
(function ($) {
  gsap.registerPlugin(ScrollTrigger);

  if ($('.who-we-are-section').length > 0) {
    gsap.to(".left-round, .right-round", {
      y: 350,
      scrollTrigger: {
        trigger: ".who-we-are-section",
        start: "top 60%",
        end: "bottom 20%",
        scrub: true,
      }
    });

    gsap.to(".left-shape, .right-shape", {
      y: -350,
      scrollTrigger: {
        trigger: ".who-we-are-section",
        start: "top 50%",
        end: "bottom 20%",
        scrub: true,
      }
    });
  }

  /* ========================================
   Navbar shrink Js
  ======================================== */
  $(window).on('scroll', function () {
    var wScroll = $(this).scrollTop();
    if (wScroll > 1) {
      $('.navbar-main').addClass('navbar-shrink');
    } else {
      $('.navbar-main').removeClass('navbar-shrink');
    };
  });

  /* ========================================
     Preloader Js
 ======================================== */
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.transition = 'height 0.5s, opacity 1s';
    preloader.style.opacity = '0';
    preloader.style.height = '0';
    preloader.style.borderBottomLeftRadius = '100%';
    preloader.style.borderBottomRightRadius = '100%';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  });

  /* ========================================
     Scroll back to top  Js
   ======================================== */
  if ($('.progress-wrap').length > 0) {
    const progressPath = document.querySelector('.progress-wrap path');
    const pathLength = progressPath.getTotalLength();

    // Set up the initial stroke styles
    progressPath.style.transition = 'none';
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect();

    // Set transition for stroke-dashoffset
    progressPath.style.transition = 'stroke-dashoffset 10ms linear';

    const updateProgress = () => {
      const scroll = $(window).scrollTop();
      const height = $(document).height() - $(window).height();
      const progress = pathLength - (scroll * pathLength / height);
      progressPath.style.strokeDashoffset = progress;
    };

    updateProgress();
    $(window).on('scroll', updateProgress);

    const offset = 50;
    const duration = 550;

    $(window).on('scroll', () => {
      $('.progress-wrap').toggleClass('active-progress', $(window).scrollTop() > offset);
    });

    $('.progress-wrap').on('click', (event) => {
      event.preventDefault();
      $('html, body').animate({ scrollTop: 0 }, duration);
    });
  }

  /* ========================================
     Navbar Links Active  Js
  ======================================== */
  if ($('.navbar-nav').length > 0) {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .dropdown-menu .dropdown-item');

    const removeActiveClass = () => {
      navLinks.forEach((link) => link.classList.remove('active'));
    };

    const setActiveLink = () => {
      const currentPath = window.location.pathname;
      removeActiveClass();

      navLinks.forEach((link) => {
        const linkPath = link.getAttribute('href');
        if (linkPath && currentPath.endsWith(linkPath)) {
          link.classList.add('active');

          const parentDropdown = link.closest('.dropdown-menu')?.previousElementSibling;
          if (parentDropdown) {
            parentDropdown.classList.add('active');
          }
        }
      });
    };
    setActiveLink();
  }

  /* ========================================
    Odometer Counter Up Js
  ======================================== */
  // data-odometer-final
  if ($('.odometer').length > 0) {
    $(window).on('scroll', function () {
      $('.odometer').each(function () {
        if ($(this).isInViewport()) {
          if (!$(this).data('odometer-started')) {
            $(this).data('odometer-started', true);
            this.innerHTML = $(this).data('odometer-final');
          }
        }
      });
    });
  }
  // isInViewport helper function
  $.fn.isInViewport = function () {
    let elementTop = $(this).offset().top;
    let elementBottom = elementTop + $(this).outerHeight();
    let viewportTop = $(window).scrollTop();
    let viewportBottom = viewportTop + $(window).height();
    return elementBottom > viewportTop && elementTop < viewportBottom;
  };

  /* ========================================
    Fancybox Js
  ======================================== */
  Fancybox.bind('[data-fancybox]', {});

  /* ========================================
    Play Button Animation Js
  ======================================== */
  if ($(".video-container").length > 0) {
    class PlayButtonAnimator {
      constructor(videoContainer, playButton) {
        this.videoContainer = videoContainer;
        this.playButton = playButton;

        this.initEvents();
      }

      initEvents() {
        this.videoContainer.addEventListener("mousemove", this.handleMouseMove.bind(this));
        this.videoContainer.addEventListener("mouseleave", this.handleMouseLeave.bind(this));
        this.videoContainer.addEventListener("mouseover", this.handleMouseOver.bind(this));
      }

      handleMouseMove(event) {
        const containerRect = this.videoContainer.getBoundingClientRect();
        const mouseX = event.clientX - containerRect.left;
        const mouseY = event.clientY - containerRect.top;

        const buttonWidth = this.playButton.offsetWidth;
        const buttonHeight = this.playButton.offsetHeight;
        const buttonX = mouseX - buttonWidth / 2;
        const buttonY = mouseY - buttonHeight / 2;

        const maxButtonX = containerRect.width - buttonWidth;
        const maxButtonY = containerRect.height - buttonHeight;
        this.playButton.style.left = Math.min(Math.max(buttonX, 0), maxButtonX) + "px";
        this.playButton.style.top = Math.min(Math.max(buttonY, 0), maxButtonY) + "px";
      }

      handleMouseLeave() {
        setTimeout(() => {
          this.playButton.style.left = "50%";
          this.playButton.style.top = "50%";
          this.playButton.style.transform = "translate(-50%, -50%) scale(1)";
          this.playButton.style.transition = "all 0.3s ease-out";
        }, 50);
      }

      handleMouseOver() {
        this.playButton.style.transition = "transform ease-out 0.3s";
        this.playButton.style.transform = "scale(1.1)";
      }
    }

    document.querySelectorAll('.video-container').forEach(container => {
      const playButton = container.querySelector('.play-button');
      new PlayButtonAnimator(container, playButton);
    });
  }

  /* ========================================
    Scroll Reveal Js
  ======================================== */
  const scrollReveal = ScrollReveal({
    origin: 'top', distance: '60px', duration: 1300, delay: 100, mobile: false
  });
  const revealConfig = {
    base: { delay: 60, interval: 100, mobile: false },
    top: { distance: '60px', origin: 'top' },
    left: { origin: 'left' },
    right: { origin: 'right' },
    bottom: { origin: 'bottom' },
    scaleUp: { scale: 0.85 }
  };

  ScrollReveal().reveal('.top-reveal', {
    ...revealConfig.base,
    ...revealConfig.top
  });

  ScrollReveal().reveal('.left-reveal', {
    ...revealConfig.base,
    ...revealConfig.left
  });

  ScrollReveal().reveal('.right-reveal', {
    ...revealConfig.base,
    ...revealConfig.right
  });

  ScrollReveal().reveal('.bottom-reveal', {
    ...revealConfig.base,
    ...revealConfig.bottom
  });

  ScrollReveal().reveal('.scaleUp', {
    ...revealConfig.base,
    ...revealConfig.scaleUp
  });


  /* ========================================
    flip tile Js
  ======================================== */
  if ($(".flip-tile").length > 0) {
    const image = document.querySelector('.flip-tile');
    const container = image;

    gsap.set(container, { perspective: 500 });

    container.addEventListener("mousemove", (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 20;
      const rotateX = ((centerY - y) / centerY) * 20;

      gsap.to(image, {
        rotationY: rotateY,
        rotationX: rotateX,
        transformOrigin: "center center",
        ease: "power1.out",
        duration: 0.5
      });
    });

    container.addEventListener("mouseleave", () => {
      gsap.to(image, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.5)"
      });
    });
  }


  /* ========================================
    Projects Slide Js 
  ======================================== */
  if ($('.projects-slide').length > 0) {
    const projectsSwiper = new Swiper('.projects-slide', {
      slidesPerView: 3,
      spaceBetween: 24,
      loop: true,
      navigation: false,
      centeredSlides: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },

      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
      },
      breakpoints: {
        1200: {
          slidesPerView: 3,
        },
        992: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 1.6,
          centeredSlides: true,
        },
        500: {
          slidesPerView: 1.3,
          centeredSlides: true,
        },
        0: {
          slidesPerView: 1,
        },
      }
    });
  }
// Wait for the document to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

  // Find all inner swiper instances
  const innerSwipers = document.querySelectorAll('.swiper-inner');

  // Loop through and initialize each one
  innerSwipers.forEach(function (swiperElement) {
    new Swiper(swiperElement, {
      // Configuration for a simple, control-less slider
      loop: true,
      slidesPerView: 1,
      grabCursor: true, // Shows a "grab" cursor on desktop
      autoplay: {
        delay: 1500,
        disableOnInteraction: false,
      },
    });
  });

});
  /* ========================================
  Testimonials slider Js
======================================== */
  if ($('.testimonial-slide').length > 0) {
    var testimonialSwiper = new Swiper('.testimonial-slide', {
      slidesPerView: 2,
      spaceBetween: 24,
      speed: 700,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: false,
      navigation: {
        nextEl: ".testi-next",
        prevEl: ".testi-prev",
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        500: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 2, },
        1400: { slidesPerView: 3 },
      },
    });
  }

  /* ========================================
    Team slider Js
  ======================================== */
  if ($('.team-slide').length > 0) {
    var servicesSwiper = new Swiper('.team-slide', {
      slidesPerView: 2,
      spaceBetween: 24,
      speed: 700,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        500: { slidesPerView: 2 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3, },
        1400: { slidesPerView: 4 },
      },
    });
  }

  /* ========================================
    what we hover image Js
  ======================================== */
  if ($('.what-we-container').length) {
    const listItems = document.querySelectorAll('.what-we-section__item');
    const hoverImageContainer = document.querySelector('.hover-image-container');
    const hoverImage = document.getElementById('hover-image');

    function showHoverImage(event, imageUrl) {
      hoverImage.src = imageUrl;
      hoverImageContainer.style.display = 'block';


      const updatePosition = (e) => {
        hoverImageContainer.style.left = `${e.pageX + 10}px`;
        hoverImageContainer.style.top = `${e.pageY + 10}px`;
      };


      updatePosition(event);

      const onMouseMove = (e) => requestAnimationFrame(() => updatePosition(e));
      document.addEventListener('mousemove', onMouseMove);


      const onMouseLeave = () => {
        hoverImageContainer.style.display = 'none';
        document.removeEventListener('mousemove', onMouseMove);
        event.target.removeEventListener('mouseleave', onMouseLeave);
      };

      event.target.addEventListener('mouseleave', onMouseLeave, { once: true });
    }

    listItems.forEach((item) => {
      item.addEventListener('mouseenter', (event) => {
        const imageUrl = item.getAttribute('data-image');
        if (imageUrl) {
          showHoverImage(event, imageUrl);
        }
      });
    });
  }


  /* ========================================
      Card grid Js
  ======================================== */
  if ($('#container').length > 0) {
    $('#container').imagesLoaded(function () {
      const $grid = $('.card-grid');
      if ($grid.length > 0) {
        $grid.isotope({
          itemSelector: '.card-grid-item',
          percentPosition: true,
          masonry: {
            columnWidth: '.card-grid-item',
            fitWidth: true
          }
        });
      }

      const $portfolioNav = $('.portfolio-nav');
      if ($portfolioNav.length > 0) {
        const indicator = $('<div class="nav-indicator"></div>');
        $portfolioNav.append(indicator);

        function updateIndicator(el) {
          if (indicator.length > 0 && el) {
            indicator.css({
              width: `${el.offsetWidth}px`,
              left: `${el.offsetLeft}px`,
              transition: 'all 0.6s ease'
            });
          }
        }

        $('.portfolio-nav').on('mouseenter', 'button', function () {
          $('.portfolio-nav button').removeClass('active');
          $(this).addClass('active');
          const filterValue = $(this).attr('data-filter');
          $grid.isotope({ filter: filterValue });
          updateIndicator(this);
        });

        const activeLink = $portfolioNav.find('button.active');
        if (activeLink.length > 0) updateIndicator(activeLink[0]);
      }
    });
  }

  /* ========================================
     Skill Progress Js
 ======================================== */
  if ($('.skill-progress').length > 0) {
    function animateNumbers(element) {
      const target = +element.getAttribute('data-target');
      const duration = 1500; // 1.5 second
      const step = target / (duration / 20);
      let current = 0;
      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        element.textContent = Math.round(current) + "%";
      }, 20);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.progress-bar');
            const percentageText = entry.target.querySelector('.percentage');
            const targetWidth = percentageText.getAttribute('data-target') + '%';
            progressBar.style.width = targetWidth;
            progressBar.setAttribute('aria-valuenow', targetWidth);
            animateNumbers(percentageText);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('.skill-progress').forEach((item) => observer.observe(item));
  }


  /* ========================================
    Contact Form ajax Js
  ======================================== */
  if ($('#contact-form').length > 0) {
    $("#contact-form").submit(function (e) {
      e.preventDefault();

      var formData = $(this).serialize();

      $.ajax({
        type: "POST",
        url: $(this).attr("action"),
        data: formData,
        success: function (response) {
          alert(response);
          $("#contact-form")[0].reset();
        },
        error: function () {
          alert("Oops! Something went wrong. Please try again.");
        },
      });
    });
  }

})(jQuery);