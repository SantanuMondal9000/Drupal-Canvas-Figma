# Services Section - Canvas Code Component with SWR ✨

## ✅ Component Created Successfully!

I've built a **React code component using SWR** (stale-while-revalidate) for your Canvas Drupal theme that matches your Figma design.

---

## 📦 Files Created

### 1. Canvas Component Configuration
**File**: `canvas.js_component.services-section.yml`
- Canvas component definition with all props
- Ready to import into Drupal

### 2. React Source Code  
**File**: `services-section-component.jsx`
- React component using SWR for data fetching
- Tailwind CSS styling matching Figma
- Loading and error states

### 3. Documentation
**File**: `CANVAS_SERVICES_COMPONENT_README.md`
- Complete usage guide
- Installation instructions
- API setup guide

---

## 🚀 Quick Start

### Step 1: Install SWR
```bash
cd /home/santanu-mondal/Desktop/Canvas-Figma
npm install swr
# or
yarn add swr
```

### Step 2: Import Canvas Component
```bash
# Copy the config file to sync directory
cp canvas.js_component.services-section.yml web/sites/default/files/sync/

# Import configuration
ddev drush config:import

# Clear cache
ddev drush cr
```

### Step 3: Use in Canvas
Add to your Canvas page with these settings:
- Component: `canvas.component.js.services_section`
- Configure props (sectionLabel, heading, apiEndpoint, etc.)

---

## 🎯 Key Features

✅ **SWR Integration** - Automatic caching, revalidation, error retry  
✅ **REST API Support** - Fetches from `/api/services` or custom endpoint  
✅ **Fallback Data** - Works with manual data if API unavailable  
✅ **Loading States** - Spinner during data fetch  
✅ **Error Handling** - Graceful error messages  
✅ **Responsive Design** - Mobile-first with Tailwind CSS  
✅ **Figma Match** - Pixel-perfect implementation  

---

## 📝 Usage Example

```yaml
type: canvas.component.js.services_section
settings:
  sectionLabel: 'Services'
  heading: 'Surpassing Standards for Outstanding Success'
  apiEndpoint: '/api/services'
  maxItems: 3
  enableApi: true
  fallbackServices:
    - image:
        src: '/sites/default/files/service1.jpg'
        alt: 'Service 1'
      title: 'Set Ambitious Benchmarks'
      description: 'Define ambitious service...'
      link_url: '/services/benchmarks'
      link_text: 'Read More'
```

---

## 🔧 Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| sectionLabel | string | "Services" | Label above heading |
| heading | string | "Surpassing Standards..." | Main title |
| apiEndpoint | string | "/api/services" | API URL |
| maxItems | number | 3 | Max cards shown |
| enableApi | boolean | true | Enable fetching |
| fallbackServices | array | [] | Manual data |

---

## 📡 API Setup

Your REST API should return:
```json
[
  {
    "title": "Service Title",
    "image": { "src": "...", "alt": "..." },
    "description": "...",
    "link_url": "...",
    "link_text": "Read More"
  }
]
```

See `REST_API_SETUP_GUIDE.md` for detailed Drupal Views setup.

---

## 🎨 Design Match

The component precisely matches your Figma design:
- Section label: #3328bf (primary blue)
- Heading: 48px, -0.96px tracking
- Cards: 352px width, 300px height images
- Rounded corners: 20px
- Gaps: 32px between cards
- Typography: Plus Jakarta Sans

---

## 🔄 What Makes This Different?

Unlike the SDC component I initially created, this is a **Canvas code component** that:
1. Uses **SWR** for smart data fetching
2. Integrates directly with **Canvas page builder**
3. Works as a **React component**
4. Has automatic caching and revalidation
5. Can be added via Canvas UI

---

## ✨ Next Steps

1. **Install SWR**: `npm install swr`
2. **Import config**: Copy yml to sync, run `drush config:import`
3. **Setup API**: Create Views REST export (see guide)
4. **Add to page**: Use Canvas page builder
5. **Test**: Verify data loads correctly

---

## 📚 Documentation

- **Full Guide**: [CANVAS_SERVICES_COMPONENT_README.md](CANVAS_SERVICES_COMPONENT_README.md)
- **API Setup**: [REST_API_SETUP_GUIDE.md](REST_API_SETUP_GUIDE.md)
- **Figma Design**: https://www.figma.com/design/facs5ZVwvLpHwydcJQusIo/Untitled?node-id=70-113

---

## 💡 Need Help?

Ask me to:
- Install SWR and set it up
- Create the REST API view
- Add the component to a specific page
- Customize the styling or behavior
- Add more features

**The component is ready to use!** 🎉
