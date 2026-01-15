# Figma to Drupal Canvas Component Integration Workflow

**Author:** Witze van der Straeten  
**Created:** October 2025  

I'm working on a Drupal Canvas project that integrates Figma designs directly into Drupal components. This document provides the complete workflow and technical context for GitHub Copilot to assist effectively.

## 🚀 AUTOMATED WORKFLOW

When the user provides:

1. **Component name** (e.g., "pricing-table", "hero-section", "card-grid")
2. **Figma URL** (e.g., `https://www.figma.com/design/ul5OMy1hIhzqA51LqLwqeW/Untitled?node-id=112-4247&m=dev&t=VoG4wJcZG01HyjT2-1`)

**AUTOMATICALLY execute this complete workflow:**

### Step 1: Export Current Config

```bash
ddev drush config:export --yes
```

### Step 2: Extract Figma Data

- Extract node-id from URL: `node-id=112-4247` → `112:4247`
- Call `mcp_figma_get_code` with the extracted node-id
- Call  ` for visual reference

### Step 3: Enhance Component with Props

- Read the existing Canvas component YAML file
- Replace with Figma-generated React/JSX code
- Add comprehensive props using **correct Canvas syntax**
- Generate user-friendly props for easy editing
- **Apply responsive design patterns** using Tailwind CSS breakpoints

### Step 4: Make Components Responsive

- **Mobile-first approach**: Start with mobile styles, enhance for larger screens
- **Tailwind breakpoints**: `sm: >= 640px`, `md: >= 768px`, `lg: >= 1024px`, `xl: >= 1280px`
- **Typography scaling**: Text sizes adapt across breakpoints
- **Layout flexibility**: Components stack/flow appropriately on different screens
- **Touch-friendly**: Proper button sizes and spacing for mobile devices

### Step 5: Import and Apply

```bash
ddev drush config:import --yes
ddev drush cache:rebuild
```

## Project Overview

This project combines:

- **Drupal Canvas module** for creating React/JSX components within Drupal
- **Figma MCP (Model Context Protocol)** server running on localhost:3845
- **DDEV local development environment** for Drupal development
- **Configuration management** via Drush commands

## Technical Stack

- **Backend**: Drupal with Canvas module
- **Frontend**: React/JSX components with Tailwind CSS
- **Design Source**: Figma via MCP server
- **Development Environment**: DDEV
- **Configuration**: YAML-based component definitions

## CRITICAL: Canvas Props Structure

**❌ WRONG - Do NOT use this structure:**

```yaml
props:
  heading:
    name: heading
    displayName: "Title"
    type: text
    defaultValue: "value"
```

**✅ CORRECT - Always use this Canvas structure:**

```yaml
props:
  heading:
    title: "Section Heading"
    type: string
    examples:
      - "Our Range of Service Level Options"
  showElement:
    title: "Show Element"
    type: boolean
    examples:
      - true
```

## File Structure and Patterns

### Canvas Component YAML Structure

```yaml
# Location: web/sites/default/files/sync/canvas.js_component.{name}.yml
uuid: [auto-generated]
langcode: en
status: false # CRITICAL: Always keep as false
dependencies: {}
machineName: component_name
name: "Component Name"
required: {}
props:
  # Use correct Canvas props structure (see above)
slots: {}
js:
  original: |
    const Component = ({ prop1 = "default", prop2 = true }) => {
      return (
        <div 
          data-node-id="figma-node-id" 
          className="content-stretch flex flex-col items-center relative size-full"
        >
          {/* Responsive Container */}
          <div className="box-border content-stretch flex flex-col gap-[32px] sm:gap-[40px] md:gap-[48px] items-center justify-center px-[16px] sm:px-[24px] md:px-[15px] py-[60px] sm:py-[80px] md:py-[100px] relative shrink-0 w-full">
            
            {/* Responsive Header */}
            <div className="content-stretch flex flex-col gap-[16px] sm:gap-[18px] md:gap-[20px] items-center justify-center text-center w-full max-w-[1120px]">
              <h1 className="font-['Plus_Jakarta_Sans:Medium',_sans-serif] font-medium leading-[36px] sm:leading-[48px] md:leading-[60px] text-[28px] sm:text-[36px] md:text-[48px] tracking-[-0.56px] sm:tracking-[-0.72px] md:tracking-[-0.96px]">
                {prop1}
              </h1>
            </div>

            {/* Responsive Grid/Flex Layout */}
            <div className="content-stretch flex gap-[16px] sm:gap-[24px] md:gap-[32px] items-center sm:items-stretch justify-center relative shrink-0 flex-wrap">
              {/* Responsive Cards/Items */}
              <div className="box-border content-stretch flex flex-col gap-[24px] sm:gap-[28px] md:gap-[32px] items-start p-[16px] sm:p-[20px] md:p-[24px] relative rounded-[20px] shrink-0 w-full sm:w-[280px] md:w-[320px] lg:w-[352px] max-w-[400px]">
                {/* Responsive content */}
              </div>
            </div>
          </div>
        </div>
      );
    };

    export default Component;
  compiled: ""
