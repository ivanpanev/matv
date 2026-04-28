'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCart } from '@/lib/cart-context';
import DualPrice from '@/components/dual-price';
import ProductImage from '@/components/product-image';

export default function CheckoutPage() {
  const t = useTranslations('checkout');
  const router = useRouter();
  const { cart, cartId } = useCart();
  const [loading, setLoading] = useState(false);
  const [ekontOffice, setEkontOffice] = useState(false);
  const [needInvoice, setNeedInvoice] = useState(false);
  const [ageConfirm, setAgeConfirm] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'BG',
    phone: '',
    notes: '',
    // Billing details
    companyName: '',
    mol: '',
    eik: '',
    companyAddress: '',
  });

  useEffect(() => {
    if (!cart || !cart.items || cart.items.length === 0) {
      router.push('/cart');
    }
  }, [cart, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate age confirmation
    if (!ageConfirm) {
      alert(t('ageConfirmRequired'));
      return;
    }

    setLoading(true);

    // Collect all form data including optional fields
    const orderData = {
      ...formData,
      ekontOffice,
      needInvoice,
      // Only include billing details if invoice is needed
      ...(needInvoice && {
        companyName: formData.companyName,
        mol: formData.mol,
        eik: formData.eik,
        companyAddress: formData.companyAddress,
      }),
    };

    console.log('Order data:', orderData);

    // In a real implementation, you would:
    // 1. Add shipping address to cart
    // 2. Add email to cart
    // 3. Select shipping method
    // 4. Complete the cart
    // 5. Redirect to payment processor or order confirmation

    // For this demo, we'll simulate the process
    setTimeout(() => {
      alert('Order placed successfully! (This is a demo)');
      setLoading(false);
      // In production, redirect to order confirmation
      router.push('/');
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    return null;
  }

  const currencyCode = cart.region?.currency_code || 'eur';

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{t("title")}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{t("shippingInfo")}</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  {t("email")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="you@example.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    {t("firstName")}
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    {t("lastName")}
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                  {t("address")}
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                    {t("city")}
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="postalCode"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    {t("postalCode")}
                  </label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  {t("phone")}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Ekont Office Checkbox */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="ekontOffice"
                  checked={ekontOffice}
                  onChange={(e) => setEkontOffice(e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="ekontOffice" className="ml-2 text-sm text-gray-700">
                  {t("ekontOfficeLabel")}
                </label>
              </div>

              {/* Notes Field */}
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                  {t("notes")}
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder={t("notesPlaceholder")}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
            </div>

            {/* Billing Details Section */}
            <div className="mt-6 border-t border-gray-200 pt-6">
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="needInvoice"
                  checked={needInvoice}
                  onChange={(e) => setNeedInvoice(e.target.checked)}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="needInvoice" className="ml-2 text-sm font-semibold text-gray-900">
                  {t("needInvoice")}
                </label>
              </div>

              {needInvoice && (
                <div className="space-y-4 mt-4 bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">{t("billingDetails")}</h3>

                  <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">
                      {t("companyName")} *
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      required={needInvoice}
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder={t("companyNamePlaceholder")}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="mol" className="block text-sm font-medium text-gray-700 mb-1">
                      {t("mol")} *
                    </label>
                    <input
                      type="text"
                      id="mol"
                      name="mol"
                      required={needInvoice}
                      value={formData.mol}
                      onChange={handleChange}
                      placeholder={t("molPlaceholder")}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="eik" className="block text-sm font-medium text-gray-700 mb-1">
                      {t("eik")} *
                    </label>
                    <input
                      type="text"
                      id="eik"
                      name="eik"
                      required={needInvoice}
                      value={formData.eik}
                      onChange={handleChange}
                      placeholder={t("eikPlaceholder")}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="companyAddress" className="block text-sm font-medium text-gray-700 mb-1">
                      {t("companyAddress")} *
                    </label>
                    <input
                      type="text"
                      id="companyAddress"
                      name="companyAddress"
                      required={needInvoice}
                      value={formData.companyAddress}
                      onChange={handleChange}
                      placeholder={t("companyAddressPlaceholder")}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Age Confirmation and Terms */}
            <div className="mt-6 border-t border-gray-200 pt-6">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="ageConfirm"
                  checked={ageConfirm}
                  onChange={(e) => setAgeConfirm(e.target.checked)}
                  required
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary mt-1"
                />
                <label htmlFor="ageConfirm" className="ml-2 text-sm text-gray-700">
                  {t("ageConfirm")}
                  <a href="/terms" target="_blank" className="text-primary hover:underline">
                    {t("termsAndConditions")}
                  </a>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !ageConfirm}
              className="w-full mt-6 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {loading ? t("processing") : t("placeOrder")}
            </button>
          </form>
        </div>

        {/* {t("orderSummary")} */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{t("orderSummary")}</h2>

            <div className="space-y-4 mb-6">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <ProductImage
                      src={item.thumbnail || '/placeholder-product.png'}
                      alt={item.title}
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                    {item.variant?.title && (
                      <p className="text-xs text-gray-600">{item.variant.title}</p>
                    )}
                    <p className="text-sm text-gray-600">{t("qty")}: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      <DualPrice amount={item.subtotal || (item.unit_price || 0) * item.quantity} currencyCode={currencyCode} className="font-semibold text-gray-900" />
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>{t("subtotal")}</span>
                <span><DualPrice amount={cart.subtotal || 0} currencyCode={currencyCode} className="text-right" /></span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{t("shipping")}</span>
                <span><DualPrice amount={cart.shipping_total || 0} currencyCode={currencyCode} className="text-right" /></span>
              </div>
            </div>

            <div className="border-t border-gray-200 mt-4 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">{t("total")}</span>
                <span className="text-2xl font-bold text-primary">
                  <DualPrice amount={cart.total || cart.subtotal || 0} currencyCode={currencyCode} className="text-2xl font-bold text-primary text-right" />
                </span>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-blue-900 mb-1">Метод на плащане</p>
                  <p className="text-sm text-blue-800">Наложен платеж при доставка</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
