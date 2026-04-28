import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getCategories, getProductsByCategory, getProducts } from '@/lib/medusa';
import ProductCard from '@/components/product-card';
import RecentlyViewed from '@/components/recently-viewed';
import type { Metadata } from 'next';

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{
    handle: string;
  }>;
  searchParams?: Promise<{
    page?: string;
  }>;
}

const PRODUCTS_PER_PAGE = 24;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({
    handle: category.handle,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { handle } = await params;

  if (handle === 'all') {
    return {
      title: 'Всички продукти',
      description: 'Разгледайте цялата ни гама от продукти за АТВ, триколки, електрически тротинетки и акумулаторни коли - резервни части, масла, гуми, аксесоари и още.',
      openGraph: {
        title: 'Всички продукти | МотоАТВ',
        description: 'Разгледайте цялата ни гама от продукти за АТВ, триколки, електрически тротинетки и акумулаторни коли',
        type: 'website',
      },
    };
  }

  const categories = await getCategories();
  const category = categories.find((c) => c.handle === handle);

  if (!category) {
    return {
      title: 'Категорията не е намерена',
    };
  }

  return {
    title: category.name,
    description: category.description || `Разгледайте нашите ${category.name.toLowerCase()} - качествени продукти на конкурентни цени.`,
    openGraph: {
      title: `${category.name} | МотоАТВ`,
      description: category.description || `Разгледайте нашите ${category.name.toLowerCase()}`,
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { handle } = await params;
  const search = await searchParams;
  const categories = await getCategories();
  const t = await getTranslations('category');

  // Handle "all" category with pagination
  if (handle === 'all') {
    const currentPage = Number(search?.page) || 1;
    const offset = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const products = await getProducts(PRODUCTS_PER_PAGE, offset);

    // Calculate if there might be more products (simple approach)
    const hasMore = products.length === PRODUCTS_PER_PAGE;
    const hasPrevious = currentPage > 1;

    return (
      <div className="bg-white min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('allProducts')}</h1>
              <p className="text-gray-600">{t('browseComplete')}</p>
              <p className="text-sm text-gray-500 mt-2">Страница {currentPage}</p>
            </div>

            {products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {(hasPrevious || hasMore) && (
                  <div className="flex justify-center gap-4 mt-8">
                    {hasPrevious && (
                      <a
                        href={`/category/all?page=${currentPage - 1}`}
                        className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                      >
                        ← Предишна страница
                      </a>
                    )}
                    {hasMore && (
                      <a
                        href={`/category/all?page=${currentPage + 1}`}
                        className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                      >
                        Следваща страница →
                      </a>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">{t('noProducts')}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <RecentlyViewed showPriceFilter={true} />
            </div>
          </div>
          </div>
        </div>
      </div>
    );
  }

  // Find the category
  const category = categories.find((cat) => cat.handle === handle);

  if (!category) {
    notFound();
  }

  // Fetch products for this category
  const products = await getProductsByCategory(category.id);

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.name}</h1>
            {category.description && <p className="text-gray-600">{category.description}</p>}
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">{t('noProducts')}</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <RecentlyViewed showPriceFilter={true} />
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
