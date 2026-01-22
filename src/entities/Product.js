import { products } from "@/data/product";

export class Product {
  /**
   * Get all products, optionally sorted
   * @param {string} sortBy - Sort field with optional "-" prefix for descending (e.g., "-created_date", "name")
   * @returns {Promise<Array>} Array of products
   */
  static async list(sortBy = null) {
    let result = [...products];

    if (sortBy) {
      const isDescending = sortBy.startsWith("-");
      const field = isDescending ? sortBy.substring(1) : sortBy;

      result.sort((a, b) => {
        const aValue = a[field];
        const bValue = b[field];

        if (aValue < bValue) return isDescending ? 1 : -1;
        if (aValue > bValue) return isDescending ? -1 : 1;
        return 0;
      });
    }

    return result;
  }

  /**
   * Filter products by criteria
   * @param {Object} filters - Filter criteria (e.g., { category: "lipstick" })
   * @param {string} sortBy - Sort field with optional "-" prefix for descending
   * @returns {Promise<Array>} Array of filtered products
   */
  static async filter(filters, sortBy = null) {
    let result = [...products];

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      result = result.filter((product) => {
        const productValue = product[key];
        if (Array.isArray(value)) {
          return value.includes(productValue);
        }
        return productValue === value;
      });
    });

    // Apply sorting
    if (sortBy) {
      const isDescending = sortBy.startsWith("-");
      const field = isDescending ? sortBy.substring(1) : sortBy;

      result.sort((a, b) => {
        const aValue = a[field];
        const bValue = b[field];

        if (aValue < bValue) return isDescending ? 1 : -1;
        if (aValue > bValue) return isDescending ? -1 : 1;
        return 0;
      });
    }

    return result;
  }

  /**
   * Get a product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object|null>} Product object or null if not found
   */
  static async getById(id) {
    return products.find((product) => product.id === id) || null;
  }

  /**
   * Create a new product
   * @param {Object} productData - Product data
   * @returns {Promise<Object>} Created product
   */
  static async create(productData) {
    const newProduct = {
      id: Math.max(...products.map((p) => p.id), 0) + 1,
      ...productData,
      created_date: new Date().toISOString(),
    };
    products.push(newProduct);
    return newProduct;
  }

  /**
   * Update a product
   * @param {number} id - Product ID
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object|null>} Updated product or null if not found
   */
  static async update(id, updates) {
    const product = products.find((p) => p.id === id);
    if (!product) return null;

    Object.assign(product, updates);
    return product;
  }

  /**
   * Delete a product
   * @param {number} id - Product ID
   * @returns {Promise<boolean>} True if deleted, false if not found
   */
  static async delete(id) {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return false;

    products.splice(index, 1);
    return true;
  }
}
