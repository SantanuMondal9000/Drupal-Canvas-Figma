# Term Reference SDC Component

This is a Canvas-compatible SDC component for displaying taxonomy term references in various display styles.

## Overview

The **Term Reference** component allows you to:
- ✅ Map taxonomy term fields from node templates in Canvas
- ✅ Display terms in multiple styles (list, tags, links, cards)
- ✅ Show/hide term descriptions
- ✅ Configure link behavior (target attribute)
- ✅ Support up to 3 term references
- ✅ Fully responsive design

## Component Files

```
├── term-reference.component.yml    # Component metadata & props
├── term-reference.twig             # Twig template
└── term-reference.css              # Styling
```

## Installation

### Step 1: Place Component Files
Create a directory in your theme:
```
canvas_theme/components/term-reference/
├── term-reference.component.yml
├── term-reference.twig
└── term-reference.css
```

### Step 2: Register Library in Theme
Edit `canvas_theme/canvas_theme.libraries.yml`:
```yaml
term-reference:
  css:
    theme:
      components/term-reference/term-reference.css: {}
```

### Step 3: Clear Cache
```bash
ddev drush cr
```

### Step 4: Regenerate Components
```bash
ddev drush eval "\Drupal::service('Drupal\\\canvas\\\ComponentSource\\\ComponentSourceManager')->generateComponents();"
```

### Step 5: Verify Component
Check that the component was registered:
```bash
ddev drush config:get canvas.component.sdc.canvas_theme.term-reference id
```

Should return: `sdc.canvas_theme.term-reference`

## Using in Node Templates

When creating a node template in Canvas, map your term reference field to the component props:

### Single Term Mapping
```
term_reference → article.field_category
```

### Multiple Terms Mapping
```
term_reference → article.field_tags[0]
term_reference_2 → article.field_tags[1]
term_reference_3 → article.field_tags[2]
```

### Additional Options
```
display_style → 'cards'        // list, tags, links, or cards
show_descriptions → true        // Show term descriptions
link_target → '_self'          // _self, _blank, _parent, _top
```

## Props Definition

### term_reference (REQUIRED)
**Type:** Object  
**Description:** Primary taxonomy term to display

**Expected object structure:**
```json
{
  "id": "1",
  "name": "Technology",
  "description": "Latest technology news and updates",
  "url": "/taxonomy/term/1",
  "tid": "1"
}
```

**Available properties:**
- `id` - Unique identifier for the term
- `name` - Display name of the term
- `description` - Full description of the term
- `url` - Link to the term page
- `tid` - Drupal term ID (numeric)

### term_reference_2 & term_reference_3 (OPTIONAL)
**Type:** Object  
**Description:** Secondary and tertiary term references

Same structure as `term_reference`.

### display_style
**Type:** String (Enum)  
**Default:** `cards`  
**Options:**
- `list` - Vertical list with left border
- `tags` - Inline tags with background
- `links` - Simple text links
- `cards` - Card layout with descriptions (default)

### show_descriptions
**Type:** Boolean  
**Default:** `true`  
**Description:** Whether to display term descriptions

### link_target
**Type:** String (Enum)  
**Default:** `_self`  
**Options:**
- `_self` - Open in same window
- `_blank` - Open in new tab
- `_parent` - Open in parent frame
- `_top` - Open in top frame

## Display Styles

### 1. List Style
```
┌────────────────────────────┐
│ Technology                 │
│ Latest technology news...  │
└────────────────────────────┘
│ News                       │
│ News and announcements     │
└────────────────────────────┘
```

**Best for:** Detailed term information

### 2. Tags Style
```
[Technology] [News] [Updates]
```

**Best for:** Filtering or categorization

### 3. Links Style
```
Technology    News    Updates
```

**Best for:** Simple navigation

### 4. Cards Style (Default)
```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│ Technology  │  │ News        │  │ Updates     │
│ Latest tech │  │ News and... │  │ System up.. │
└─────────────┘  └─────────────┘  └─────────────┘
```

**Best for:** Featured content display

## Customization

### Changing Colors
Edit `term-reference.css` and update the color variables:

```css
/* Primary link color */
color: #0066cc;

/* Hover color */
color: #0052a3;

/* Background colors */
background-color: #f5f5f5;
background-color: #e6f0ff;
```

### Adjusting Spacing
Modify padding and margins in the responsive sections:

```css
.term-reference__container {
  padding: 40px 160px;  /* Adjust padding */
}

.term-reference__cards {
  gap: 32px;  /* Adjust spacing between items */
}
```

### Changing Card Layout
For 2-column layout on desktop instead of 3:

```css
.term-reference__cards {
  grid-template-columns: repeat(2, 1fr);  /* Change to 2 columns */
}
```

## Using with Drupal Term Fields

When mapping a Drupal term reference field to this component:

### For Single Value Fields
```twig
{# In your node template #}
{% set term = node.field_category[0].entity %}

term_reference:
  id: "{{ term.id }}"
  name: "{{ term.name }}"
  description: "{{ term.description }}"
  url: "{{ term.url }}"
  tid: "{{ term.tid }}"
```

