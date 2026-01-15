# Sample REST API View Configuration for Services
# This is a guide to help you create a REST Export view in Drupal

## Quick Setup via Drush (if you have drush)

### 1. Create Service Content Type
drush generate content-type

# Follow prompts:
# Label: Service
# Machine name: service

### 2. Add Fields to Service Content Type
drush generate field

# Add these fields:
# - field_image (Image)
# - field_description (Text - Long)  
# - field_link (Link)

### 3. Create REST Export View
# Go to: /admin/structure/views/add

## Manual Setup via UI

### Create Service Content Type:
1. Navigate to: Structure → Content types → Add content type
2. Name: Service
3. Machine name: service
4. Save and manage fields

### Add Fields:
1. **Image Field**
   - Label: Image
   - Field type: Image
   - Machine name: field_image
   - Required: Yes
   - Allowed file extensions: png jpg jpeg
   - Maximum upload size: 5 MB
   - Maximum image resolution: 1920x1080

2. **Description Field**
   - Label: Description
   - Field type: Text (formatted, long)
   - Machine name: field_description
   - Required: Yes

3. **Link Field**
   - Label: Link
   - Field type: Link
   - Machine name: field_link
   - Required: No

### Create REST Export View:
1. Navigate to: Structure → Views → Add view
2. View settings:
   - View name: Services API
   - Machine name: services_api
   - Show: Content of type Service
   - Display format: Unformatted list of Fields

3. Add REST Export Display:
   - Click "Add" button and select "REST export"
   - Path: /api/services
   - Access: Permission - View published content (or customize)

4. Configure Format:
   - Format: Serializer
   - Settings: JSON
   - Select "Show: Fields"

5. Add Fields:
   - Content: Title
   - Content: Image (field_image)
   - Content: Description (field_description)  
   - Content: Link (field_link)
   - Content: Path (for URL)

6. Field Settings:
   - For each field, configure formatter:
     - Image: Image URL
     - Link: URL only (or both)
   
7. Pager Settings:
   - Items to display: 10 (or as needed)
   - Use pager: Display all items

8. Filter Criteria:
   - Published: Yes
   - Content type: Service

9. Sort Criteria:
   - Content: Post date (desc)

10. Save the view

### Enable REST Module:
```bash
drush pm:enable rest
drush pm:enable serialization
drush pm:enable hal
drush cr
```

## Test Your API

### Using cURL:
```bash
curl -X GET "http://your-site.com/api/services" \
  -H "Accept: application/json"
```

### Using Browser:
Navigate to: `http://your-site.com/api/services`

### Expected Response Format:
```json
[
  {
    "title": "Set Ambitious Benchmarks",
    "field_image": {
      "url": "/sites/default/files/2024-01/service1.jpg",
      "alt": "Service 1",
      "width": 352,
      "height": 300
    },
    "field_description": "Define ambitious service that challenge your team...",
    "field_link": {
      "uri": "/services/benchmarks",
      "title": "Read More",
      "url": "/services/benchmarks"
    },
    "path": "/node/123"
  }
]
```

## Quick Test Data

Create some test service nodes:

### Service 1:
- Title: Set Ambitious Benchmarks
- Description: Define ambitious service that challenge your team to strive for benchmarks should be both to aim higher and constantly improve.
- Link: /services/benchmarks
- Image: Upload an image

### Service 2:
- Title: Foster a Culture of Innovation
- Description: Encourage a culture where innovation and is a empower your team to think creatively and explore new ways to deliver value customers.
- Link: /services/innovation
- Image: Upload an image

### Service 3:
- Title: Embrace Proactive Service
- Description: Anticipate customer needs before Proactive is service involves staying offering solutions and assistance before customers need them.
- Link: /services/proactive
- Image: Upload an image

## Troubleshooting

### CORS Issues:
If you get CORS errors, add to settings.php:

```php
// Enable CORS for REST API
if (PHP_SAPI !== 'cli') {
  header('Access-Control-Allow-Origin: *');
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type, Authorization');
}
```

### Permission Issues:
Ensure anonymous users have permission to:
- View published content
- Access GET on services_api REST resource

Navigate to: People → Permissions

### Cache Issues:
```bash
drush cr
# or
ddev drush cr
```

## Component Integration

Once your API is set up, use it in your component:

```twig
{% include 'canvas_theme:services-section' with {
  section_label: 'Services',
  heading: 'Surpassing Standards for Outstanding Success',
  enable_api: true,
  api_endpoint: '/api/services',
  max_items: 3
} %}
```
