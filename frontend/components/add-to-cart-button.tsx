'use client';

import { useState } from 'react';
import { Product, addToCart } from '@/lib/medusa';
import { useCart } from '@/lib/cart-context';
import DualPrice from './dual-price';

interface AddToCartButtonProps {
  product: Product;
  translations: {
    unavailable: string;
    selectVariant: string;
    quantity: string;
    adding: string;
    addToCart: string;
    failedToAdd: string;
    addedToCart: string;
  };
}

export default function AddToCartButton({ product, translations: t }: AddToCartButtonProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { cartId, refreshCart } = useCart();

  const handleAddToCart = async () => {
    if (!selectedVariant || !cartId) return;

    setLoading(true);
    setMessage('');

    try {
      const result = await addToCart(cartId, selectedVariant.id, quantity);

      if (!result) {
        setMessage(t.failedToAdd);
        return;
      }

      await refreshCart();
      setMessage(t.addedToCart);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(t.failedToAdd);
      console.error('Error adding to cart:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!product.variants || product.variants.length === 0) {
    return (
      <div className="text-gray-500">
        <p>{t.unavailable}</p>
      </div>
    );
  }

  const price = selectedVariant?.calculated_price || selectedVariant?.prices?.[0];

  return (
    <div>
      {/* Price */}
      {price && (
        <div className="mb-6">
          <DualPrice
            amount={'calculated_amount' in price ? price.calculated_amount : price.amount}
            currencyCode={price.currency_code}
            className="text-3xl font-bold text-primary"
          />
        </div>
      )}

      {/* Variant Selection */}
      {product.variants.length > 1 && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.selectVariant}
          </label>
          <select
            value={selectedVariant?.id}
            onChange={(e) => {
              const variant = product.variants?.find((v) => v.id === e.target.value);
              setSelectedVariant(variant);
            }}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {product.variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Quantity */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">{t.quantity}</label>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            -
          </button>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 text-center border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={loading || !selectedVariant}
        className="w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {loading ? t.adding : t.addToCart}
      </button>

      {/* Success/Error Message */}
      {message && (
        <div
          className={`mt-4 p-3 rounded-lg text-center ${
            message === t.failedToAdd ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
