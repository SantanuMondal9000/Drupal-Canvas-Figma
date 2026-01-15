#!/bin/bash

# Quick setup script for the Pricing Table Component
# Run this in your Drupal root directory

set -e

echo "🎨 Installing Pricing Table Component..."

# Check if we're in a Drupal root
if [ ! -f "composer.json" ]; then
  echo "❌ Error: composer.json not found. Run this script from the Drupal root directory."
  exit 1
fi

# Check if theme directory exists
THEME_DIR="web/themes/custom/canvas_theme"

if [ -d "$THEME_DIR" ]; then
  echo "✅ Theme directory found: $THEME_DIR"
else
  echo "❌ Theme directory not found: $THEME_DIR"
  exit 1
fi

# Enable the theme
echo "📦 Enabling canvas_theme..."
if command -v ddev &> /dev/null; then
  echo "   Using DDEV..."
  ddev drush theme:enable canvas_theme
  ddev drush config:set system.theme default canvas_theme
  ddev drush cache:rebuild
  echo "✅ Theme enabled successfully (DDEV)"
else
  echo "   Using local Drush..."
  vendor/bin/drush theme:enable canvas_theme
  vendor/bin/drush config:set system.theme default canvas_theme
  vendor/bin/drush cache:rebuild
  echo "✅ Theme enabled successfully"
fi

# Show info
echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Open the demo: open $THEME_DIR/demo.html"
echo "2. Read the documentation: cat $THEME_DIR/README.md"
echo "3. Use in your Twig templates: {% include 'components/pricing-table/pricing-table.twig' with {...} %}"
echo ""
echo "For more info, see: PRICING_TABLE_IMPLEMENTATION.md"
