# Adapting Hero Section - Canvas Code Component 🎨

## ✅ Component Created Successfully!

A fully responsive **Drupal Canvas Code Component** that matches your Figma design with mobile, tablet, and desktop optimization.

---

## 📦 Component Overview

**Component Name**: Adapting Hero Section  
**Machine Name**: `adapting_hero`  
**File**: `canvas.js_component.adapting_hero.yml`

### Design Features
✅ **Hero Section** - Large heading with description  
✅ **Dual CTA Buttons** - Primary and secondary actions  
✅ **Image Gallery** - 4 images in staggered layout  
✅ **Fully Responsive** - Optimized for mobile, tablet, desktop  
✅ **Tailwind CSS** - Modern utility-first styling  
✅ **Accessible** - Semantic HTML with proper alt text  

---

## 🚀 Installation

### Step 1: Import Configuration
The component file is already in your sync directory:
```bash
cd /home/santanu-mondal/Desktop/Canvas-Figma

# Import the component configuration
ddev drush config:import --yes

# Clear Drupal cache
ddev drush cr
```

### Step 2: Verify Installation
```bash
# Check if component is available
ddev drush config:get canvas.js_component.adapting_hero
```

---

## 📱 Responsive Breakpoints

The component adapts seamlessly across all screen sizes:

### Mobile (< 640px)
- **Layout**: Single column
- **Heading**: 3xl (48px)
- **Images**: 2 columns grid
- **Buttons**: Full width, stacked vertically
- **Padding**: 16px horizontal, 48px vertical

### Tablet (640px - 1024px)
- **Layout**: Centered content
- **Heading**: 4xl-5xl (48-60px)
- **Images**: 2 columns → 4 columns
- **Buttons**: Side by side
- **Padding**: 32-48px horizontal, 64-80px vertical

### Desktop (> 1024px)
- **Layout**: Centered with max-width
- **Heading**: 7xl (72px)
- **Images**: 4 columns with stagger effect
- **Buttons**: Compact side by side
- **Padding**: 160px horizontal, 100px vertical

---

## 🎯 Usage in Canvas

### Basic Usage
Add the component to your Canvas page:

```yaml
type: canvas.component.js.adapting_hero
settings:
  heading: 'Adapting and Thriving in a Changing World'
  description: 'Our comprehensive guide to strategies for entrepreneurs and leaders offers valuable insights, practical advice.'
  primaryButtonText: 'Get Started'
  primaryButtonUrl: '/get-started'
  secondaryButtonText: 'Learn More'
  secondaryButtonUrl: '/about'
  showImages: true
```

### With Custom Images
```yaml
type: canvas.component.js.adapting_hero
settings:
  heading: 'Your Custom Heading'
  description: 'Your custom description text here.'
  primaryButtonText: 'Get Started'
  primaryButtonUrl: '/signup'
  secondaryButtonText: 'Learn More'
  secondaryButtonUrl: '/learn'
  showImages: true
  image1Url: '/sites/default/files/hero-1.jpg'
  image1Alt: 'Custom alt text 1'
  image2Url: '/sites/default/files/hero-2.jpg'
  image2Alt: 'Custom alt text 2'
  image3Url: '/sites/default/files/hero-3.jpg'
  image3Alt: 'Custom alt text 3'
  image4Url: '/sites/default/files/hero-4.jpg'
  image4Alt: 'Custom alt text 4'
```

### Without Images
```yaml
type: canvas.component.js.adapting_hero
settings:
  heading: 'Simple Hero Section'
  description: 'Clean hero section without images.'
  primaryButtonText: 'Get Started'
  primaryButtonUrl: '#'
  secondaryButtonText: 'Learn More'
  secondaryButtonUrl: '#'
  showImages: false
```

---

## ⚙️ Component Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | string | No | "Adapting and Thriving..." | Main heading text |
| `description` | string | No | "Our comprehensive guide..." | Description text below heading |
| `primaryButtonText` | string | No | "Get Started" | Text for primary button |
| `primaryButtonUrl` | string | No | "#" | URL for primary button |
| `secondaryButtonText` | string | No | "Learn More" | Text for secondary button |
| `secondaryButtonUrl` | string | No | "#" | URL for secondary button |
| `showImages` | boolean | No | true | Show/hide image gallery |
| `image1Url` | string | No | Figma asset URL | First image URL |
| `image1Alt` | string | No | "Team collaboration" | Alt text for image 1 |
| `image2Url` | string | No | Figma asset URL | Second image URL |
| `image2Alt` | string | No | "Business meeting" | Alt text for image 2 |
| `image3Url` | string | No | Figma asset URL | Third image URL |
| `image3Alt` | string | No | "Urban workspace" | Alt text for image 3 |
| `image4Url` | string | No | Figma asset URL | Fourth image URL |
| `image4Alt` | string | No | "Professional presentation" | Alt text for image 4 |

