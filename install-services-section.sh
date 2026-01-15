#!/bin/bash

# Services Section Component Installation Script
# This script helps set up the Services Section component in Canvas Theme

echo "=========================================="
echo "Services Section Component Setup"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -d "web/themes/custom/canvas_theme" ]; then
    echo -e "${YELLOW}Warning: canvas_theme directory not found.${NC}"
    echo "Please run this script from your Drupal root directory."
    exit 1
fi

echo -e "${BLUE}Component files location:${NC}"
echo "web/themes/custom/canvas_theme/components/services-section/"
echo ""

# Check if component files exist
if [ -f "web/themes/custom/canvas_theme/components/services-section/services-section.component.yml" ]; then
    echo -e "${GREEN}✓ Component files found${NC}"
else
    echo -e "${YELLOW}✗ Component files not found${NC}"
    echo "Please ensure all component files are in place."
    exit 1
fi

echo ""
echo -e "${BLUE}Step 1: Clearing Drupal cache...${NC}"
if command -v drush &> /dev/null; then
    drush cr
    echo -e "${GREEN}✓ Cache cleared${NC}"
elif command -v ddev &> /dev/null; then
    ddev drush cr
    echo -e "${GREEN}✓ Cache cleared (via ddev)${NC}"
else
    echo -e "${YELLOW}⚠ drush not found. Please clear cache manually.${NC}"
fi

echo ""
echo -e "${BLUE}Step 2: Component is ready to use!${NC}"
echo ""
echo "Usage examples:"
echo ""
echo "1. With REST API (dynamic data):"
echo "   {% include 'canvas_theme:services-section' with {"
echo "     section_label: 'Services',"
echo "     heading: 'Surpassing Standards for Outstanding Success',"
echo "     enable_api: true,"
echo "     api_endpoint: '/api/services',"
echo "     max_items: 3"
echo "   } %}"
echo ""
echo "2. With manual data:"
echo "   See SERVICES_SECTION_USAGE.md for detailed examples"
echo ""
echo -e "${GREEN}=========================================="
echo "Installation Complete!"
echo "==========================================${NC}"
echo ""
echo "Next steps:"
echo "1. Set up your REST API endpoint (see SERVICES_SECTION_USAGE.md)"
echo "2. Add the component to your templates"
echo "3. Test the component"
echo ""
echo "For detailed documentation, see: SERVICES_SECTION_USAGE.md"
