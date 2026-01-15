import { useState } from "react";
import "./hero-styles.css";

/**
 * Hero Section Component - Drupal Canvas Integration
 * Responsive hero section with title, description, CTA buttons, and background image
 * Based on Figma design: https://www.figma.com/design/facs5ZVwvLpHwydcJQusIo/Untitled?node-id=81-1578
 */
const HeroComponent = ({
  tagline = "Get Success Together!",
  title = "Adapting and Thriving in a Changing World",
  description = "Our comprehensive guide to strategies for entrepreneurs and leaders offers valuable insights, practical advice.",
  primaryButtonText = "Get Started",
  secondaryButtonText = "Learn More",
  backgroundImage = "https://www.figma.com/api/mcp/asset/89ef8831-08a5-44ee-a0fa-2d2ac9577333",
  onPrimaryClick = () => {},
  onSecondaryClick = () => {},
} = {}) => {
  const [isPrimaryHovered, setIsPrimaryHovered] = useState(false);
  const [isSecondaryHovered, setIsSecondaryHovered] = useState(false);

  return (
    <section className="hero" data-name="Testing" data-node-id="81:1578">
      <div className="hero__container" data-name="Hero" data-node-id="81:1601">
        <div className="hero__wrapper" data-name="Container" data-node-id="81:1602">
          {/* Content Section */}
          <div className="hero__content-wrapper" data-name="Content Container" data-node-id="81:1603">
            {/* Text Container */}
            <div className="hero__text-container" data-name="Text Container" data-node-id="81:1604">
              {/* Title Container */}
              <div className="hero__title-wrapper" data-name="Title Container" data-node-id="81:1605">
                {/* Tagline */}
                <div className="hero__tagline" data-node-id="81:1606">
                  <p>{tagline}</p>
                </div>

                {/* Main Title */}
                <div className="hero__title" data-node-id="81:1607">
                  <p>{title}</p>
                </div>
              </div>

              {/* Description */}
              <div className="hero__description" data-node-id="81:1608">
                <p>{description}</p>
              </div>
            </div>

            {/* Button Container */}
            <div className="hero__button-container" data-name="Button Container" data-node-id="81:1609">
              {/* Primary Button */}
              <button
                className={`hero__button hero__button--primary ${
                  isPrimaryHovered ? "hero__button--primary-hover" : ""
                }`}
                data-name="Buttons/Button"
                data-node-id="81:1610"
                onClick={onPrimaryClick}
                onMouseEnter={() => setIsPrimaryHovered(true)}
                onMouseLeave={() => setIsPrimaryHovered(false)}
              >
                <span className="hero__button-text">{primaryButtonText}</span>
              </button>

              {/* Secondary Button */}
              <button
                className={`hero__button hero__button--secondary ${
                  isSecondaryHovered ? "hero__button--secondary-hover" : ""
                }`}
                data-name="Buttons/Button"
                data-node-id="81:1611"
                onClick={onSecondaryClick}
                onMouseEnter={() => setIsSecondaryHovered(true)}
                onMouseLeave={() => setIsSecondaryHovered(false)}
              >
                <span className="hero__button-text">{secondaryButtonText}</span>
                {/* Arrow Icon */}
                <svg
                  className="hero__button-icon"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  data-node-id="I81:1611;19433:105477"
                >
                  <path
                    d="M7.5 10H12.5M12.5 10L10 7.5M12.5 10L10 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div className="hero__image-wrapper" data-name="Image" data-node-id="81:1612">
            <img
              alt="Hero background"
              className="hero__image"
              src={backgroundImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroComponent;
