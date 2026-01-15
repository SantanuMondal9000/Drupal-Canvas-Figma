# Gemini Project Configuration for Drupal SDC

This document provides guidelines and context for the Gemini AI to effectively assist with component development in this Drupal project.

## 1. Project Overview

*   **Project:** Drupal website using the Canvas theme.
*   **Technology Stack:** Drupal, Twig, CSS, JavaScript.
*   **Component Model:** Single Directory Components (SDC).

## 2. Component Structure (SDC)

All components are structured as Single Directory Components (SDC). Each component resides in its own directory within `web/themes/custom/canvas_theme/components/`.

A component directory should contain the following files:

*   `*.component.yml`: Defines the component's metadata, including its properties (`props`) and slots.
*   `*.html.twig`: The Twig template for the component's markup.
*   `*.css`: (Optional) The CSS file for the component's styling.
*   `*.js`: (Optional) The JavaScript file for the component's behaviors.

## 3. Coding Standards

*   **CSS:** Use BEM (Block, Element, Modifier) naming conventions for CSS classes. All styles should be scoped to the component using a `data-component-id` attribute selector.
*   **Twig:** Use Twig variables for all dynamic data, passed in via the `props` defined in the `.yml` file. Use slots for any content that needs to be passed into the component.
*   **JavaScript:** Write clean, modular, and well-commented JavaScript.

## 4. Component Generation Workflow

When generating a new component, please follow these steps:

1.  **Create the component directory:** `web/themes/custom/canvas_theme/components/<component-name>`
2.  **Create the `.component.yml` file:** Define the component's `title`, `description`, `props`, and `slots`.
3.  **Create the `.html.twig` file:** Write the component's markup, using the defined props and slots.
4.  **Create the `.css` file:** Add the component's styles, following the BEM naming convention.
5.  **Update `canvas_theme.libraries.yml`:** Add a new library for the component.

### Defining Props

Props are defined in the `*.component.yml` file under the `props` key. Each prop has a `type`, `label`, and an optional `description`.

**Example:**

```yaml
props:
  title:
    type: string
    label: 'Title'
  description:
    type: string
    label: 'Description'
```

### Defining Slots

Slots are used to pass content into a component. They are defined in the `*.component.yml` file under the `slots` key.

**Example from user:**

```yaml
slots:
  content:
    title: Content
```

This defines a slot named `content` with the title "Content". In the Twig template, this can be rendered using:

```twig
<div class="my-component__content">
  <slot name="content"></slot>
</div>
```

## 5. Available Tools and Commands

*   **Drush:** The standard Drupal command-line tool is available.
*   **Composer:** Used for managing PHP dependencies.
*   **DDEV:** The local development environment is managed by DDEV.

Schema File (component-name.schema.yml)

    REQUIRED when props or slots exist

    Must match component.yml exactly

    Must be valid schema written in YAML

    Used by Canvas for validation and UI generation

Twig Template Rules

    Use ONLY props and slots defined in component.yml

    No PHP code

    Minimal Twig logic (if, for)

    Semantic HTML only

    Accessible markup is required

    Images MUST use canvas:image when applicable

    Example:

      {% if image %}
        <canvas:image image="{{ image }}" />
      {% endif %}

CSS Rules

    Component-scoped styles only

    No global selectors

    No inline styles

    Prefer Flexbox or Grid layouts

Canvas Compatibility Rules

    Generated components MUST:

    Appear in the Canvas component library

    Be reusable and composable

    Avoid hardcoded content

    Use props and slots correctly

Figma Mapping (When Provided)

    Frames → Components

    Text nodes → String props

    Images → Image props (use canvas:image)

    Auto-layout → Flexbox or Grid

    Repeating elements → Slots

Output Rules (CRITICAL)

    Always output FULL file contents

    Clearly separate each file

    Do NOT include explanations unless explicitly requested

    Do NOT generate React, Vue, or other frameworks



---

✅ **That’s the final file**  
Nothing more to add.

If you want next:
- Generate an SDC from **real Figma MCP JSON**
- Create a **Canvas container component with slots**
- Validate an SDC against Canvas rules

Just tell me.
