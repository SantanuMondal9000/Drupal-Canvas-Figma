# Services Section Component - Usage Guide

## Overview
The Services Section component is a dynamic, responsive component that displays service offerings in a card-based layout. It matches the Figma design and can fetch data from a REST API or use manually provided data.

## Component Location
`web/themes/custom/canvas_theme/components/services-section/`

## Features
- ✅ Matches Figma design exactly
- ✅ REST API integration for dynamic content
- ✅ Fallback to manual data entry
- ✅ Fully responsive design
- ✅ Loading and error states
- ✅ Accessible markup
- ✅ SEO-friendly

## Files Created
1. `services-section.component.yml` - Component metadata and props schema
2. `services-section.twig` - Twig template
3. `services-section.css` - Styles matching Figma design
4. `services-section.js` - JavaScript for API integration
5. `services-section.libraries.yml` - Drupal library definition

---

## Usage Examples

### Example 1: Using with REST API (Dynamic Data)

```twig
{% include 'canvas_theme:services-section' with {
  section_label: 'Services',
  heading: 'Surpassing Standards for Outstanding Success',
  enable_api: true,
  api_endpoint: '/api/services',
  max_items: 3
} %}
```

### Example 2: Using with Manual Data

```twig
{% include 'canvas_theme:services-section' with {
  section_label: 'Services',
  heading: 'Surpassing Standards for Outstanding Success',
  services: [
    {
      image: {
        src: '/sites/default/files/service1.jpg',
        alt: 'Set Ambitious Benchmarks',
        width: 352,
        height: 300
      },
      title: 'Set Ambitious Benchmarks',
      description: 'Define ambitious service that challenge your team to strive for benchmarks should be both to aim higher and constantly improve.',
      link_text: 'Read More',
      link_url: '/services/benchmarks'
    },
    {
      image: {
        src: '/sites/default/files/service2.jpg',
        alt: 'Foster Innovation',
        width: 352,
        height: 300
      },
      title: 'Foster a Culture of Innovation',
      description: 'Encourage a culture where innovation and is a empower your team to think creatively and explore new ways to deliver value customers.',
      link_text: 'Read More',
      link_url: '/services/innovation'
    },
    {
      image: {
        src: '/sites/default/files/service3.jpg',
        alt: 'Proactive Service',
        width: 352,
        height: 300
      },
      title: 'Embrace Proactive Service',
      description: 'Anticipate customer needs before Proactive is service involves staying offering solutions and assistance before customers need them.',
      link_text: 'Read More',
      link_url: '/services/proactive'
    }
  ]
} %}
```

### Example 3: In a Page Template

```twig
{# page.html.twig or similar #}
<div class="layout-content">
  {{ content }}
  
  {# Add Services Section #}
  {% include 'canvas_theme:services-section' with {
    section_label: 'Our Services',
    heading: 'Excellence in Every Service',
    enable_api: true,
    api_endpoint: '/rest/services',
    max_items: 6
  } %}
</div>
```

---

## REST API Setup

### Step 1: Create a Services Content Type

1. Go to **Structure** → **Content types** → **Add content type**
2. Name: `Service`
3. Machine name: `service`
4. Add fields:
   - `field_image` (Image)
   - `field_description` (Text - Long)
   - `field_link` (Link)

### Step 2: Create a View with REST Export

1. Go to **Structure** → **Views** → **Add view**
2. View name: `Services API`
3. Show: `Content` of type `Service`
4. Create a REST Export display:
   - Path: `/api/services`
   - Format: `JSON`
   - Fields to include:
     - Title
     - field_image
     - field_description
     - field_link

### Step 3: Configure REST Export Format

1. Format: Serializer (JSON)
2. Settings:
   - Include all fields
   - Use field names as keys

### Expected API Response Format

```json
[
  {
    "title": "Set Ambitious Benchmarks",
    "field_image": {
      "src": "/sites/default/files/2024-01/service1.jpg",
      "alt": "Service Image",
      "url": "/sites/default/files/2024-01/service1.jpg",
      "width": 352,
      "height": 300
    },
    "field_description": "Define ambitious service that challenge your team...",
    "field_link": "/services/benchmarks"
  },
  {
    "title": "Foster a Culture of Innovation",
    "field_image": {
      "src": "/sites/default/files/2024-01/service2.jpg",
      "alt": "Service Image",
      "url": "/sites/default/files/2024-01/service2.jpg",
      "width": 352,
      "height": 300
    },
    "field_description": "Encourage a culture where innovation...",
    "field_link": "/services/innovation"
  }
]
```

---

## Component Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `section_label` | string | No | "Services" | Small label above heading |
| `heading` | string | No | "Surpassing Standards..." | Main heading text |
| `api_endpoint` | string | No | - | REST API endpoint URL |
| `enable_api` | boolean | No | false | Enable API fetching |
| `services` | array | No | [] | Manual services data |
| `max_items` | number | No | 3 | Max cards to display |

---

## Customizing the JavaScript

If your REST API returns data in a different format, edit the `createServiceCard()` function in `services-section.js`:

```javascript
function createServiceCard(service) {
  // Map your custom API fields here
  const image = service.your_image_field || {};
  const title = service.your_title_field || '';
  const description = service.your_description_field || '';
  const linkUrl = service.your_link_field || '#';
  
  // Rest of the function...
}
```

---

## Styling Customization

The component uses CSS custom properties for easy theming. You can override these in your theme:

```css
.services-section {
  --primary-color: #3328bf;
  --title-color: #0d0d0d;
  --description-color: #808080;
  --link-color: #616161;
}
```

---

## Responsive Breakpoints

- **Desktop**: 1200px+ (3 columns)
- **Tablet**: 768px - 1199px (2 columns)
- **Mobile**: < 768px (1 column)

---

## Accessibility Features

- Semantic HTML5 elements
- Proper heading hierarchy
- Alt text for images
- Keyboard navigation support
- ARIA labels where needed
- Focus states for links

---

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Testing Checklist

- [ ] Component renders without errors
- [ ] API endpoint returns data correctly
- [ ] Loading state displays during fetch
- [ ] Error state displays on API failure
- [ ] Manual data works as fallback
- [ ] Images load properly
- [ ] Links are clickable
- [ ] Responsive design works on all devices
- [ ] No console errors
- [ ] Accessibility tested

---

## Troubleshooting

### API Not Loading

1. Check browser console for errors
2. Verify API endpoint URL is correct
3. Check CORS settings on your API
4. Ensure `enable_api: true` is set

### Images Not Displaying

1. Verify image URLs are absolute paths
2. Check file permissions
3. Ensure images exist at specified paths

### Styling Issues

1. Clear Drupal cache: `drush cr`
2. Check if library is attached
3. Verify CSS file path in libraries.yml

---

## Cache Clear

After installing or updating the component:

```bash
drush cr
# or
ddev drush cr
```

---

## Support

For issues or questions, refer to:
- Figma design: [View Design](https://www.figma.com/design/facs5ZVwvLpHwydcJQusIo/Untitled?node-id=70-113)
- Component files: `web/themes/custom/canvas_theme/components/services-section/`
