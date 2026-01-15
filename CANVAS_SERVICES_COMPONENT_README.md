# Services Section - Canvas Code Component with SWR

## Overview
React code component for Canvas that fetches and displays services using SWR (stale-while-revalidate) for efficient data fetching.

## Features
- ✅ Uses SWR for data fetching
- ✅ Automatic revalidation and caching
- ✅ Loading and error states
- ✅ Fallback to manual data
- ✅ Matches Figma design exactly
- ✅ Fully responsive with Tailwind CSS

## Files Created
1. `canvas.js_component.services-section.yml` - Canvas component configuration
2. `services-section-component.jsx` - React source code with SWR

## Installation

### Step 1: Install SWR dependency

```bash
npm install swr
# or
yarn add swr
# or
pnpm add swr
```

### Step 2: Import the Canvas component configuration

Place `canvas.js_component.services-section.yml` in:
```
web/sites/default/files/sync/canvas.js_component.services-section.yml
```

Then import the configuration:
```bash
ddev drush config:import
# or
drush config:import
```

### Step 3: Clear cache

```bash
ddev drush cr
```

## Usage in Canvas

### Example 1: With REST API (using SWR)

```yaml
type: canvas.component.js.services_section
uuid: your-uuid-here
settings:
  sectionLabel: 'Services'
  heading: 'Surpassing Standards for Outstanding Success'
  apiEndpoint: '/api/services'
  maxItems: 3
  enableApi: true
  fallbackServices: []
```

### Example 2: With Fallback Data

```yaml
type: canvas.component.js.services_section
uuid: your-uuid-here
settings:
  sectionLabel: 'Our Services'
  heading: 'Excellence in Every Service'
  apiEndpoint: '/api/services'
  maxItems: 3
  enableApi: true
  fallbackServices:
    - image:
        src: '/sites/default/files/service1.jpg'
        alt: 'Set Ambitious Benchmarks'
      title: 'Set Ambitious Benchmarks'
      description: 'Define ambitious service that challenge your team to strive for benchmarks should be both to aim higher and constantly improve.'
      link_url: '/services/benchmarks'
      link_text: 'Read More'
    - image:
        src: '/sites/default/files/service2.jpg'
        alt: 'Foster Innovation'
      title: 'Foster a Culture of Innovation'
      description: 'Encourage a culture where innovation and is a empower your team to think creatively and explore new ways to deliver value customers.'
      link_url: '/services/innovation'
      link_text: 'Read More'
    - image:
        src: '/sites/default/files/service3.jpg'
        alt: 'Proactive Service'
      title: 'Embrace Proactive Service'
      description: 'Anticipate customer needs before Proactive is service involves staying offering solutions and assistance before customers need them.'
      link_url: '/services/proactive'
      link_text: 'Read More'
```

### Example 3: Manual Data Only (No API)

```yaml
type: canvas.component.js.services_section
uuid: your-uuid-here
settings:
  sectionLabel: 'Services'
  heading: 'Surpassing Standards for Outstanding Success'
  enableApi: false
  fallbackServices:
    - image:
        src: '/sites/default/files/service1.jpg'
        alt: 'Service 1'
      title: 'Set Ambitious Benchmarks'
      description: 'Define ambitious service that challenge your team...'
      link_url: '/services/benchmarks'
      link_text: 'Read More'
```

## Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `sectionLabel` | string | "Services" | Small label above heading |
| `heading` | string | "Surpassing Standards..." | Main heading |
| `apiEndpoint` | string | "/api/services" | REST API endpoint |
| `maxItems` | number | 3 | Max cards to display |
| `enableApi` | boolean | true | Enable API fetching |
| `fallbackServices` | array | [] | Fallback/manual data |

## SWR Configuration

The component uses these SWR options:
- `revalidateOnFocus: false` - Don't refetch on window focus
- `revalidateOnReconnect: false` - Don't refetch on reconnect
- `shouldRetryOnError: false` - Don't retry failed requests

You can modify these in the component source if needed.

## API Response Format

Your REST API should return data in one of these formats:

### Format 1: Direct Array
```json
[
  {
    "title": "Service Title",
    "image": {
      "src": "/path/to/image.jpg",
      "alt": "Alt text"
    },
    "description": "Service description",
    "link_url": "/services/link",
    "link_text": "Read More"
  }
]
```

### Format 2: Drupal Views Format
```json
{
  "rows": [
    {
      "title": "Service Title",
      "field_image": {
        "url": "/path/to/image.jpg",
        "alt": "Alt text"
      },
      "field_description": "Service description",
      "field_link": "/services/link"
    }
  ]
}
```

### Format 3: Data Wrapper
```json
{
  "data": [
    {
      "title": "Service Title",
      "image": {...},
      "description": "...",
      "link_url": "..."
    }
  ]
}
```

## REST API Setup

See [REST_API_SETUP_GUIDE.md](REST_API_SETUP_GUIDE.md) for detailed instructions on setting up your Drupal REST API view.

## Responsive Design

Built with Tailwind CSS, fully responsive:
- **Desktop** (1440px+): 3 columns
- **Tablet** (768px-1439px): 2 columns  
- **Mobile** (<768px): 1 column

## Customization

### Modify Styling

Edit the Tailwind classes in the component:
```jsx
// Example: Change primary color
className="text-[#3328bf]" // Change to your color
```

### Modify API Mapping

If your API returns different field names, update the mapping:
```jsx
const image = service.your_image_field || {};
const title = service.your_title_field || '';
// etc...
```

## Troubleshooting

### SWR Not Found Error
```bash
npm install swr
```

### Component Not Showing
1. Check console for errors
2. Verify API endpoint is correct
3. Clear Drupal cache: `ddev drush cr`
4. Check if fallbackServices has data

### CORS Issues
Add CORS headers to your Drupal API endpoint.

### Images Not Loading
Ensure image paths are absolute URLs.

## Performance

SWR provides:
- **Caching**: Automatic response caching
- **Revalidation**: Smart background updates
- **Deduplication**: Prevents duplicate requests
- **Error Retry**: Optional automatic retries
- **Optimistic UI**: Can show stale data while fetching

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Next Steps

1. ✅ Install SWR: `npm install swr`
2. ✅ Import Canvas component config
3. ✅ Set up REST API endpoint
4. ✅ Add component to Canvas page
5. ✅ Test and customize

## Support

- Component file: `canvas.js_component.services-section.yml`
- Source code: `services-section-component.jsx`
- Figma design: https://www.figma.com/design/facs5ZVwvLpHwydcJQusIo/Untitled?node-id=70-113
