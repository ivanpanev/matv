import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { getProducts, getCategories } from '@/lib/medusa';
import { getImageUrl } from '@/lib/api-config';
import ProductCard from '@/components/product-card';
import DynamicImage from '@/components/dynamic-image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MOBILE TEST - MotoATV',
  description: 'Mobile-optimized landing page for ATV parts and accessories',
  robots: 'noindex, nofollow',
};

export default async function MobileLandingPage() {
  const [products, categories] = await Promise.all([getProducts(20), getCategories()]);
  const t = await getTranslations('home');

  // Generate all image URLs server-side for SEO
  const bannerImageUrl = getImageUrl('/matvmedia/2025/06/banner_image1.png');
  const logoUrl = getImageUrl('/matvmedia/logo/final_logo5.png');
  const atvImageUrl = getImageUrl('/matvmedia/2020/05/kymco-150-cc-atv-11549743903lkpe18dey0-1.png');
  const trikolkiImageUrl = getImageUrl('/matvmedia/2025/06/qwerrrrrr.png');
  const maslaImageUrl = getImageUrl('/matvmedia/2020/05/OIL_MOTUL_BG1.png');
  const rezervniChastiImageUrl = getImageUrl('/matvmedia/2020/05/d36f3291-e30b-4593-8ea9-5adc4e2beeb2-1024x1024.png');
  const batteriesLogoUrl = getImageUrl('/matvmedia/2020/05/logo.png');
  const motulLogoUrl = getImageUrl('/matvmedia/2020/05/motul.jpg');
  const arecaLogoUrl = getImageUrl('/matvmedia/2020/05/ARECA.jpg');
  const mitasLogoUrl = getImageUrl('/matvmedia/2020/05/mitas.jpg');

  return (
    <div className="min-h-screen bg-white">
      {/* Full-Screen Mobile Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <DynamicImage
            src={bannerImageUrl}
            alt="МотоАТВ - качествено оборудване за АТВ и триколки"
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        {/* Floating Back Button */}
        <div className="absolute top-4 left-4 z-50">
          <Link
            href="/"
            className="flex items-center gap-2 bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-full font-semibold text-sm shadow-lg hover:bg-white transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Назад
          </Link>
        </div>

        {/* Logo at Top */}
        <div className="absolute top-4 right-4 z-40">
          <div className="relative h-12 w-24 bg-white/90 backdrop-blur-sm rounded-lg p-2">
            <DynamicImage
              src={logoUrl}
              alt="MotoATV"
              sizes="96px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Hero Content - Centered */}
        <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
          <div className="space-y-6 max-w-lg">
            {/* Badge */}
            <div className="inline-block">
              <span className="bg-primary text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide">
                Над 18 Години На Пазара
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight">
              Всичко за<br />Вашето АТВ
            </h1>

            {/* Subheading */}
            <p className="text-xl text-white/90 font-medium">
              Оригинални части • Бърза доставка • Експертна поддръжка
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 pt-4">
              <a
                href="#categories"
                className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl active:scale-95 transition-transform"
              >
                Разгледай Продукти
              </a>
              <a
                href="tel:+359899500975"
                className="bg-white/20 backdrop-blur-md border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
              >
                Обади се сега
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="bg-gray-900 text-white py-6">
        <div className="px-4">
          <div className="flex justify-around items-center text-center">
            <div>
              <div className="text-3xl font-bold text-primary">1000+</div>
              <div className="text-xs text-gray-400 mt-1">Продукта</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div>
              <div className="text-3xl font-bold text-primary">48ч</div>
              <div className="text-xs text-gray-400 mt-1">Доставка</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div>
              <div className="text-3xl font-bold text-primary">5000+</div>
              <div className="text-xs text-gray-400 mt-1">Клиенти</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Mobile Optimized */}
      <section id="categories" className="py-12 px-4 bg-gray-50">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-gray-900 mb-2">Категории</h2>
          <p className="text-gray-600">Изберете категория</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* ATV */}
          <Link href="/category/atv" className="group relative overflow-hidden rounded-3xl shadow-lg active:scale-95 transition-transform">
            <div className="aspect-square relative">
              <DynamicImage
                src={atvImageUrl}
                alt="Мощни АТВ машини за офроуд"
                sizes="50vw"
                className="object-cover group-active:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="text-2xl font-black mb-1">АТВ</h3>
              <div className="flex items-center gap-2 text-sm">
                <span>Виж</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Trikolki */}
          <Link href="/category/trikolki" className="group relative overflow-hidden rounded-3xl shadow-lg active:scale-95 transition-transform">
            <div className="aspect-square relative">
              <DynamicImage
                src={trikolkiImageUrl}
                alt="Стабилни моторни триколки"
                sizes="50vw"
                className="object-cover group-active:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="text-2xl font-black mb-1">Триколки</h3>
              <div className="flex items-center gap-2 text-sm">
                <span>Виж</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Oils */}
          <Link href="/category/masla" className="group relative overflow-hidden rounded-3xl shadow-lg active:scale-95 transition-transform">
            <div className="aspect-square relative">
              <DynamicImage
                src={maslaImageUrl}
                alt="Качествени моторни масла Motul и ARECA"
                sizes="50vw"
                className="object-cover group-active:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="text-2xl font-black mb-1">Масла</h3>
              <div className="flex items-center gap-2 text-sm">
                <span>Виж</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Parts */}
          <Link href="/category/rezervni-chasti" className="group relative overflow-hidden rounded-3xl shadow-lg active:scale-95 transition-transform">
            <div className="aspect-square relative">
              <DynamicImage
                src={rezervniChastiImageUrl}
                alt="Резервни части за АТВ и триколки"
                sizes="50vw"
                className="object-cover group-active:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="text-2xl font-black mb-1">Части</h3>
              <div className="flex items-center gap-2 text-sm">
                <span>Виж</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        {/* View All Categories */}
        <div className="mt-6">
          <Link
            href="/category/all"
            className="flex items-center justify-center gap-2 w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
          >
            Всички Категории
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Featured Products - Mobile Vertical Scroll */}
      <section className="py-12 px-4 bg-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Топ Продукти</h2>
            <p className="text-gray-600 text-sm mt-1">Най-продавани тази седмица</p>
          </div>
          <Link href="/category/all" className="text-primary font-bold text-sm flex items-center gap-1">
            Всички
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Horizontal Scrolling Products */}
        <div className="overflow-x-auto -mx-4 px-4 pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="flex gap-4" style={{ width: 'max-content' }}>
            {products.slice(0, 10).map((product) => (
              <div key={product.id} className="w-64 flex-shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Mobile Cards */}
      <section className="py-12 px-4 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black mb-2">Защо Ние?</h2>
          <p className="text-white/80">Доверие и качество</p>
        </div>

        <div className="space-y-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-lg mb-1">Бърза Доставка</h3>
                <p className="text-white/80 text-sm">До 48 часа до вашата врата във всяка точка на страната</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-lg mb-1">100% Оригинални</h3>
                <p className="text-white/80 text-sm">Работим само с оригинални продукти от доверени марки</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-black text-lg mb-1">Експертна Помощ</h3>
                <p className="text-white/80 text-sm">Професионални съвети и сервиз от опитни механици</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands - Mobile Optimized */}
      <section className="py-12 px-4 bg-gray-50">
        <h2 className="text-3xl font-black text-gray-900 mb-6 text-center">Водещи Марки</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm active:scale-95 transition-transform">
            <div className="relative w-full aspect-video">
              <DynamicImage
                src={batteriesLogoUrl}
                alt="Акумулатори и батерии"
                sizes="50vw"
                className="object-contain"
              />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm active:scale-95 transition-transform">
            <div className="relative w-full aspect-video">
              <DynamicImage
                src={motulLogoUrl}
                alt="Motul - моторни масла"
                sizes="50vw"
                className="object-contain"
              />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm active:scale-95 transition-transform">
            <div className="relative w-full aspect-video">
              <DynamicImage
                src={arecaLogoUrl}
                alt="ARECA - моторни масла"
                sizes="50vw"
                className="object-contain"
              />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm active:scale-95 transition-transform">
            <div className="relative w-full aspect-video">
              <DynamicImage
                src={mitasLogoUrl}
                alt="Mitas - гуми и джанти"
                sizes="50vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA - Mobile Optimized */}
      <section className="py-12 px-4 bg-white">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 text-center text-white">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black mb-3">Нужда от Помощ?</h2>
          <p className="text-white/80 mb-6">Свържете се с нашите експерти</p>
          <div className="space-y-3">
            <a
              href="tel:+359899500975"
              className="flex items-center justify-center gap-3 w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +359 899 500 975
            </a>
            <a
              href="tel:+359888160284"
              className="flex items-center justify-center gap-3 w-full bg-white/10 backdrop-blur-sm border-2 border-white/50 text-white py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +359 888 160 284
            </a>
          </div>
        </div>
      </section>

      {/* Footer - Compact Mobile */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="text-center space-y-4">
          <div className="relative h-12 w-24 mx-auto bg-white/10 rounded-lg p-2">
            <DynamicImage
              src={logoUrl}
              alt="MotoATV"
              sizes="96px"
              className="object-contain"
            />
          </div>
          <div className="text-sm text-gray-400 space-y-2">
            <p>4400 гр. Пазарджик, с. Главиница</p>
            <p>ул. Първа №100</p>
            <p className="pt-2">Пон-Пет: 11:00-18:00 | Съб: 10:00-14:00</p>
          </div>
          <div className="pt-4 text-xs text-gray-500">
            © 2025 MotoATV. Всички права запазени.
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3">
        <a
          href="/cart"
          className="w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </a>
        <a
          href="tel:+359899500975"
          className="w-14 h-14 bg-gray-900 text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