### For Multi-Value Fields
```twig
{# In your node template #}
{% set term1 = node.field_tags[0].entity %}
{% set term2 = node.field_tags[1].entity %}
{% set term3 = node.field_tags[2].entity %}

term_reference:
  id: "{{ term1.id }}"
  name: "{{ term1.name }}"
  description: "{{ term1.description }}"
  url: "{{ term1.url }}"
  tid: "{{ term1.tid }}"

term_reference_2:
  id: "{{ term2.id }}"
  name: "{{ term2.name }}"
  description: "{{ term2.description }}"
  url: "{{ term2.url }}"
  tid: "{{ term2.tid }}"

term_reference_3:
  id: "{{ term3.id }}"
  name: "{{ term3.name }}"
  description: "{{ term3.description }}"
  url: "{{ term3.url }}"
  tid: "{{ term3.tid }}"
```

## Responsive Design

The component includes breakpoints for:
- Desktop Large (1200px and above)
- Tablet (992px)
- Tablet Portrait (768px)
- Mobile Landscape (600px)
- Mobile (480px)
- Extra Mobile (380px)

Layouts adapt as follows:

| Breakpoint | Cards Layout | Container Padding |
|------------|--------------|------------------|
| 1200px+ | 3 columns | 120px |
| 992px | 2 columns | 80px |
| 768px | 1 column | 40px |
| 600px | 1 column | 20px |
| 480px | 1 column | 16px |

## Accessibility

The component includes:
- ✅ Focus states for keyboard navigation
- ✅ Proper heading hierarchy
- ✅ Semantic HTML (links, lists)
- ✅ Color contrast compliance
- ✅ Alt text support for images (if extended)

## Extending the Component

### Adding More Terms
To support more than 3 terms, add additional props to `term-reference.component.yml`:

```yaml
term_reference_4:
  type: object
  title: Fourth Term Reference
  description: Optional fourth taxonomy term
  examples:
    - id: '4'
      name: 'Example'
      description: 'Example description'
      url: '/taxonomy/term/4'
      tid: '4'
  properties:
    id:
      type: string
    name:
      type: string
    description:
      type: string
    url:
      type: string
    tid:
      type: string
```

Then update the Twig template to display the new term in each style section.

### Adding Icon Support
Enhance term display with icons by adding an `icon` property:

```yaml
properties:
  icon:
    type: string
    title: Icon Class
    description: Font Awesome class (e.g., 'fa-star')
    examples:
      - 'fa-star'
```

Then use in template:
```twig
{% if term_reference.icon %}
  <i class="fas {{ term_reference.icon }}"></i>
{% endif %}
```

### Custom Color Support
Add color properties to let Canvas users customize term colors:

```yaml
highlight_color:
  type: string
  title: Highlight Color
  description: Color for term highlights
  enum:
    - blue
    - green
    - red
    - purple
  examples:
    - 'blue'
```

## Troubleshooting

### Component Not Appearing in Canvas
1. ✅ Verify `component.yml` schema is correct
2. ✅ Check `libraryOverrides` matches component name
3. ✅ Clear cache: `ddev drush cr`
4. ✅ Run component regeneration
5. ✅ Check component registration

### CSS Not Loading
1. ✅ Verify library added to `canvas_theme.libraries.yml`
2. ✅ Check filename matches component name
3. ✅ Clear cache: `ddev drush cr`
4. ✅ Check browser cache (hard refresh)

### Props Not Displaying Correctly
1. ✅ Verify object structure matches examples
2. ✅ Ensure required `term_reference` is provided
3. ✅ Check for typos in property names
4. ✅ Validate JSON structure in prop values

### Terms Not Linking
1. ✅ Verify `url` property is populated
2. ✅ Check `link_target` is set correctly
3. ✅ Test URL manually in browser
4. ✅ Check Drupal term routes are working

## Canvas Compatibility

This component follows Canvas SDC guidelines:
- ✅ Uses proper schema reference
- ✅ Has required props
- ✅ Uses object type props (no arrays of objects)
- ✅ Includes examples for all props
- ✅ Uses libraryOverrides for CSS
- ✅ Follows BEM naming convention
- ✅ Fully responsive
- ✅ No deprecated patterns

## Best Practices

1. **Always provide descriptions** - Help content editors understand each field
2. **Use consistent display style** - Choose one style per use case
3. **Test on mobile** - Verify layout on smaller screens
4. **Use semantic URLs** - Ensure term URLs are valid and SEO-friendly
5. **Provide fallback content** - Gracefully handle missing terms
6. **Keep descriptions short** - 1-2 sentences maximum
7. **Test with real data** - Use actual taxonomy terms when testing

## Version History

- **v1.0** (January 14, 2026) - Initial release
  - Support for up to 3 term references
  - 4 display styles (list, tags, links, cards)
  - Fully responsive design
  - Canvas-compatible schema

## Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all files are in the correct location
3. Review component.yml schema
4. Check Canvas sidebar for error messages
5. Review browser console for JavaScript errors

---

**Last Updated:** January 14, 2026  
**Status:** Stable  
**Drupal Canvas Compatibility:** ✅ Tested
