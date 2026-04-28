'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRecentlyViewed } from '@/lib/hooks/use-recently-viewed';
import ProductImage from './product-image';
import DualPrice from './dual-price';

interface RecentlyViewedProps {
  showPriceFilter?: boolean;
}

export default function RecentlyViewed({ showPriceFilter = false }: RecentlyViewedProps) {
  const { recentlyViewed } = useRecentlyViewed();
  const [priceRange, setPriceRange] = useState<[number, number]>([1, 3000]);

  // Filter products by price range (only if filter is enabled)
  const filteredProducts = useMemo(() => {
    if (!showPriceFilter) return recentlyViewed;

    return recentlyViewed.filter(product => {
      const variant = product.variants?.[0];
      const price = variant?.calculated_price || variant?.prices?.[0];
      if (!price) return true;

      const amount = 'calculated_amount' in price ? price.calculated_amount : price.amount;
      return amount >= priceRange[0] && amount <= priceRange[1];
    });
  }, [recentlyViewed, priceRange, showPriceFilter]);

  if (recentlyViewed.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Наскоро разгледани</h3>

      {/* Price Filter */}
      {showPriceFilter && (
        <div className="mb-6 pb-4 border-b border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-4">Филтър по цена</h4>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="text-xs text-gray-600 block mb-1">Min (€)</label>
                <input
                  type="number"
                  min={1}
                  max={3000}
                  value={priceRange[0]}
                  onChange={(e) => {
                    const val = Math.max(1, Math.min(3000, Number(e.target.value)));
                    if (val < priceRange[1]) {
                      setPriceRange([val, priceRange[1]]);
                    }
                  }}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-gray-600 block mb-1">Max (€)</label>
                <input
                  type="number"
                  min={1}
                  max={3000}
                  value={priceRange[1]}
                  onChange={(e) => {
                    const val = Math.max(1, Math.min(3000, Number(e.target.value)));
                    if (val > priceRange[0]) {
                      setPriceRange([priceRange[0], val]);
                    }
                  }}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-primary focus:border-primary"
                />
              </div>
            </div>

            <div className="relative h-8">
              <div className="absolute top-3 w-full h-2 bg-gray-200 rounded-lg">
                <div
                  className="absolute h-2 bg-primary rounded-lg"
                  style={{
                    left: `${((priceRange[0] - 1) / (3000 - 1)) * 100}%`,
                    right: `${100 - ((priceRange[1] - 1) / (3000 - 1)) * 100}%`
                  }}
                />
              </div>
              <input
                type="range"
                min={1}
                max={3000}
                value={priceRange[0]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val < priceRange[1]) {
                    setPriceRange([val, priceRange[1]]);
                  }
                }}
                className="absolute top-0 w-full h-8 bg-transparent appearance-none pointer-events-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-md"
              />
              <input
                type="range"
                min={1}
                max={3000}
                value={priceRange[1]}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val > priceRange[0]) {
                    setPriceRange([priceRange[0], val]);
                  }
                }}
                className="absolute top-0 w-full h-8 bg-transparent appearance-none pointer-events-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-md"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setPriceRange([1, 3000])}
                className="text-xs text-primary hover:text-primary-dark font-medium"
              >
                Нулирай
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {filteredProducts.slice(0, 5).map((product) => {
          const variant = product.variants?.[0];
          const price = variant?.calculated_price || variant?.prices?.[0];

          return (
            <Link
              key={product.id}
              href={`/product/${product.handle}`}
              className="flex gap-3 group hover:bg-gray-50 p-2 rounded transition-colors"
            >
              <div className="relative w-20 h-20 bg-gray-100 rounded flex-shrink-0 overflow-hidden">
                <ProductImage
                  src={product.thumbnail || '/placeholder-product.png'}
                  alt={product.title}
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
                  {product.title}
                </h4>
                {price && (
                  <DualPrice
                    amount={'calculated_amount' in price ? price.calculated_amount : price.amount}
                    currencyCode={price.currency_code}
                    className="text-sm font-semibold text-primary mt-1"
                  />
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
