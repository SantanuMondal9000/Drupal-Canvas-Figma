# Canvas Theme

A custom Drupal theme for the Canvas project with reusable components.

## Components

### Pricing Table

A responsive pricing table component that displays multiple service plans with features and call-to-action buttons.

#### Usage in Twig

```twig
{% include 'components/pricing-table/pricing-table.twig' with {
  title: 'Our Range of Service Level Options',
  subtitle: 'Ideal for individuals and small businesses, our Basic Service Level offers essential support and features at an affordable price. Enjoy reliable access to our core services.',
  plans: [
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
  ]
} %}
```

#### Usage in a Custom Module or Page

```php
$render = [
  '#theme' => 'pricing-table',
  '#title' => 'Our Range of Service Level Options',
  '#subtitle' => 'Ideal for individuals and small businesses...',
  '#plans' => [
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
  ]
];

return $render;
```

#### Plan Object Structure

```php
[
  'name' => 'Plan Name',                    // Required: string
  'price' => 0,                              // Required: number
  'description' => 'Plan description',       // Required: string
  'features' => [                            // Required: array of strings
    'Feature 1',
    'Feature 2',
    // ...
  ],
  'cta_text' => 'Get Started',               // Optional: string (default: 'Get Started')
  'cta_url' => '/signup',                    // Optional: string (no link if omitted)
  'cta_onclick' => 'handleClick()',          // Optional: string (JavaScript handler)
]
```

## Theme Features

- **Design System**: Uses CSS custom properties for colors, spacing, typography, and shadows
- **Responsive**: Mobile-first design with breakpoints for tablet and desktop
- **Accessible**: Semantic HTML, keyboard navigation, and ARIA labels
- **Customizable**: All design tokens can be overridden via CSS variables

## Design Tokens

### Colors

```css
--brand-colors-primary: #3328bf;
--brand-colors-accent: #3328bf;
--text-colors-title-light: #0d0d0d;
--text-colors-title-dark: white;
--text-colors-description-light: #808080;
--background-colors-background-light-1: white;
--background-colors-background-light-2: #f9f9fb;
```

### Spacing

```css
--spacing-xs: 4px;
--spacing-md: 12px;
--spacing-xl: 16px;
--spacing-2xl: 20px;
--spacing-3xl: 24px;
--spacing-4xl: 32px;
--spacing-5xl: 40px;
--spacing-6xl: 48px;
--spacing-9xl: 100px;
--spacing-11xl: 160px;
```

### Typography

- **Font**: Plus Jakarta Sans (loaded from Google Fonts)
- **Body**: Regular (400), Medium (500), Semibold (600)
- **Heading**: Medium (500)

### Border Radius

```css
--radius-md: 8px;
--radius-3xl: 20px;
```

## Installation

1. Place this theme in `web/themes/custom/canvas_theme`
2. Enable the theme in Drupal admin or via Drush:
   ```bash
   drush theme:enable canvas_theme
   drush config:set system.theme default canvas_theme
   ```
3. Clear cache:
   ```bash
   drush cache:rebuild
   ```

## Customization

### Override Design Tokens

Create a custom CSS file in your child theme or override the CSS custom properties:

```css
:root {
  --brand-colors-primary: #your-color;
  --typeface-family-body: 'Your Font', sans-serif;
  /* ... more overrides */
}
```

### Customize Component Styles

Override the component CSS by adding custom styles in your theme:

```css
.pricing-plan {
  width: 400px; /* Change plan card width */
  gap: 50px;    /* Change internal spacing */
}
```

## Responsive Breakpoints

- **Mobile**: ≤ 640px
- **Tablet**: 641px - 1024px
- **Desktop**: ≥ 1025px

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Dependencies

- **Google Fonts**: Plus Jakarta Sans (loaded dynamically)
- **Drupal**: 11.2+
- **Base theme**: Starterkit Theme

## Future Enhancements

- [ ] Add more component variations (e.g., toggle annual/monthly pricing)
- [ ] Add component library documentation
- [ ] Add component status badge (New, Popular, etc.)
- [ ] Add comparison table variant
- [ ] Add dark mode support
