'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { ProductCategory } from '@/lib/medusa';
import { getCategoryIcon } from '@/lib/category-icons';

interface NavigationMenuProps {
  categories: ProductCategory[];
  isOpen: boolean;
  onClose: () => void;
}

export default function NavigationMenu({ categories, isOpen, onClose }: NavigationMenuProps) {
  const t = useTranslations('header');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const menuRef = useRef<HTMLDivElement>(null);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const menuButton = document.getElementById('menu-toggle-button');

      // Don't close if clicking the menu toggle button or inside the menu
      if (
        (menuButton && (target === menuButton || menuButton.contains(target))) ||
        (menuRef.current && menuRef.current.contains(target))
      ) {
        return;
      }

      onClose();
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const hasChildren = (category: ProductCategory) => {
    return category.category_children && category.category_children.length > 0;
  };

  const renderCategory = (category: ProductCategory, level = 0) => {
    const isExpanded = expandedCategories.has(category.id);
    const children = category.category_children || [];
    const icon = getCategoryIcon(category.handle);

    return (
      <div key={category.id} className="space-y-1">
        <div className="flex items-center justify-between px-3 py-2 hover:bg-gray-50 transition-colors rounded">
          <Link
            href={`/category/${category.handle}`}
            onClick={onClose}
            className="flex items-center gap-2 flex-1 text-gray-900 hover:text-primary transition-colors font-medium"
          >
            <FontAwesomeIcon icon={icon} className="w-4 h-4 text-primary" />
            <span>{category.name}</span>
          </Link>

          {hasChildren(category) && (
            <button
              onClick={() => toggleCategory(category.id)}
              className="ml-2 p-1 text-gray-500 hover:text-primary transition-colors"
              aria-label={isExpanded ? 'Collapse' : 'Expand'}
            >
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Render children if expanded */}
        {hasChildren(category) && isExpanded && (
          <div className="pl-4 space-y-1 bg-gray-50 rounded py-1">
            {children.map((child) => renderCategory(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="absolute left-0 right-0 top-full bg-white shadow-lg z-50 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-200"
    >
      {/* Main Navigation and Categories */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        {/* Main Navigation Links */}
        <div className="mb-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {/* Home Link */}
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2 px-3 py-2 text-gray-900 hover:bg-gray-50 hover:text-primary transition-colors font-medium rounded"
            >
              <FontAwesomeIcon icon={getCategoryIcon('home')} className="w-4 h-4 text-primary" />
              <span>{t('home')}</span>
            </Link>

            {/* Za Nas Link */}
            <Link
              href="/za-nas"
              onClick={onClose}
              className="flex items-center gap-2 px-3 py-2 text-gray-900 hover:bg-gray-50 hover:text-primary transition-colors font-medium rounded"
            >
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>За Нас</span>
            </Link>

            {/* Uslugi Link */}
            <Link
              href="/uslugi"
              onClick={onClose}
              className="flex items-center gap-2 px-3 py-2 text-gray-900 hover:bg-gray-50 hover:text-primary transition-colors font-medium rounded"
            >
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Услуги</span>
            </Link>

            {/* Kontakti Link */}
            <Link
              href="/kontakti"
              onClick={onClose}
              className="flex items-center gap-2 px-3 py-2 text-gray-900 hover:bg-gray-50 hover:text-primary transition-colors font-medium rounded"
            >
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Контакти</span>
            </Link>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-gray-200 my-4 pt-3">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
            {t('categories')}
          </h3>
        </div>

        {/* Category Tree */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {categories.map((category) => renderCategory(category))}
        </div>
      </div>
    </div>
  );
}
