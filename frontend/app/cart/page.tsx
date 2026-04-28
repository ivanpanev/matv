'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useCart } from '@/lib/cart-context';
import { updateCartItem, removeFromCart } from '@/lib/medusa';
import DualPrice from '@/components/dual-price';
import ProductImage from '@/components/product-image';

export default function CartPage() {
  const t = useTranslations('cart');
  const { cart, cartId, refreshCart } = useCart();
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    refreshCart();
  }, []);

  const handleUpdateQuantity = async (lineItemId: string, quantity: number) => {
    if (!cartId || quantity < 1) return;

    setLoading(lineItemId);
    try {
      await updateCartItem(cartId, lineItemId, quantity);
      await refreshCart();
    } catch (error) {
      console.error('Error updating cart:', error);
    } finally {
      setLoading(null);
    }
  };

  const handleRemoveItem = async (lineItemId: string) => {
    if (!cartId) return;

    setLoading(lineItemId);
    try {
      await removeFromCart(cartId, lineItemId);
      await refreshCart();
    } catch (error) {
      console.error('Error removing item:', error);
    } finally {
      setLoading(null);
    }
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{t("title")}</h1>
        <div className="text-center py-12">
          <svg
            className="mx-auto h-24 w-24 text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">{t("empty")}</h2>
          <p className="text-gray-600 mb-6">{t("startAdding")}</p>
          <Link
            href="/"
            className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            {t("continueShopping")}
          </Link>
        </div>
      </div>
    );
  }

  const currencyCode = cart.region?.currency_code || 'eur';

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t("title")}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 border-b border-gray-200 last:border-b-0"
              >
                <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <ProductImage
                    src={item.thumbnail || '/placeholder-product.png'}
                    alt={item.title}
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-grow">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  {item.variant?.title && (
                    <p className="text-sm text-gray-600 mt-1">{item.variant.title}</p>
                  )}
                  <DualPrice
                    amount={item.unit_price || item.subtotal || 0}
                    currencyCode={currencyCode}
                    className="text-primary font-semibold mt-2"
                  />
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    disabled={loading === item.id || item.quantity <= 1}
                    className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    disabled={loading === item.id}
                    className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    +
                  </button>
                </div>

                <div className="text-right">
                  <DualPrice
                    amount={(item.unit_price || 0) * item.quantity}
                    currencyCode={currencyCode}
                    className="font-bold text-gray-900"
                  />
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    disabled={loading === item.id}
                    className="text-sm text-red-600 hover:text-red-700 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t("remove")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* {t("orderSummary")} */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{t("orderSummary")}</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>{t("subtotal")}</span>
                <DualPrice amount={cart.subtotal || 0} currencyCode={currencyCode} className="text-right" />
              </div>
              {cart.shipping_total !== undefined && cart.shipping_total > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>{t("shipping")}</span>
                  <DualPrice amount={cart.shipping_total} currencyCode={currencyCode} className="text-right" />
                </div>
              )}
              {cart.tax_total !== undefined && cart.tax_total > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>{t("tax")}</span>
                  <DualPrice amount={cart.tax_total} currencyCode={currencyCode} className="text-right" />
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">{t("total")}</span>
                <DualPrice
                  amount={cart.total || cart.subtotal || 0}
                  currencyCode={currencyCode}
                  className="text-2xl font-bold text-primary text-right"
                />
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full bg-primary text-white text-center py-3 px-6 rounded-lg font-semibold hover:bg-primary-dark transition-colors mb-3"
            >
              {t("proceedToCheckout")}
            </Link>

            <Link
              href="/"
              className="block w-full text-center text-gray-600 hover:text-primary transition-colors"
            >
              {t("continueShopping")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