---

## 🎨 Responsive Design Details

### Typography
- **Mobile**: Scales from 24px → 36px
- **Tablet**: Scales from 36px → 48px
- **Desktop**: Scales from 48px → 72px
- **Font**: Plus Jakarta Sans (loaded via Tailwind)

### Image Gallery Behavior
- **Mobile**: 2-column grid, equal height images
- **Tablet**: 2→4 column transition
- **Desktop**: 4-column grid with staggered layout
  - Images 1 & 3: Top-aligned
  - Images 2 & 4: Bottom-aligned with padding (creates visual interest)

### Button Behavior
- **Mobile**: Full-width, stacked vertically
- **Tablet+**: Auto-width, side by side
- **Hover states**: Color transitions for better UX

### Spacing
- Uses consistent spacing scales across breakpoints
- Maintains visual hierarchy on all devices
- Padding automatically adjusts

---

## 🎯 Design System Values

### Colors
```css
Primary Brand: #3328bf
Primary Hover: #2820a0
Title Text: #0d0d0d
Description Text: #808080
Border: #d6d6d6
Background: #ffffff
```

### Typography
```css
Heading Font: Plus Jakarta Sans Semibold
Body Font: Plus Jakarta Sans Regular
Button Font: Plus Jakarta Sans Semibold
```

### Border Radius
```css
Buttons: 8px (rounded-lg)
Images: 20px (rounded-2xl)
```

### Shadows
```css
Buttons: 0px 1px 2px 0px rgba(16,24,40,0.05)
```

---

## 🔧 Customization Examples

### Example 1: Tech Startup Landing
```yaml
type: canvas.component.js.adapting_hero
settings:
  heading: 'Build the Future with AI'
  description: 'Revolutionary AI tools for modern businesses. Start your journey today.'
  primaryButtonText: 'Start Free Trial'
  primaryButtonUrl: '/trial'
  secondaryButtonText: 'Watch Demo'
  secondaryButtonUrl: '/demo'
  showImages: true
```

### Example 2: Consulting Firm
```yaml
type: canvas.component.js.adapting_hero
settings:
  heading: 'Strategic Solutions for Growth'
  description: 'Expert consulting services to transform your business and drive success.'
  primaryButtonText: 'Schedule Consultation'
  primaryButtonUrl: '/contact'
  secondaryButtonText: 'Our Services'
  secondaryButtonUrl: '/services'
  showImages: true
```

### Example 3: Educational Platform
```yaml
type: canvas.component.js.adapting_hero
settings:
  heading: 'Master New Skills Online'
  description: 'Learn from industry experts with our comprehensive online courses.'
  primaryButtonText: 'Browse Courses'
  primaryButtonUrl: '/courses'
  secondaryButtonText: 'How It Works'
  secondaryButtonUrl: '/about'
  showImages: true
```

---

## 📐 Technical Implementation

### Component Structure
```
Adapting Hero
├── Hero Container (full-width)
│   ├── Responsive Container (padding & spacing)
│   │   ├── Content Container
│   │   │   ├── Text Container (centered)
│   │   │   │   ├── Heading (h1)
│   │   │   │   └── Description (p)
│   │   │   └── Button Container
│   │   │       ├── Primary Button (a)
│   │   │       └── Secondary Button (a)
│   │   └── Image Gallery (conditional)
│   │       ├── Image 1 (top-aligned)
│   │       ├── Image 2 (bottom-aligned)
│   │       ├── Image 3 (top-aligned)
│   │       └── Image 4 (bottom-aligned)
```

### Tailwind Classes Breakdown

