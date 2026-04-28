import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getProductByHandle, getProducts } from '@/lib/medusa';
import AddToCartButton from '@/components/add-to-cart-button';
import ProductImage from '@/components/product-image';
import ProductPageClient from '@/components/product-page-client';
import RecentlyViewed from '@/components/recently-viewed';
import RelatedProducts from '@/components/related-products';
import type { Metadata } from 'next';

interface ProductPageProps {
  params: Promise<{
    handle: string;
  }>;
}

export async function generateStaticParams() {
  // Only pre-generate top 50 most important products to reduce build memory
  // Other products will be generated on-demand (dynamic rendering)
  const products = await getProducts(50);
  return products
    .filter((product) => product.handle)
    .map((product) => ({
      handle: product.handle!,
    }));
}

// Enable dynamic rendering for products not in generateStaticParams
export const dynamicParams = true;

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    return {
      title: 'Продуктът не е намерен',
    };
  }

  const variant = product.variants?.[0];
  const price = variant?.calculated_price || variant?.prices?.[0];
  const priceAmount = price ? ('calculated_amount' in price ? price.calculated_amount : price.amount) : null;
  const currencyCode = price?.currency_code?.toUpperCase() || 'EUR';

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "description": product.description || product.title,
    "image": product.thumbnail,
    "offers": {
      "@type": "Offer",
      "price": priceAmount ? (priceAmount / 100).toFixed(2) : undefined,
      "priceCurrency": currencyCode,
      "availability": "https://schema.org/InStock",
      "url": `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/product/${handle}`
    }
  };

  return {
    title: product.title,
    description: product.description || `${product.title} - високо качество на конкурентни цени`,
    openGraph: {
      title: product.title,
      description: product.description || product.title,
      type: 'website',
      images: product.thumbnail ? [
        {
          url: product.thumbnail,
          width: 800,
          height: 600,
          alt: product.title,
        }
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.title,
      description: product.description || product.title,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
    other: {
      'product:price:amount': priceAmount ? (priceAmount / 100).toFixed(2) : '0',
      'product:price:currency': currencyCode,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  const t = await getTranslations('product');

  if (!product) {
    redirect('/');
  }

  const variant = product.variants?.[0];
  const price = variant?.calculated_price || variant?.prices?.[0];
  const priceAmount = price ? ('calculated_amount' in price ? price.calculated_amount : price.amount) : null;
  const currencyCode = price?.currency_code?.toUpperCase() || 'EUR';

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "description": product.description || product.title,
    "image": product.thumbnail,
    "offers": {
      "@type": "Offer",
      "price": priceAmount ? (priceAmount / 100).toFixed(2) : undefined,
      "priceCurrency": currencyCode,
      "availability": "https://schema.org/InStock",
      "url": `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/product/${handle}`
    }
  };

  return (
    <ProductPageClient product={product}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - Product Details */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
              {/* Product Image */}
              <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <ProductImage
                  src={product.thumbnail || '/placeholder-product.png'}
                  alt={product.title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Product Info */}
              <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>

          {product.description && (
            <p className="text-gray-600 mb-6 text-lg">{product.description}</p>
          )}

          {/* Categories */}
          {product.categories && product.categories.length > 0 && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {product.categories.map((category) => (
                  <span
                    key={category.id}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-gray-200 pt-6">
            <AddToCartButton
              product={product}
              translations={{
                unavailable: t('unavailable'),
                selectVariant: t('selectVariant'),
                quantity: t('quantity'),
                adding: t('adding'),
                addToCart: t('addToCart'),
                failedToAdd: t('failedToAdd'),
                addedToCart: t('addedToCart'),
              }}
            />
          </div>

                {/* Additional Info */}
                <div className="mt-8 border-t border-gray-200 pt-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{t('productDetails')}</h2>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <svg
                        className="h-6 w-6 text-primary mr-2 flex-shrink-0"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{t('highQuality')}</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="h-6 w-6 text-primary mr-2 flex-shrink-0"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{t('fastShipping')}</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="h-6 w-6 text-primary mr-2 flex-shrink-0"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{t('easyReturns')}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Related Products */}
            {product.categories && product.categories.length > 0 && (
              <RelatedProducts
                categoryId={product.categories[0].id}
                currentProductId={product.id}
              />
            )}
          </div>

          {/* Sidebar - Recently Viewed */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <RecentlyViewed />
            </div>
          </div>
        </div>
      </div>
    </ProductPageClient>
  );
}
