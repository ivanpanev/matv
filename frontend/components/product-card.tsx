'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Product } from '@/lib/medusa';
import DualPrice from './dual-price';
import ProductImage from './product-image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations('product');
  const variant = product.variants?.[0];
  const price = variant?.calculated_price || variant?.prices?.[0];

  return (
    <Link href={`/product/${product.handle}`} className="group h-full block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="relative aspect-square bg-gray-100">
          <ProductImage
            src={product.thumbnail || '/placeholder-product.png'}
            alt={product.title}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-grow">
            {product.description || '\u00A0'}
          </p>
          {price && (
            <div className="flex items-center justify-between mt-auto">
              <DualPrice
                amount={'calculated_amount' in price ? price.calculated_amount : price.amount}
                currencyCode={price.currency_code}
                className="text-lg font-bold text-primary"
              />
              <span className="text-sm text-gray-500">
                {product.variants?.length} {product.variants?.length === 1 ? t('variant') : t('variants')}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
