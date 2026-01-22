/**
 * Convert page names to their corresponding routes
 * @param {string} pageName - The name of the page (e.g., "Products", "Contact", "Home")
 * @returns {string} The route path for the page
 */
export function createPageUrl(pageName) {
  const pageRoutes = {
    Home: "/",
    Products: "/products",
    Contact: "/contact",
    Cart: "/cart",
    AdminProduct: "/admin/product",
    ProductDetail: "/product/:id",
  };

  return pageRoutes[pageName] || "/";
}
