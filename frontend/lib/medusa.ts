import { SHOW_LEVA, EUR_TO_BGN_RATE } from './currency-config';
import { getBackendUrl, getPublishableKey } from './api-config';

// Use dynamic URL detection based on how the user accesses the site
const MEDUSA_BACKEND_URL = getBackendUrl();
const PUBLISHABLE_KEY = getPublishableKey();

// Cache region data to reduce redundant API calls
let cachedRegionId: string | null = null;
let regionCacheTime = 0;
const REGION_CACHE_DURATION = 3600000; // 1 hour in milliseconds

async function getCachedRegionId(): Promise<string | null> {
  const now = Date.now();

  // Return cached value if still valid
  if (cachedRegionId && (now - regionCacheTime) < REGION_CACHE_DURATION) {
    return cachedRegionId;
  }

  // Fetch fresh region data
  try {
    const regionResponse = await fetch(`${MEDUSA_BACKEND_URL}/store/regions`, {
      headers: {
        'x-publishable-api-key': PUBLISHABLE_KEY,
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    } as RequestInit);

    if (regionResponse.ok) {
      const regionData = await regionResponse.json();
      cachedRegionId = regionData.regions?.[0]?.id || null;
      regionCacheTime = now;
      return cachedRegionId;
    }
  } catch (error) {
    console.error('Error fetching region:', error);
  }

  return null;
}

export interface Product {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  handle?: string;
  variants?: ProductVariant[];
  categories?: ProductCategory[];
}

export interface ProductVariant {
  id: string;
  title: string;
  calculated_price?: {
    calculated_amount: number;
    currency_code: string;
  };
  prices?: {
    amount: number;
    currency_code: string;
  }[];
  inventory_quantity?: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  handle: string;
  description?: string;
  parent_category_id?: string | null;
  category_children?: ProductCategory[];
  metadata?: Record<string, any>;
  is_active?: boolean;
  rank?: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  region: {
    currency_code: string;
  };
  subtotal?: number;
  total?: number;
  shipping_total?: number;
  tax_total?: number;
}

export interface CartItem {
  id: string;
  title: string;
  variant: ProductVariant;
  variant_id?: string;
  quantity: number;
  unit_price?: number;
  subtotal?: number;
  total?: number;
  thumbnail?: string;
  product_title?: string;
}

export async function getProducts(limit = 100, offset = 0) {
  try {
    // Get cached region ID
    const regionId = await getCachedRegionId();

    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/products?limit=${limit}&offset=${offset}&fields=*categories${regionId ? `&region_id=${regionId}` : ''}`,
      {
        headers: {
          'x-publishable-api-key': PUBLISHABLE_KEY,
        },
        next: { revalidate: 60 }, // Revalidate every 60 seconds
      } as RequestInit
    );

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data = await response.json();
    return data.products as Product[];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getProductByHandle(handle: string) {
  try {
    // Get cached region ID
    const regionId = await getCachedRegionId();

    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/products?handle=${handle}&fields=*categories${regionId ? `&region_id=${regionId}` : ''}`,
      {
        headers: {
          'x-publishable-api-key': PUBLISHABLE_KEY,
        },
        next: { revalidate: 60 },
      } as RequestInit
    );

    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }

    const data = await response.json();
    return data.products?.[0] as Product | null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function getCategories() {
  try {
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/product-categories`,
      {
        headers: {
          'x-publishable-api-key': PUBLISHABLE_KEY,
        },
        next: { revalidate: 3600 }, // Revalidate every hour
      } as RequestInit
    );

    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }

    const data = await response.json();
    const allCategories = data.product_categories as ProductCategory[];

    // Filter to only active categories and filter children recursively
    const filterActive = (categories: ProductCategory[]): ProductCategory[] => {
      return categories
        .filter(cat => {
          // Check if category has is_active field and it's false
          if (cat.is_active === false) {
            return false;
          }
          // Check metadata for is_active
          if (cat.metadata && typeof cat.metadata === 'object') {
            const metadata = cat.metadata as Record<string, any>;
            if (metadata.is_active === false) {
              return false;
            }
          }
          return true;
        })
        .map(cat => ({
          ...cat,
          category_children: cat.category_children ? filterActive(cat.category_children) : []
        }));
    };

    return filterActive(allCategories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export async function getProductsByCategory(categoryId: string, limit = 100) {
  try {
    // Get cached region ID
    const regionId = await getCachedRegionId();

    // Get the category to check if it has children
    const categories = await getCategories();
    const category = categories.find(cat => cat.id === categoryId);

    // If category has children, get products from all child categories too
    const categoryIds = [categoryId];
    if (category?.category_children && category.category_children.length > 0) {
      category.category_children.forEach(child => {
        categoryIds.push(child.id);
        // Also include grandchildren if they exist
        if (child.category_children && child.category_children.length > 0) {
          child.category_children.forEach(grandchild => {
            categoryIds.push(grandchild.id);
          });
        }
      });
    }

    // Build query string with all category IDs
    const categoryQueryString = categoryIds.map(id => `category_id[]=${id}`).join('&');

    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/products?${categoryQueryString}&limit=${limit}&fields=*categories${regionId ? `&region_id=${regionId}` : ''}`,
      {
        headers: {
          'x-publishable-api-key': PUBLISHABLE_KEY,
        },
        next: { revalidate: 60 },
      } as RequestInit
    );

    if (!response.ok) {
      throw new Error('Failed to fetch products by category');
    }

    const data = await response.json();
    return data.products as Product[];
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }
}

