'use client';

import { useEffect } from 'react';
import { Product } from '@/lib/medusa';
import { useRecentlyViewed } from '@/lib/hooks/use-recently-viewed';

interface ProductPageClientProps {
  product: Product;
  children: React.ReactNode;
}

export default function ProductPageClient({ product, children }: ProductPageClientProps) {
  const { addProduct } = useRecentlyViewed();

  useEffect(() => {
    // Add product to recently viewed when page loads
    addProduct(product);
  }, [product.id, addProduct, product]);

  return <>{children}</>;
}