css:
  original: ""
  compiled: ""
dataDependencies: []
```

## Props Strategy for Complex Components

### For Multi-Item Components (like pricing tables, grids, etc.)

Break down into individual props for easier editing:

```yaml
props:
  # Section level
  heading:
    title: "Main Heading"
    type: string
    examples: ["Our Pricing Plans"]

  # Item 1
  item1Title:
    title: "Item 1 - Title"
    type: string
    examples: ["Free Plan"]
  item1Price:
    title: "Item 1 - Price"
    type: string
    examples: ["$0"]
  item1Features:
    title: "Item 1 - Features (one per line)"
    type: string
    examples: ['Feature 1\nFeature 2\nFeature 3']

  # Item 2, Item 3, etc.
  # ... repeat pattern

  # Display controls
  showItem3:
    title: "Show Third Item"
    type: boolean
    examples: [true]
```

## Key Requirements and Constraints

### ⚠️ CRITICAL: Canvas Component Restrictions

**NEVER use these patterns in Canvas components:**

```javascript
// ❌ NEVER use style attribute with dynamic values
style={{ backgroundColor: brandColor }}
style={{ color: prop }}

// ❌ NEVER use styled-jsx
<style jsx>{`...`}</style>

// ❌ NEVER use CSS custom properties with dynamic values
style={{ '--brand-color': brandColor }}
```

**✅ ALWAYS use these patterns instead:**

```javascript
// ✅ Use fixed Tailwind classes for colors
className="bg-[#3328bf] text-white"

// ✅ Use hardcoded color values in SVG
<path stroke="#3328bf" fill="#3328bf" />

// ✅ Remove dynamic color props completely if causing errors
// Instead of brandColor prop, use fixed brand colors
```

**Common Error to Avoid:**

```
Error 500: 'backgroundColor' is not a prop on the component
```

This happens when using `style={{ backgroundColor: prop }}`. Always use Tailwind classes with hardcoded values instead.

### Responsive Design Patterns

**ALWAYS apply responsive design using Tailwind CSS breakpoints:**

#### Typography Scaling

```jsx
// Mobile → Tablet → Desktop scaling
className = "text-[14px] sm:text-[15px] md:text-[16px]"; // Body text
className = "text-[24px] sm:text-[30px] md:text-[36px]"; // Headings
className = "text-[36px] sm:text-[42px] md:text-[48px]"; // Large headings
```

#### Spacing Adaptation

```jsx
// Padding and margins scale appropriately
className = "px-[16px] sm:px-[24px] md:px-[15px]"; // Horizontal padding
className = "py-[16px] sm:py-[20px] md:py-[24px]"; // Vertical padding
className = "gap-[16px] sm:gap-[24px] md:gap-[32px]"; // Flex gaps
```

#### Layout Flexibility

```jsx
// Components reflow naturally across breakpoints
className = "w-full sm:w-[280px] md:w-[320px] lg:w-[352px]"; // Card widths
className = "flex-col sm:flex-row"; // Direction changes
className = "items-center sm:items-start"; // Alignment changes
className = "order-1 sm:order-2"; // Order changes
className = "justify-center sm:justify-between"; // Justify changes
```

#### Interactive Elements

```jsx
// Touch-friendly sizes and hover states
className = "size-[20px] sm:size-[22px] md:size-[24px]"; // Icon sizes
className = "h-[40px] sm:h-[42px] md:h-[44px]"; // Button heights
className = "hover:opacity-90 transition-opacity"; // Hover effects
className = "cursor-pointer"; // Interactive cursors
```

#### Container Management

```jsx
// Responsive containers and max-widths
className = "max-w-[1120px] mx-auto"; // Centered containers
className = "px-[16px] sm:px-[24px] md:px-0"; // Container padding
className = "flex-wrap justify-center"; // Wrapping layouts
```

### YAML Configuration

- **ALWAYS** keep `status: false` in YAML files
- Maintain proper YAML indentation (2 spaces)
- Use `|` for multiline JavaScript code blocks
- Include proper UUID and langcode fields
- Use **correct Canvas props syntax** (title, type, examples)

### Figma Integration

- Extract node-id from URLs correctly: `node-id=1-2069` → `1:2069`
- Preserve `data-node-id` attributes for Figma traceability
- Maintain responsive design patterns from Figma
- Keep Tailwind CSS classes as provided by Figma MCP
- Fix SVG width/height issues by using className instead of style

### React/JSX Components

- Use functional components with proper prop destructuring
- Export as default function (no React import needed)
- Implement proper prop defaults in component signature
- Maintain accessibility features (aria-labels, etc.)
- Handle arrays by splitting string props on `\n`

### Props Configuration

- Use **Canvas-compatible types**: `string`, `boolean`, `integer`
- **NO** `format: color` - use plain `type: string` for colors
- Provide meaningful titles and examples
- Consider component reusability and configurability
- For complex data, use individual props instead of JSON

## SVG Icon Fixes

**❌ Problematic SVG:**

```jsx
<svg width="auto" height="auto">
```

**✅ Fixed SVG:**

```jsx
<svg className="w-full h-full" viewBox="0 0 24 24">
```

## Common Commands

### Drupal Configuration

```bash
# Export configuration
ddev drush config:export --yes