export async function createCart() {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-publishable-api-key': PUBLISHABLE_KEY,
      },
    } as RequestInit);

    if (!response.ok) {
      throw new Error('Failed to create cart');
    }

    const data = await response.json();
    return data.cart as Cart;
  } catch (error) {
    console.error('Error creating cart:', error);
    return null;
  }
}

export async function getCart(cartId: string) {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}`, {
      headers: {
        'x-publishable-api-key': PUBLISHABLE_KEY,
      },
      cache: 'no-store',
    } as RequestInit);

    if (!response.ok) {
      throw new Error('Failed to fetch cart');
    }

    const data = await response.json();
    return data.cart as Cart;
  } catch (error) {
    console.error('Error fetching cart:', error);
    return null;
  }
}

export async function addToCart(cartId: string, variantId: string, quantity: number) {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}/line-items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-publishable-api-key': PUBLISHABLE_KEY,
      },
      body: JSON.stringify({
        variant_id: variantId,
        quantity,
      }),
    } as RequestInit);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
      console.error('Failed to add item to cart:', {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
        cartId,
        variantId,
        quantity,
      });
      throw new Error(`Failed to add item to cart: ${errorData.message || response.statusText}`);
    }

    const data = await response.json();
    return data.cart as Cart;
  } catch (error) {
    console.error('Error adding to cart:', error);
    return null;
  }
}

export async function updateCartItem(cartId: string, lineItemId: string, quantity: number) {
  try {
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/carts/${cartId}/line-items/${lineItemId}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-publishable-api-key': PUBLISHABLE_KEY,
        },
        body: JSON.stringify({ quantity }),
      } as RequestInit
    );

    if (!response.ok) {
      throw new Error('Failed to update cart item');
    }

    const data = await response.json();
    return data.cart as Cart;
  } catch (error) {
    console.error('Error updating cart item:', error);
    return null;
  }
}

export async function removeFromCart(cartId: string, lineItemId: string) {
  try {
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/carts/${cartId}/line-items/${lineItemId}`,
      {
        method: 'DELETE',
        headers: {
          'x-publishable-api-key': PUBLISHABLE_KEY,
        },
      } as RequestInit
    );

    if (!response.ok) {
      throw new Error('Failed to remove item from cart');
    }

    const data = await response.json();
    return data.cart as Cart;
  } catch (error) {
    console.error('Error removing from cart:', error);
    return null;
  }
}

export async function searchProducts(query: string, limit = 10) {
  try {
    if (!query || query.trim().length < 2) {
      return [];
    }

    // Get cached region ID
    const regionId = await getCachedRegionId();

    // Search products by title using q parameter
    const response = await fetch(
      `${MEDUSA_BACKEND_URL}/store/products?q=${encodeURIComponent(query)}&limit=${limit}&fields=*categories${regionId ? `&region_id=${regionId}` : ''}`,
      {
        headers: {
          'x-publishable-api-key': PUBLISHABLE_KEY,
        },
        cache: 'no-store', // Always get fresh search results
      } as RequestInit
    );

    if (!response.ok) {
      throw new Error('Failed to search products');
    }

    const data = await response.json();
    return data.products as Product[];
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
}

export function formatPrice(amount: number, currencyCode: string) {
  // MedusaJS v2 returns prices in main currency unit, not cents
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode.toUpperCase(),
  }).format(amount);
}

export function formatDualPrice(amount: number, currencyCode: string): { euro: string; leva: string | null } {
  // MedusaJS v2 returns prices in main currency unit, not cents
  const euroPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);

  if (!SHOW_LEVA) {
    return { euro: euroPrice, leva: null };
  }

  const levaAmount = amount * EUR_TO_BGN_RATE;
  const levaPrice = new Intl.NumberFormat('bg-BG', {
    style: 'currency',
    currency: 'BGN',
  }).format(levaAmount);

  return { euro: euroPrice, leva: levaPrice };
}
