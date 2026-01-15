/**
 * Image Slider Component JavaScript
 * Handles slide navigation, auto-play, and touch gestures
 */

(function (Drupal) {
  'use strict';

  Drupal.behaviors.imageSlider = {
    attach: function (context, settings) {
      const sliders = context.querySelectorAll('.image-slider');
      
      sliders.forEach(function (sliderElement) {
        // Prevent re-initialization
        if (sliderElement.dataset.initialized === 'true') {
          return;
        }
        sliderElement.dataset.initialized = 'true';

        const slider = new ImageSlider(sliderElement);
        slider.init();
      });
    }
  };

  /**
   * ImageSlider Class
   */
  function ImageSlider(element) {
    this.element = element;
    this.slides = element.querySelectorAll('.image-slider__slide');
    this.dots = element.querySelectorAll('.image-slider__dot');
    this.prevBtn = element.querySelector('.image-slider__arrow--prev');
    this.nextBtn = element.querySelector('.image-slider__arrow--next');
    this.currentSlide = 0;
    this.autoplayEnabled = element.dataset.autoplay === 'enabled';
    this.autoplayInterval = parseInt(element.dataset.interval) || 5000;
    this.autoplayTimer = null;
    this.touchStartX = 0;
    this.touchEndX = 0;
    this.isTransitioning = false;
  }

  ImageSlider.prototype = {
    /**
     * Initialize the slider
     */
    init: function () {
      if (this.slides.length <= 1) {
        return; // No need to initialize if only one slide
      }

      this.setupEventListeners();
      
      if (this.autoplayEnabled) {
        this.startAutoplay();
      }

      // Pause autoplay on hover
      this.element.addEventListener('mouseenter', this.pauseAutoplay.bind(this));
      this.element.addEventListener('mouseleave', this.resumeAutoplay.bind(this));
    },

    /**
     * Setup event listeners
     */
    setupEventListeners: function () {
      // Arrow buttons
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', this.prevSlide.bind(this));
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', this.nextSlide.bind(this));
      }

      // Dots
      this.dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          this.goToSlide(index);
        });
      });

      // Touch events for swipe
      this.element.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
      this.element.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });

      // Keyboard navigation
      this.element.addEventListener('keydown', this.handleKeyboard.bind(this));
    },

    /**
     * Go to next slide
     */
    nextSlide: function () {
      if (this.isTransitioning) return;
      
      const nextIndex = (this.currentSlide + 1) % this.slides.length;
      this.goToSlide(nextIndex);
    },

    /**
     * Go to previous slide
     */
    prevSlide: function () {
      if (this.isTransitioning) return;
      
      const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
      this.goToSlide(prevIndex);
    },

    /**
     * Go to specific slide
     */
    goToSlide: function (index) {
      if (this.isTransitioning || index === this.currentSlide) {
        return;
      }

      this.isTransitioning = true;

      // Remove active class from current slide and dot
      this.slides[this.currentSlide].classList.remove('image-slider__slide--active');
      if (this.dots[this.currentSlide]) {
        this.dots[this.currentSlide].classList.remove('image-slider__dot--active');
      }

      // Add active class to new slide and dot
      this.currentSlide = index;
      this.slides[this.currentSlide].classList.add('image-slider__slide--active');
      if (this.dots[this.currentSlide]) {
        this.dots[this.currentSlide].classList.add('image-slider__dot--active');
      }

      // Reset transition lock after animation
      setTimeout(() => {
        this.isTransitioning = false;
      }, 500);

      // Reset autoplay timer
      if (this.autoplayEnabled) {
        this.resetAutoplay();
      }
    },

    /**
     * Handle touch start
     */
    handleTouchStart: function (e) {
      this.touchStartX = e.changedTouches[0].screenX;
    },

    /**
     * Handle touch end
     */
    handleTouchEnd: function (e) {
      this.touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    },

    /**
     * Handle swipe gesture
     */
    handleSwipe: function () {
      const swipeThreshold = 50;
      const diff = this.touchStartX - this.touchEndX;

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          // Swipe left - next slide
          this.nextSlide();
        } else {
          // Swipe right - prev slide
          this.prevSlide();
        }
      }
    },

    /**
     * Handle keyboard navigation
     */
    handleKeyboard: function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.prevSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.nextSlide();
      }
    },

    /**
     * Start autoplay
     */
    startAutoplay: function () {
      this.autoplayTimer = setInterval(() => {
        this.nextSlide();
      }, this.autoplayInterval);
    },

    /**
     * Pause autoplay
     */
    pauseAutoplay: function () {
      if (this.autoplayTimer) {
        clearInterval(this.autoplayTimer);
        this.autoplayTimer = null;
      }
    },

    /**
     * Resume autoplay
     */
    resumeAutoplay: function () {
      if (this.autoplayEnabled && !this.autoplayTimer) {
        this.startAutoplay();
      }
    },

    /**
     * Reset autoplay timer
     */
    resetAutoplay: function () {
      this.pauseAutoplay();
      this.resumeAutoplay();
    }
  };

})(Drupal);
