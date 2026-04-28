'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useDebounce } from '@/lib/hooks/use-debounce';
import DualPrice from './dual-price';
import ProductImage from './product-image';

interface SearchResult {
  id: string;
  title: string;
  handle: string;
  thumbnail?: string;
  price?: {
    calculated_amount?: number;
    amount?: number;
    currency_code: string;
  };
}

export default function Search() {
  const t = useTranslations('header');
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false); // Mobile expanded state
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounce search query
  const debouncedQuery = useDebounce(query, 300);

  // Search products when debounced query changes
  useEffect(() => {
    const searchProducts = async () => {
      if (debouncedQuery.trim().length < 2) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`);
        const data = await response.json();
        setResults(data.products || []);
        setIsOpen(true);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    searchProducts();
  }, [debouncedQuery]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  const handleProductClick = (handle: string) => {
    setIsOpen(false);
    setIsExpanded(false);
    setQuery('');
    router.push(`/product/${handle}`);
  };

  const handleSearchIconClick = () => {
    setIsExpanded(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleClearSearch = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative flex-1 max-w-2xl">
      {/* Mobile: Search Icon (Collapsed State) */}
      {!isExpanded && (
        <button
          onClick={handleSearchIconClick}
          className="md:hidden flex items-center justify-center w-10 h-10 text-gray-600 hover:text-primary transition-colors"
          aria-label={t('search')}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      )}

      {/* Search Bar (Desktop always visible, Mobile when expanded) */}
      <div
        className={`${
          isExpanded ? 'fixed inset-x-0 top-16 px-4 md:relative md:inset-auto md:px-0' : 'hidden md:block'
        } bg-white md:bg-transparent z-50 md:z-auto`}
      >
        <div className="flex items-center w-full bg-white border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
          {/* Search Icon */}
          <div className="pl-4 text-gray-400">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="flex-1 px-4 py-2 bg-transparent outline-none text-gray-900 placeholder-gray-400"
            aria-label={t('search')}
          />

          {/* Loading Spinner or Clear Button */}
          {isLoading ? (
            <div className="pr-4">
              <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
            </div>
          ) : query ? (
            <button
              onClick={handleClearSearch}
              className="pr-4 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Clear search"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          ) : null}

          {/* Mobile Close Button */}
          <button
            onClick={() => setIsExpanded(false)}
            className="md:hidden pr-4 text-gray-600 hover:text-gray-900"
            aria-label="Close search"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Search Results Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
            {results.length > 0 ? (
              <div className="py-2">
                {results.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductClick(product.handle || '')}
                    className="w-full flex items-center gap-4 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    {/* Product Image */}
                    <div className="relative w-12 h-12 bg-gray-100 rounded flex-shrink-0">
                      <ProductImage
                        src={product.thumbnail || '/placeholder-product.png'}
                        alt={product.title}
                        sizes="48px"
                        className="object-cover rounded"
                      />
                    </div>

                    {/* Product Title */}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {product.title}
                      </p>
                    </div>

                    {/* Product Price */}
                    {product.price && (
                      <div className="flex-shrink-0 text-right">
                        <DualPrice
                          amount={
                            'calculated_amount' in product.price
                              ? product.price.calculated_amount || 0
                              : product.price.amount || 0
                          }
                          currencyCode={product.price.currency_code}
                          className="text-sm font-semibold text-primary"
                        />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-8 text-center text-gray-500">
                {t('noResults')}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
