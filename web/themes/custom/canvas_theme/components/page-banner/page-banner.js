/**
 * Page Banner Component JavaScript - Slick Slider Initialization
 */

(function ($, Drupal, once) {
  'use strict';

  Drupal.behaviors.pageBanner = {
    attach: function (context, settings) {
      // Use once API properly
      once('page-banner-slider', '.page-banner__slider', context).forEach(function(element) {
        var $slider = $(element);
        
        // Check if Slick is available
        if (typeof $.fn.slick === 'undefined') {
          console.error('Slick carousel library is not loaded');
          return;
        }
        
        // Check if already initialized
        if ($slider.hasClass('slick-initialized')) {
          console.log('Slider already initialized');
          return;
        }
        
        try {
          // Initialize Slick from data attribute
          $slider.slick();
          console.log('Page Banner Slick initialized successfully');
        } catch (error) {
          console.error('Error initializing Slick slider:', error);
        }
      });
    }
  };

})(jQuery, Drupal, once);