#### Mobile-First Approach
```javascript
// Padding Example
px-4 py-12                    // Mobile: 16px horizontal, 48px vertical
sm:px-8 sm:py-16              // Small: 32px horizontal, 64px vertical
md:px-12 md:py-20             // Medium: 48px horizontal, 80px vertical
lg:px-40 lg:py-24             // Large: 160px horizontal, 96px vertical

// Typography Example
text-3xl                      // Mobile: 30px
sm:text-4xl                   // Small: 36px
md:text-5xl                   // Medium: 48px
lg:text-6xl                   // Large: 60px
xl:text-7xl xl:leading-[90px] // XL: 72px with 90px line height
```

---

## 🧪 Testing Checklist

### Visual Testing
- [ ] Desktop (1920px+): Full hero with 4-column staggered images
- [ ] Laptop (1440px): Proper padding and spacing
- [ ] Tablet (768px): 2-4 column transition works
- [ ] Mobile (375px): Stacked buttons, 2-column images
- [ ] iPhone SE (320px): Text doesn't overflow

### Functional Testing
- [ ] Primary button links correctly
- [ ] Secondary button links correctly
- [ ] Images load with proper alt text
- [ ] Hover states work on buttons
- [ ] Component works with `showImages: false`
- [ ] All props can be customized
- [ ] Long heading text wraps properly
- [ ] Long description text displays correctly

### Accessibility Testing
- [ ] Heading uses proper h1 tag
- [ ] Images have descriptive alt text
- [ ] Buttons have sufficient contrast
- [ ] Focus states visible on keyboard navigation
- [ ] Screen reader can read all content
- [ ] Touch targets are 44px minimum on mobile

---

## 🐛 Troubleshooting

### Images Not Showing
**Problem**: Images don't load  
**Solution**: Check image URLs are accessible. Use relative paths for local images:
```yaml
image1Url: '/sites/default/files/2024-01/hero-1.jpg'
```

### Text Too Large on Mobile
**Problem**: Heading overflows on small screens  
**Solution**: The component uses responsive text sizing. If issues persist, check if custom CSS is overriding Tailwind classes.

### Buttons Not Stacking on Mobile
**Problem**: Buttons remain side-by-side on mobile  
**Solution**: Verify Tailwind CSS is properly loaded. Check for CSS conflicts.

### Staggered Layout Not Working
**Problem**: All images aligned the same  
**Solution**: The stagger effect requires medium breakpoint (768px+). On smaller screens, all images align naturally.

---

## 🔄 Updates & Maintenance

### Updating Content
To update content, modify the Canvas page settings:
1. Edit the Canvas page
2. Find the Adapting Hero component
3. Update the prop values
4. Save and clear cache

### Updating Component
To modify the component itself:
1. Edit: `web/sites/default/files/sync/canvas.js_component.adapting_hero.yml`
2. Run: `ddev drush config:import --yes`
3. Clear cache: `ddev drush cr`

---

## 📚 Resources

- **Figma Design**: [View Design](https://www.figma.com/design/facs5ZVwvLpHwydcJQusIo/Untitled?node-id=81-117)
- **Canvas Documentation**: Check your Drupal Canvas module docs
- **Tailwind CSS**: [tailwindcss.com](https://tailwindcss.com)
- **Plus Jakarta Sans**: Included in Tailwind font stack

---

## ✨ Features Summary

### 🎨 Visual
- Clean, modern hero section
- Professional typography
- High-quality image gallery
- Smooth hover transitions

### 📱 Responsive
- Mobile-first design
- Tablet optimization
- Desktop enhancement
- Fluid typography

### ♿ Accessible
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Screen reader friendly

### ⚡ Performance
- Optimized CSS (Tailwind)
- Minimal JavaScript
- Fast render time
- No external dependencies

---

## 💡 Best Practices

1. **Images**: Use optimized WebP or JPEG images (max 500KB each)
2. **Alt Text**: Write descriptive alt text for accessibility
3. **URLs**: Use absolute URLs for external links, relative for internal
4. **Content**: Keep heading under 60 characters for best display
5. **Testing**: Always test on real devices, not just browser resize

---

## 🎉 Next Steps

1. Import the component: `ddev drush config:import --yes`
2. Clear cache: `ddev drush cr`
3. Add to Canvas page via the UI
4. Customize props to match your content
5. Upload your own images
6. Test on multiple devices

---

**Created**: January 7, 2026  
**Component Version**: 1.0.0  
**Drupal Canvas**: Code Component  
**Design Source**: Figma (81:117)
