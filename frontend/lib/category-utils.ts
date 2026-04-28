import { ProductCategory } from './medusa';

/**
 * Builds a hierarchical category tree from a flat list of categories
 * @param categories - Flat array of categories from Medusa
 * @returns Array of top-level categories with nested children
 */
export function buildCategoryTree(categories: ProductCategory[]): ProductCategory[] {
  if (!categories || categories.length === 0) {
    return [];
  }

  // Create a map for quick lookups
  const categoryMap = new Map<string, ProductCategory>();
  categories.forEach(cat => {
    categoryMap.set(cat.id, { ...cat, category_children: [] });
  });

  // Separate top-level categories and organize children
  const topLevel: ProductCategory[] = [];

  categories.forEach(cat => {
    const category = categoryMap.get(cat.id);
    if (!category) return;

    if (!cat.parent_category_id) {
      // Top-level category
      topLevel.push(category);
    } else {
      // Child category - add to parent's children array
      const parent = categoryMap.get(cat.parent_category_id);
      if (parent) {
        if (!parent.category_children) {
          parent.category_children = [];
        }
        parent.category_children.push(category);
      } else {
        // Parent not found, treat as top-level
        topLevel.push(category);
      }
    }
  });

  return topLevel;
}

/**
 * Flattens a category tree back to a flat array
 * Useful for searching across all categories
 * @param tree - Hierarchical category tree
 * @returns Flat array of all categories
 */
export function flattenCategoryTree(tree: ProductCategory[]): ProductCategory[] {
  const flattened: ProductCategory[] = [];

  function flatten(categories: ProductCategory[]) {
    categories.forEach(cat => {
      flattened.push(cat);
      if (cat.category_children && cat.category_children.length > 0) {
        flatten(cat.category_children);
      }
    });
  }

  flatten(tree);
  return flattened;
}

/**
 * Finds a category by handle in a category tree
 * @param tree - Hierarchical category tree
 * @param handle - Category handle to find
 * @returns Category if found, undefined otherwise
 */
export function findCategoryByHandle(
  tree: ProductCategory[],
  handle: string
): ProductCategory | undefined {
  for (const category of tree) {
    if (category.handle === handle) {
      return category;
    }
    if (category.category_children && category.category_children.length > 0) {
      const found = findCategoryByHandle(category.category_children, handle);
      if (found) return found;
    }
  }
  return undefined;
}
