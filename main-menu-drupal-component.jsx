import { useEffect, useState } from "react";

/**
 * Main Menu Component - Drupal Integration
 * Fetches and displays the Drupal main menu with proper styling from Figma design
 */
const Component = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    async function fetchMenu() {
      try {
        // Fetch menu items from Drupal JSON:API
        const response = await fetch(
          "/jsonapi/menu_link_content/menu_link_content?filter[menu_name]=main&filter[enabled]=1&sort=weight&include=parent"
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch menu: ${response.status}`);
        }

        const data = await response.json();
        const tree = buildMenuTree(data.data);
        setMenuItems(tree);
      } catch (err) {
        console.error("Menu fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, []);

  /**
   * Build hierarchical menu tree from flat JSON:API response
   */
  function buildMenuTree(items) {
    const itemMap = {};
    const rootItems = [];

    // Create map of all items
    items.forEach((item) => {
      const menuItem = {
        id: item.id,
        title: item.attributes.title,
        url: item.attributes.link?.uri
          ? item.attributes.link.uri.replace("internal:", "").replace("entity:", "/node/")
          : "#",
        weight: item.attributes.weight || 0,
        enabled: item.attributes.enabled,
        parent: item.attributes.parent || null,
        children: [],
      };
      itemMap[item.id] = menuItem;
    });

    // Build tree structure
    Object.values(itemMap).forEach((item) => {
      if (item.parent && itemMap[item.parent]) {
        itemMap[item.parent].children.push(item);
      } else if (!item.parent || item.parent === "" || item.parent === "menu_link_content:") {
        rootItems.push(item);
      }
    });

    // Sort by weight
    rootItems.sort((a, b) => a.weight - b.weight);
    Object.values(itemMap).forEach((item) => {
      item.children.sort((a, b) => a.weight - b.weight);
    });

    return rootItems;
  }

  if (loading) {
    return (
      <nav className="main-menu" style={{ padding: "24px 160px" }}>
        <div style={{ color: "#808080" }}>Loading menu...</div>
      </nav>
    );
  }

  if (error) {
    return (
      <nav className="main-menu" style={{ padding: "24px 160px" }}>
        <div style={{ color: "#ff0000" }}>Error loading menu: {error}</div>
      </nav>
    );
  }

  return (
    <nav className="main-menu" data-component="main-menu">
      <div className="main-menu__container">
        {/* Logo */}
        <div className="main-menu__logo">
          <a href="/" className="main-menu__logo-link">
            <img
              src="/themes/custom/canvas_theme/logo.svg"
              alt="WebSprout"
              className="main-menu__logo-image"
              width="117"
              height="32"
            />
          </a>
        </div>

        {/* Navigation Links */}
        <div className="main-menu__links">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`main-menu__link-container ${
                activeDropdown === item.id ? "main-menu__link-container--active" : ""
              }`}
              onMouseEnter={() => item.children.length > 0 && setActiveDropdown(item.id)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a href={item.url} className="main-menu__link">
                <span className="main-menu__link-text">{item.title}</span>
                {item.children.length > 0 && (
                  <span className="main-menu__link-icon">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M5 7.5L10 12.5L15 7.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </a>

              {/* Dropdown for children */}
              {item.children.length > 0 && (
                <div
                  className={`main-menu__dropdown ${
                    activeDropdown === item.id ? "main-menu__dropdown--visible" : ""
                  }`}
                >
                  {item.children.map((child) => (
                    <a key={child.id} href={child.url} className="main-menu__dropdown-item">
                      {child.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Component;
