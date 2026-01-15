/**
 * Navbar Component JavaScript
 * Handles mobile menu toggle and dropdown interactions
 */

(function ($, Drupal, once) {
  'use strict';

  Drupal.behaviors.navbar = {
    attach: function (context, settings) {
      // Initialize navbar components
      once('navbar-init', '.navbar', context).forEach(function(navbar) {
        const mobileToggle = navbar.querySelector('.navbar__mobile-toggle');
        const mobileMenu = navbar.querySelector('.navbar__mobile-menu');
        const submenuToggles = navbar.querySelectorAll('.navbar__mobile-submenu-toggle');

        // Mobile menu toggle
        if (mobileToggle && mobileMenu) {
          mobileToggle.addEventListener('click', function() {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            
            if (isExpanded) {
              mobileToggle.setAttribute('aria-expanded', 'false');
              mobileMenu.setAttribute('hidden', '');
              document.body.style.overflow = '';
            } else {
              mobileToggle.setAttribute('aria-expanded', 'true');
              mobileMenu.removeAttribute('hidden');
              document.body.style.overflow = 'hidden';
            }
          });
        }

        // Submenu toggles in mobile
        submenuToggles.forEach(function(toggle) {
          toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const submenu = toggle.nextElementSibling;
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            
            if (submenu) {
              if (isExpanded) {
                toggle.setAttribute('aria-expanded', 'false');
                submenu.setAttribute('hidden', '');
              } else {
                toggle.setAttribute('aria-expanded', 'true');
                submenu.removeAttribute('hidden');
              }
            }
          });
        });

        // Close mobile menu on window resize
        let resizeTimer;
        window.addEventListener('resize', function() {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(function() {
            if (window.innerWidth > 768 && mobileMenu) {
              mobileMenu.setAttribute('hidden', '');
              if (mobileToggle) {
                mobileToggle.setAttribute('aria-expanded', 'false');
              }
              document.body.style.overflow = '';
            }
          }, 250);
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
          if (mobileMenu && !mobileMenu.hasAttribute('hidden')) {
            if (!navbar.contains(e.target)) {
              mobileMenu.setAttribute('hidden', '');
              if (mobileToggle) {
                mobileToggle.setAttribute('aria-expanded', 'false');
              }
              document.body.style.overflow = '';
            }
          }
        });

        // Keyboard navigation for dropdowns
        const linkContainers = navbar.querySelectorAll('.navbar__link-container');
        linkContainers.forEach(function(container) {
          const link = container.querySelector('.navbar__link');
          const dropdown = container.querySelector('.navbar__dropdown');
          
          if (link && dropdown) {
            link.addEventListener('keydown', function(e) {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                dropdown.style.opacity = dropdown.style.opacity === '1' ? '0' : '1';
                dropdown.style.visibility = dropdown.style.visibility === 'visible' ? 'hidden' : 'visible';
              }
            });
          }
        });

        console.log('Navbar component initialized successfully');
      });
    }
  };

})(jQuery, Drupal, once);
