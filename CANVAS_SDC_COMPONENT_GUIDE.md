# Canvas SDC Component Creation Guide

This guide documents the best practices learned from creating the **Singer** and **Services Card** components for Drupal Canvas. Follow this guide to create new Canvas-compatible SDC components without errors.

---

## Table of Contents
1. [Component Structure](#component-structure)
2. [Component YAML (component.yml)](#component-yaml)
3. [Props Schema Guidelines](#props-schema-guidelines)
4. [Twig Template Best Practices](#twig-template-best-practices)
5. [CSS & Responsive Design](#css--responsive-design)
6. [Common Mistakes to Avoid](#common-mistakes-to-avoid)
7. [Registration & Deployment](#registration--deployment)

---

## Component Structure

### File Organization
```
components/
└── component-name/
    ├── component-name.component.yml    # Component metadata & props definition
    ├── component-name.twig             # Twig template
    └── component-name.css              # Styling
```

### Directory Naming
- Use **kebab-case** (lowercase with hyphens)
- Examples: `services-card`, `singer`, `hero-section`
- Component machine name must match directory name

---

## Component YAML

### Required Schema Reference
```yaml
'$schema': 'https://git.drupalcode.org/project/drupal/-/raw/HEAD/core/assets/schemas/v1/metadata.schema.json'
```
This is **REQUIRED** at the top of every component.yml file.

### Basic Template
```yaml
'$schema': 'https://git.drupalcode.org/project/drupal/-/raw/HEAD/core/assets/schemas/v1/metadata.schema.json'
name: Component Display Name
status: stable
group: Content
description: Brief description of what this component does.
libraryOverrides:
  dependencies:
    - canvas_theme/component-name
props:
  type: object
  required:
    - main_prop_name
  properties:
    # Define all props here
```

### Key Fields Explained

| Field | Required | Value | Notes |
|-------|----------|-------|-------|
| `$schema` | ✅ Yes | URL | Drupal Canvas schema reference |
| `name` | ✅ Yes | String | Display name in Canvas sidebar |
| `status` | ✅ Yes | `stable` | Component status |
| `group` | ✅ Yes | String | Category in Canvas (e.g., "Content", "Music") |
| `description` | ✅ Yes | String | What the component does |
| `libraryOverrides` | ✅ Yes | Dependencies | Link to CSS library |
| `props` | ✅ Yes | Object | Component properties |

### Library Overrides (CRITICAL)
```yaml
libraryOverrides:
  dependencies:
    - canvas_theme/component-name
```
- Replace `component-name` with your component's kebab-case name
- This **MUST** match your component directory name
- **Without this, Canvas won't load your CSS**

### Props Definition

#### Required Array
```yaml
props:
  type: object
  required:
    - heading
    - title
```
- List props that users MUST provide
- At least one prop should be required for Canvas to recognize the component

#### Type: Object (REQUIRED)
```yaml
props:
  type: object  # ← ALWAYS include this
  properties:
    # Props go here
```
**MISTAKE AVOIDED:** Original services-card failed because props lacked `type: object` at the top level.

---

## Props Schema Guidelines

### ✅ Canvas-Compatible Types

#### 1. String Type
```yaml
my_string_prop:
  type: string
  title: Display Name
  description: What this prop does
  examples:
    - Example value 1
    - Example value 2
```

#### 2. Image Type (SPECIAL)
```yaml
my_image:
  $ref: json-schema-definitions://canvas.module/image
  type: object
  title: Image
  description: Image for display
  examples:
    - src: 'image.jpg'
      alt: 'Image description'
      width: 300
      height: 200
```
- Use this for images, not plain strings
- Canvas automatically creates media picker UI
- Provides: `image.src`, `image.alt`, `image.width`, `image.height`

#### 3. Enum Type (Select Dropdown)
```yaml
genre:
  type: string
  title: Genre
  description: Music genre
  enum:
    - Pop
    - Jazz
    - Soul
    - Funk
examples: ['Pop']
```

### ❌ Canvas-INCOMPATIBLE Types

#### ❌ Array of Objects
```yaml
# DON'T DO THIS:
cards:
  type: array
  items:
    type: object
    properties:
      title: ...
      description: ...
```
**ERROR:** "Drupal Canvas does not know of a field type/widget to allow populating..."

**SOLUTION:** Flatten it into individual properties
```yaml
# DO THIS INSTEAD:
card1_title:
  type: string
card1_description:
  type: string
card2_title:
  type: string
card2_description:
  type: string
# etc.
```

#### ❌ Complex Nested Objects
```yaml
# DON'T DO THIS:
user:
  type: object
  properties:
    name:
      type: string
    email:
      type: string
```

#### ❌ Default Values Without Examples
```yaml
# DON'T DO THIS:
my_prop:
  type: string
  default: Some Value
  # No examples provided
```

**SOLUTION:** Always provide examples
```yaml
my_prop:
  type: string
  examples:
    - Example 1
    - Example 2
```

---

## Twig Template Best Practices

### File Naming
- Use same name as component directory
- Example: `services-card.twig` for `services-card/` directory

### Template Structure
```twig
{#
/**
 * @file
 * Template for the Component Name component.
 *
 * Available variables:
 * - prop_name: Description of the prop
 * - image_prop: Image object with .src, .alt, .width, .height
 */
#}
<div class="component-name">
  <!-- Content here -->
</div>
```

### Accessing Props

#### Simple String
```twig
{{ section_label }}
```

#### Image Object
```twig
{% if card1_image %}
  <img 
    src="{{ card1_image.src }}" 
    alt="{{ card1_image.alt }}" 
    width="{{ card1_image.width }}" 
    height="{{ card1_image.height }}" 
    loading="lazy" 
  />
{% endif %}
```

#### Conditional Rendering
```twig
{% if prop_name %}
  <div>{{ prop_name }}</div>
{% endif %}
```

#### Default Values
```twig
{{ link_text|default('Read More') }}
```

### BEM Naming Convention
```twig
<div class="services-card">
  <div class="services-card__container">
    <h2 class="services-card__heading">{{ heading }}</h2>
    <div class="services-card__content">
      <div class="services-card__card">
        <div class="services-card__card-image">
          <!-- Image -->
        </div>
        <div class="services-card__card-content">
          <!-- Content -->
        </div>
        <a class="services-card__card-link">
          <span class="services-card__card-link-text">Link</span>
          <svg class="services-card__card-link-icon"><!--SVG--></svg>
        </a>
      </div>
    </div>
  </div>
</div>
```

---

## CSS & Responsive Design

### File Organization
```css
/* 1. Reset & Base Styles */
.component-name {
  background-color: #ffffff;
  width: 100%;
  display: flex;
  justify-content: center;
}

/* 2. Container */
.component-name__container {
  width: 100%;
  max-width: 1440px;
  padding: 100px 160px;
  margin: 0 auto;
}

/* 3. Sub-components */
.component-name__header { }
.component-name__content { }
.component-name__card { }

/* 4. Responsive Breakpoints */
@media (max-width: 1200px) { }
@media (max-width: 992px) { }
@media (max-width: 768px) { }
@media (max-width: 600px) { }
@media (max-width: 480px) { }
```

### Container Approach (RECOMMENDED)
```css
.services-card {
  background-color: #ffffff;
  width: 100%;
  display: flex;
  justify-content: center;  /* Centers content */
}

.services-card__container {
  width: 100%;
  max-width: 1440px;        /* Design constraint */
  padding: 100px 160px;
  margin: 0 auto;           /* Ensures centering */
}
```

**Benefits:**
- ✅ Full-width background on all screens
- ✅ Content centered and constrained
- ✅ Responsive padding at each breakpoint
- ✅ Professional appearance

### Responsive Breakpoints
```css
/* Desktop Large */
@media (max-width: 1200px) {
  .component__container {
    padding: 80px 60px;
  }
}

/* Tablet Portrait */
@media (max-width: 992px) {
  .component__container {
    padding: 60px 40px;
  }
  .component__content {
    flex-direction: column;  /* Stack cards vertically */
  }
}

/* Mobile Landscape */
@media (max-width: 768px) {
  .component__container {
    padding: 50px 24px;
  }
}

/* Mobile Small */
@media (max-width: 600px) {
  .component__container {
    padding: 40px 16px;
  }
  .component__heading {
    font-size: 24px;  /* Reduce from 28px */
  }
}

/* Mobile Extra Small */
@media (max-width: 480px) {
  .component__container {
    padding: 32px 12px;
  }
  .component__heading {
    font-size: 20px;
  }
}

/* Extra Mobile */
@media (max-width: 380px) {
  .component__container {
    padding: 24px 8px;
  }
}
```

### Typography Scaling
```css
/* Desktop */
.component__heading {
  font-size: 48px;
  line-height: 60px;
}

/* Tablet */
@media (max-width: 1200px) {
  .component__heading {
    font-size: 40px;
  }
}

/* Tablet Portrait */
@media (max-width: 992px) {
  .component__heading {
    font-size: 32px;
  }
}

/* Mobile Landscape */
@media (max-width: 768px) {
  .component__heading {
    font-size: 28px;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .component__heading {
    font-size: 24px;
  }
}

/* Extra Mobile */
@media (max-width: 480px) {
  .component__heading {
    font-size: 20px;
  }
}
```

### Image Responsiveness
```css
.component__image {
  width: 100%;
  height: 300px;           /* Desktop */
  border-radius: 20px;
  overflow: hidden;
}

@media (max-width: 992px) {
  .component__image {
    height: 250px;
  }
}

@media (max-width: 768px) {
  .component__image {
    height: 220px;
    border-radius: 14px;
  }
}

@media (max-width: 600px) {
  .component__image {
    height: 200px;
    aspect-ratio: 16 / 9;
  }
}
```

### Text Wrapping (IMPORTANT)
```css
.component__heading {
  /* Use this for proper text wrapping */
  word-wrap: break-word;
  overflow-wrap: break-word;
  
  /* NOT this (breaks mobile) */
  white-space: pre-wrap;  /* ❌ Avoid */
}
```

### Flexbox for Cards
```css
.component__content {
  display: flex;
  gap: 32px;
  width: 100%;
  align-items: flex-start;
}

.component__card {
  flex: 1;              /* Equal width cards */
  min-width: 0;         /* Prevents overflow */
}

/* Stack on mobile */
@media (max-width: 992px) {
  .component__content {
    flex-direction: column;
  }
  
  .component__card {
    width: 100%;        /* Full width on mobile */
  }
}
```

---

## Common Mistakes to Avoid

### ❌ Mistake 1: Missing `type: object` in Props
```yaml
# WRONG:
props:
  properties:
    name: ...

# CORRECT:
props:
  type: object
  properties:
    name: ...
```

### ❌ Mistake 2: No Library Overrides
```yaml
# WRONG: Component won't load CSS
name: My Component
status: stable

# CORRECT:
libraryOverrides:
  dependencies:
    - canvas_theme/component-name
```

### ❌ Mistake 3: Array of Objects
```yaml
# WRONG - Canvas can't handle this:
cards:
  type: array
  items:
    type: object
    properties: ...

# CORRECT - Flatten it:
card1_title: ...
card1_description: ...
card2_title: ...
card2_description: ...
```

### ❌ Mistake 4: Plain String for Images
```yaml
# WRONG:
image:
  type: string
  description: Image URL

# CORRECT:
image:
  $ref: json-schema-definitions://canvas.module/image
  type: object
```

### ❌ Mistake 5: No Required Props
```yaml
# WRONG - Canvas may not recognize component:
props:
  type: object
  properties: ...

# CORRECT:
props:
  type: object
  required:
    - main_prop_name
  properties: ...
```

### ❌ Mistake 6: Using `white-space: pre-wrap` on Mobile
```css
/* WRONG - Breaks text wrapping on mobile */
.heading {
  white-space: pre-wrap;
}

/* CORRECT */
.heading {
  word-wrap: break-word;
  overflow-wrap: break-word;
}
```

### ❌ Mistake 7: No Container Max-Width
```css
/* WRONG - Full width on all screens */
.container {
  padding: 100px 160px;
  margin: 0 auto;
}

/* CORRECT */
.container {
  width: 100%;
  max-width: 1440px;
  padding: 100px 160px;
  margin: 0 auto;
}
```

### ❌ Mistake 8: Inconsistent Naming
```
components/
├── my-component/           # ← kebab-case
├── my-component.component.yml
├── my-component.twig       # ← Same name!
└── my-component.css        # ← Same name!
```
All files must use the **same kebab-case name**.

---

## Registration & Deployment

### Step 1: Create Component Files
- Create directory: `components/your-component/`
- Add three files with matching names:
  - `your-component.component.yml`
  - `your-component.twig`
  - `your-component.css`

### Step 2: Add Library to Theme
Edit `canvas_theme.libraries.yml`:
```yaml
your-component:
  css:
    theme:
      components/your-component/your-component.css: {}
```

### Step 3: Clear Cache
```bash
ddev drush cr
```

### Step 4: Regenerate Canvas Components
```bash
ddev drush eval "\Drupal::service('Drupal\\\canvas\\\ComponentSource\\\ComponentSourceManager')->generateComponents();"
```

### Step 5: Check Component Registration
```bash
ddev drush config:get canvas.component.sdc.canvas_theme.your-component id
```
Should return: `sdc.canvas_theme.your-component`

### Step 6: Verify in Canvas UI
1. Open Canvas editor
2. Look for component in sidebar
3. Check if it's under correct group
4. Try dragging it onto canvas

### Troubleshooting

**Component not appearing:**
- ✅ Check `component.yml` has correct schema
- ✅ Verify `required` props exist
- ✅ Check `libraryOverrides` matches component name
- ✅ Run `ddev drush cr` again

**Props showing error:**
- ✅ Avoid arrays of objects
- ✅ Use `$ref: json-schema-definitions://canvas.module/image` for images
- ✅ Include examples for all props
- ✅ Verify `type: object` exists in props

**CSS not loading:**
- ✅ Check library added to `canvas_theme.libraries.yml`
- ✅ Verify filename matches component name
- ✅ Check `libraryOverrides` in component.yml
- ✅ Run `ddev drush cr` to clear cache

---

## Quick Reference Checklist

Before submitting a new component:

- [ ] Component directory uses kebab-case (e.g., `my-component`)
- [ ] All three files exist with matching names
  - [ ] `my-component.component.yml`
  - [ ] `my-component.twig`
  - [ ] `my-component.css`
- [ ] `component.yml` includes schema reference
- [ ] Props have `type: object` at top level
- [ ] At least one prop is in `required` array
- [ ] `libraryOverrides` matches component name
- [ ] Images use `$ref: json-schema-definitions://canvas.module/image`
- [ ] No array-of-objects in props
- [ ] Twig template uses BEM naming
- [ ] CSS uses container approach
- [ ] CSS includes all responsive breakpoints
- [ ] No `white-space: pre-wrap` (use word-wrap instead)
- [ ] Library added to `canvas_theme.libraries.yml`
- [ ] Cache cleared with `ddev drush cr`
- [ ] Component appears in Canvas sidebar

---

## Examples

### Singer Component (Simple)
- ✅ Single prop for each field
- ✅ Uses image reference schema
- ✅ Enum for genre selection
- ✅ Proper component.yml structure

### Services Card Component (Complex)
- ✅ Three cards with individual props (card1_*, card2_*, card3_*)
- ✅ Container approach with max-width
- ✅ Comprehensive responsive design
- ✅ Multiple breakpoints (1200px, 992px, 768px, 600px, 480px, 380px)
- ✅ Proper image handling with Canvas schema

---

## Summary

**DO:**
- Use `type: object` in props
- Make at least one prop required
- Use Canvas image schema for images
- Flatten complex objects
- Include examples for all props
- Use container approach in CSS
- Scale typography for mobile
- Use word-wrap for text

**DON'T:**
- Use arrays of objects
- Forget `libraryOverrides`
- Skip required props
- Use plain strings for images
- Use `white-space: pre-wrap` on mobile
- Forget max-width constraints
- Skip responsive breakpoints
- Inconsistent file naming

---

**Last Updated:** December 31, 2025  
**Version:** 1.0  
**Based on:** Singer & Services Card Components
