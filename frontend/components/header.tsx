'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useCart } from '@/lib/cart-context';
import { ProductCategory } from '@/lib/medusa';
import { buildCategoryTree } from '@/lib/category-utils';
import { getMinioUrl } from '@/lib/api-config';
import NavigationMenu from './navigation-menu';
import Search from './search';
import DynamicImage from './dynamic-image';

interface HeaderProps {
  categories: ProductCategory[];
}

export default function Header({ categories }: HeaderProps) {
  const t = useTranslations('header');
  const [navigationOpen, setNavigationOpen] = useState(false);
  const { itemCount } = useCart();
  const [logoUrl, setLogoUrl] = useState('');

  // Generate logo URL on client side
  useEffect(() => {
    const minioUrl = getMinioUrl();
    setLogoUrl(`${minioUrl}/matvmedia/logo/final_logo5.png`);
  }, []);

  // Build category tree for hierarchical navigation
  const categoryTree = buildCategoryTree(categories);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 relative">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <div className="relative h-14 w-40">
              {logoUrl ? (
                <DynamicImage
                  src={logoUrl}
                  alt="MotoATV - качествено оборудване за АТВ"
                  sizes="160px"
                  className="object-contain"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-gray-200 animate-pulse rounded" />
              )}
            </div>
          </Link>

          {/* Menu and Search grouped together */}
          <div className="flex items-center gap-2 flex-1 max-w-2xl">
            {/* Hamburger Menu Button */}
            <button
              type="button"
              id="menu-toggle-button"
              className="flex items-center justify-center p-2.5 rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 transition-all flex-shrink-0 border border-gray-300"
              onClick={() => setNavigationOpen(!navigationOpen)}
              aria-label={t('menu')}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                {navigationOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                )}
              </svg>
            </button>

            {/* Search Component */}
            <Search />
          </div>

          {/* Desktop Navigation Links - Right Side */}
          <div className="hidden lg:flex items-center gap-4 text-sm font-medium">
            <Link href="/za-nas" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              За Нас
            </Link>
            <Link href="/uslugi" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              Услуги
            </Link>
            <Link href="/kontakti" className="text-gray-700 hover:text-primary transition-colors whitespace-nowrap">
              Контакти
            </Link>
          </div>

          {/* Cart Icon with Badge */}
          <Link
            href="/cart"
            className="relative flex items-center text-gray-700 hover:text-primary transition-colors flex-shrink-0"
            aria-label={t('cart')}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Navigation Menu */}
      <NavigationMenu
        categories={categoryTree}
        isOpen={navigationOpen}
        onClose={() => setNavigationOpen(false)}
      />
    </header>
  );
}
