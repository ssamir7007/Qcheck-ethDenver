const DEMO_STORAGE_KEY = "qcheck_demo_products";

export function getDemoProduct(productId) {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!stored) return null;
    const products = JSON.parse(stored);
    return products[String(productId)] || null;
  } catch {
    return null;
  }
}

export function saveDemoProduct(product) {
  if (typeof window === "undefined") return;
  try {
    const stored = localStorage.getItem(DEMO_STORAGE_KEY);
    const products = stored ? JSON.parse(stored) : {};
    products[String(product.productId)] = {
      productName: product.productName,
      batchNumber: product.batchNumber,
      manufacturer: product.manufacturer,
      manufacturingDate: product.manufacturingDate,
      expirationDate: product.expirationDate,
      Temperature: product.Temperature,
    };
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(products));
  } catch (e) {
    console.error("Failed to save demo product", e);
  }
}
