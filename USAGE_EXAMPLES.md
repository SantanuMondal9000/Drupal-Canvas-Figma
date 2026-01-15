// Example: How to use the Pricing Table Component

// ============================================================================
// EXAMPLE 1: Twig Include in a Page Template
// ============================================================================

{# In your page.html.twig or any template file #}

{% set pricing_plans = [
  {
    name: 'Free Plan',
    price: 0,
    description: 'Access to basic features without any subscription fee.',
    features: [
      'Limited Features',
      'Basic Support',
      'Trial for Premium Features',
      'Community Access',
      'No Commitment'
    ],
    cta_text: 'Get Started',
    cta_url: '/signup/free'
  },
  {
    name: 'Exclusive Plan',
    price: 20,
    description: 'Access to the full suite of advanced functionalities.',
    features: [
      'Premium Features',
      'Custom Integrations',
      'Personalised Onboarding',
      'Dedicated Account Manager',
      'Higher API Limits'
    ],
    cta_text: 'Get Started',
    cta_url: '/signup/exclusive'
  },
  {
    name: 'Platinum Plan',
    price: 30,
    description: 'Access to the full suite of advanced features and functionalities.',
    features: [
      'Unlimited Usage',
      'Exclusive Content',
      'Custom Reports and Analytics',
      'Priority Support',
      'VIP Community Access'
    ],
    cta_text: 'Get Started',
    cta_url: '/signup/platinum'
  }
] %}

<section class="pricing-section">
  {% include 'components/pricing-table/pricing-table.twig' with {
    title: 'Our Range of Service Level Options',
    subtitle: 'Ideal for individuals and small businesses, our Basic Service Level offers essential support and features at an affordable price. Enjoy reliable access to our core services.',
    plans: pricing_plans
  } %}
</section>


// ============================================================================
// EXAMPLE 2: Custom Module - Render Array
// ============================================================================

<?php
namespace Drupal\my_custom_module\Plugin\Block;

use Drupal\Core\Block\BlockBase;

/**
 * Provides a 'Pricing Table' block.
 *
 * @Block(
 *   id = "pricing_table_block",
 *   admin_label = @Translation("Pricing Table"),
 *   category = @Translation("Custom")
 * )
 */
class PricingTableBlock extends BlockBase {

  /**
   * {@inheritdoc}
   */
  public function build() {
    $plans = [
      [
        'name' => 'Free Plan',
        'price' => 0,
        'description' => 'Access to basic features without any subscription fee.',
        'features' => [
          'Limited Features',
          'Basic Support',
          'Trial for Premium Features',
          'Community Access',
          'No Commitment'
        ],
        'cta_text' => 'Get Started',
        'cta_url' => '/signup/free'
      ],
      [
        'name' => 'Exclusive Plan',
        'price' => 20,
        'description' => 'Access to the full suite of advanced functionalities.',
        'features' => [
          'Premium Features',
          'Custom Integrations',
          'Personalised Onboarding',
          'Dedicated Account Manager',
          'Higher API Limits'
        ],
        'cta_text' => 'Get Started',
        'cta_url' => '/signup/exclusive'
      ],
      [
        'name' => 'Platinum Plan',
        'price' => 30,
        'description' => 'Access to the full suite of advanced features and functionalities.',
        'features' => [
          'Unlimited Usage',
          'Exclusive Content',
          'Custom Reports and Analytics',
          'Priority Support',
          'VIP Community Access'
        ],
        'cta_text' => 'Get Started',
        'cta_url' => '/signup/platinum'
      ]
    ];

    return [
      '#theme' => 'pricing-table',
      '#title' => 'Our Range of Service Level Options',
      '#subtitle' => 'Ideal for individuals and small businesses, our Basic Service Level offers essential support and features at an affordable price. Enjoy reliable access to our core services.',
      '#plans' => $plans,
    ];
  }
}


// ============================================================================
// EXAMPLE 3: Dynamic Plans from Configuration
// ============================================================================

<?php
namespace Drupal\my_pricing_module\Controller;

use Drupal\Core\Controller\ControllerBase;
use Drupal\Core\Config\ConfigFactory;
use Symfony\Component\DependencyInjection\ContainerInterface;

class PricingController extends ControllerBase {

  private $configFactory;

  public function __construct(ConfigFactory $config_factory) {
    $this->configFactory = $config_factory;
  }

  public static function create(ContainerInterface $container) {
    return new static(
      $container->get('config.factory')
    );
  }

  public function pricingPage() {
    // Load plans from configuration
    $config = $this->configFactory->get('my_pricing_module.settings');
    $plans = $config->get('plans') ?? $this->getDefaultPlans();

    return [
      '#theme' => 'pricing-table',
      '#title' => $config->get('title') ?? 'Our Range of Service Level Options',
      '#subtitle' => $config->get('subtitle') ?? 'Choose the perfect plan for your needs.',
      '#plans' => $plans,
      '#attached' => [
        'library' => ['canvas_theme/pricing-table'],
      ]
    ];
  }

  private function getDefaultPlans() {
    // Fallback to hardcoded plans
    return [
      [
        'name' => 'Free Plan',
        'price' => 0,
        'description' => 'Access to basic features without any subscription fee.',
        'features' => [
          'Limited Features',
          'Basic Support',
          'Trial for Premium Features',
          'Community Access',
          'No Commitment'
        ],
        'cta_text' => 'Get Started',
        'cta_url' => '/signup/free'
      ],
      // ... more plans
    ];
  }
}


// ============================================================================
// EXAMPLE 4: Using with a JavaScript Click Handler
// ============================================================================

{% set plans = [
  {
    name: 'Free Plan',
    price: 0,
    description: 'Access to basic features without any subscription fee.',
    features: ['Limited Features', 'Basic Support', 'Trial for Premium Features'],
    cta_text: 'Get Started',
    cta_onclick: 'window.location.href="/signup/free"'
  },
  {
    name: 'Exclusive Plan',
    price: 20,
    description: 'Access to the full suite of advanced functionalities.',
    features: ['Premium Features', 'Custom Integrations', 'Personalised Onboarding'],
    cta_text: 'Get Started',
    cta_onclick: 'handlePlanSelection("exclusive")'
  }
] %}

{% include 'components/pricing-table/pricing-table.twig' with {
  title: 'Choose Your Plan',
  subtitle: 'Select a plan that works best for you.',
  plans: plans
} %}

<script>
function handlePlanSelection(plan) {
  // Custom logic for plan selection
  console.log('Selected plan:', plan);
  // Track analytics
  gtag('event', 'select_plan', { plan_name: plan });
  // Redirect to signup
  window.location.href = '/signup/' + plan;
}
</script>


// ============================================================================
// EXAMPLE 5: Customizing Colors via CSS
// ============================================================================

{# In a custom CSS file or <style> tag #}

:root {
  /* Override brand colors */
  --brand-colors-primary: #5c4aca;      /* Change button color */
  --brand-colors-accent: #5c4aca;       /* Change label color */
  
  /* Override text colors */
  --text-colors-title-light: #1a1a1a;
  --text-colors-description-light: #666666;
  
  /* Override background colors */
  --background-colors-background-light-2: #f5f5f7;  /* Card background */
  
  /* Override typography */
  --typeface-family-body: 'Inter', sans-serif;
  --typeface-family-heading: 'Inter', sans-serif;
  
  /* Override spacing */
  --spacing-4xl: 28px;  /* Reduce gap between cards */
}


// ============================================================================
// EXAMPLE 6: Creating a Child Theme
// ============================================================================

// In web/themes/custom/my_child_theme/my_child_theme.info.yml
name: My Child Theme
type: theme
description: Child theme extending Canvas Theme
core_version_requirement: ^11.2
base theme: canvas_theme

// In web/themes/custom/my_child_theme/css/overrides.css
:root {
  --brand-colors-primary: #your-brand-color;
}

.pricing-plan {
  border: 1px solid #e0e0e0;  /* Add border to cards */
}


// ============================================================================
// EXAMPLE 7: Data Structure Reference
// ============================================================================

type Plan = {
  // REQUIRED
  name: string;              // e.g., "Free Plan", "Exclusive Plan"
  price: number;             // e.g., 0, 20, 30
  description: string;       // e.g., "Access to basic features..."
  features: string[];        // e.g., ["Feature 1", "Feature 2"]
  
  // OPTIONAL
  cta_text?: string;         // Default: "Get Started"
  cta_url?: string;          // e.g., "/signup/free" (creates link)
  cta_onclick?: string;      // e.g., "handleClick()" (creates button)
}

// Example with all fields
{
  name: 'Premium Plan',
  price: 49,
  description: 'Everything you need to scale your business.',
  features: [
    'Unlimited projects',
    'Advanced analytics',
    'Priority support',
    'Custom integrations',
    'API access'
  ],
  cta_text: 'Start Free Trial',
  cta_url: '/trial/premium'
}


// ============================================================================
// EXAMPLE 8: Styling Individual Plan Cards
// ============================================================================

{# Highlight the "most popular" plan #}

{% set plans = [
  { name: 'Free Plan', price: 0, ... },
  { name: 'Exclusive Plan', price: 20, ... },  {# Most popular #}
  { name: 'Platinum Plan', price: 30, ... }
] %}

<div class="pricing-table-plans">
  {% for plan in plans %}
    <div class="pricing-plan{% if loop.index == 2 %} pricing-plan--featured{% endif %}">
      {# Plan content #}
    </div>
  {% endfor %}
</div>

<style>
/* Highlight the featured plan */
.pricing-plan--featured {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(51, 40, 191, 0.15);
  border: 2px solid var(--brand-colors-primary);
}

@media (max-width: 640px) {
  .pricing-plan--featured {
    transform: scale(1);  /* Reset on mobile */
  }
}
</style>


// ============================================================================
// EXAMPLE 9: Responsive Image Integration
// ============================================================================

{# Add icons or images to plan cards #}

{% set plans = [
  {
    name: 'Free Plan',
    price: 0,
    description: 'Perfect for getting started',
    features: ['Feature 1', 'Feature 2'],
    icon: '/themes/custom/canvas_theme/images/free-icon.svg',
    cta_text: 'Get Started',
    cta_url: '/signup/free'
  }
] %}

{# In your Twig template #}
{% if plan.icon %}
  <img src="{{ plan.icon }}" alt="{{ plan.name }}" class="pricing-plan-icon">
{% endif %}


// ============================================================================
// EXAMPLE 10: Testing the Component
// ============================================================================

<?php
// Simple Drupal test example
namespace Drupal\Tests\canvas_theme\Unit;

use Drupal\Tests\UnitTestCase;

class PricingTableComponentTest extends UnitTestCase {

  public function testPricingTableRenders() {
    $plans = [
      [
        'name' => 'Free Plan',
        'price' => 0,
        'description' => 'Basic access',
        'features' => ['Feature 1', 'Feature 2'],
        'cta_text' => 'Get Started',
        'cta_url' => '/signup'
      ]
    ];

    $build = [
      '#theme' => 'pricing-table',
      '#title' => 'Pricing',
      '#subtitle' => 'Choose a plan',
      '#plans' => $plans
    ];

    // Assert structure
    $this->assertArrayHasKey('#theme', $build);
    $this->assertEqual($build['#theme'], 'pricing-table');
    $this->assertCount(1, $build['#plans']);
  }
}