# Import configuration
ddev drush config:import --yes

# Clear cache
ddev drush cache:rebuild

# Check for errors
ddev logs | tail -10
```

## Error Debugging

### Common Issues and Solutions

1. **HTTP 500 Error**

   - Check `ddev logs | tail -10` for PHP errors
   - Usually caused by invalid props structure or SVG issues

2. **SVG Width Errors**

   - Replace `width="auto"` with `className="w-full h-full"`
   - Use viewBox for scalable SVGs

3. **Props Not Loading**

   - Verify correct Canvas props syntax (title, type, examples)
   - Avoid unsupported formats like `format: color`

4. **Config Import Failures**
   - Check YAML syntax and indentation
   - Ensure status remains `false`

## Development Patterns

### Component Naming

- Use kebab-case for component machine names (pricing-table, hero-section)
- Use PascalCase for React component function names
- Keep names descriptive and consistent

### CSS Classes

- Preserve Figma-generated Tailwind classes
- Maintain responsive breakpoints (sm:, md:, lg:, xl:)
- Keep utility-first approach
- Use inline styles for dynamic colors from props

### Data Attributes

- Always preserve `data-node-id` from Figma
- Use descriptive data attributes for component tracking
- Maintain hierarchy with nested node IDs when applicable

## Automated Props Generation Strategy

When processing Figma components, automatically:

1. **Identify content sections** (headers, descriptions, buttons)
2. **Extract color variables** (backgrounds, text, accent colors)
3. **Break down repeating elements** (cards, items, features)
4. **Create individual props** for each editable element
5. **Add display controls** (show/hide toggles for optional elements)
6. **Generate sensible defaults** from Figma design
7. **Apply responsive patterns** to all layout and typography elements

## Responsive Design Implementation Rules

### Always Include These Responsive Patterns:

1. **Mobile-First Typography:**

   ```jsx
   // Start small, scale up
   className = "text-[14px] sm:text-[15px] md:text-[16px]";
   className = "leading-[20px] sm:leading-[22px] md:leading-[24px]";
   ```

2. **Flexible Containers:**

   ```jsx
   // Responsive padding and spacing
   className = "px-[16px] sm:px-[24px] md:px-[15px]";
   className = "py-[60px] sm:py-[80px] md:py-[100px]";
   className = "gap-[16px] sm:gap-[24px] md:gap-[32px]";
   ```

3. **Adaptive Layouts:**

   ```jsx
   // Cards and components that resize
   className = "w-full sm:w-[280px] md:w-[320px] lg:w-[352px]";
   className = "flex-col sm:flex-row";
   className = "flex-wrap justify-center";
   ```

4. **Touch-Friendly Interactions:**

   ```jsx
   // Proper touch targets and hover states
   className = "h-[40px] sm:h-[42px] md:h-[44px]";
   className = "size-[20px] sm:size-[22px] md:size-[24px]";
   className = "hover:opacity-90 transition-opacity cursor-pointer";
   ```

5. **Content Reordering:**
   ```jsx
   // Strategic ordering for mobile UX
   className = "order-1 sm:order-2";
   className = "items-center sm:items-start md:items-center";
   ```

## Example: Complete Automated Response

When user says: "I created a hero-section component, use this Figma: [URL]"

**Auto-execute:**

1. Export config
2. Extract node-id from URL
3. Get Figma code and screenshot
4. Read existing YAML file
5. Generate enhanced component with props
6. Import config and clear cache
7. Confirm success with summary

**No manual steps required from user!**

When assisting with this project, **ALWAYS**:

1. Follow the automated workflow completely
2. Use correct Canvas props syntax (title, type, examples)
3. Keep status: false
4. Fix SVG width/height issues
5. Generate comprehensive props for easy editing
6. **Apply responsive design patterns** using Tailwind breakpoints
7. **Ensure mobile-first approach** with progressive enhancement
8. **Include touch-friendly interactions** and proper sizing
9. Import config and clear cache
10. Provide success confirmation

---

**Created by Witze van der Straeten, 2025**
