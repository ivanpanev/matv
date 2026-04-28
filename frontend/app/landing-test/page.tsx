import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { getProducts, getCategories } from '@/lib/medusa';
import { getImageUrl } from '@/lib/api-config';
import ProductCard from '@/components/product-card';
import DynamicImage from '@/components/dynamic-image';
import ContactForm from '@/components/contact-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TEST Landing Page - Начало',
  description: 'MotoATV - водещ доставчик и сервиз на качествено оборудване за АТВ, триколки, електрически тротинетки и детски акумулаторни коли.',
  robots: 'noindex, nofollow',
};

export default async function TestLandingPage() {
  const [products, categories] = await Promise.all([getProducts(12), getCategories()]);
  const t = await getTranslations('home');

  // Generate all image URLs server-side for SEO
  const bannerImageUrl = getImageUrl('/matvmedia/2025/06/banner_image1.png');
  const atvImageUrl = getImageUrl('/matvmedia/2020/05/kymco-150-cc-atv-11549743903lkpe18dey0-1.png');
  const trikolkiImageUrl = getImageUrl('/matvmedia/2025/06/qwerrrrrr.png');
  const maslaImageUrl = getImageUrl('/matvmedia/2020/05/OIL_MOTUL_BG1.png');
  const rezervniChastiImageUrl = getImageUrl('/matvmedia/2020/05/d36f3291-e30b-4593-8ea9-5adc4e2beeb2-1024x1024.png');
  const batteriesLogoUrl = getImageUrl('/matvmedia/2020/05/logo.png');
  const motulLogoUrl = getImageUrl('/matvmedia/2020/05/motul.jpg');
  const arecaLogoUrl = getImageUrl('/matvmedia/2020/05/ARECA.jpg');
  const mitasLogoUrl = getImageUrl('/matvmedia/2020/05/mitas.jpg');

  return (
    <div className="min-h-screen">
      {/* TEST PAGE BANNER */}
      <div className="bg-yellow-400 text-black text-center py-2 px-4 font-bold text-sm sticky top-0 z-50 shadow-lg">
        ⚠️ TEST PAGE - <Link href="/" className="underline">Back to Main Site</Link>
      </div>

      {/* Modern Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 opacity-30">
          <DynamicImage
            src={bannerImageUrl}
            alt="МотоАТВ - качествено оборудване за АТВ"
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-primary/20 border border-primary rounded-full text-sm font-semibold mb-6">
              Качество и Надеждност от 2005
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Всичко за Вашето АТВ
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Резервни части, масла, гуми и аксесоари на супер цени с доставка до 48 часа
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#featured"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 shadow-lg text-center"
              >
                Разгледай Продукти
              </Link>
              <Link
                href="#categories"
                className="bg-white/10 backdrop-blur-sm border-2 border-white/50 hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all text-center"
              >
                Категории
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges - Modern Cards */}
      <section className="bg-white py-12 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Badge 1 */}
            <div className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-transparent border border-gray-100">
              <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Бърза Доставка</h3>
                <p className="text-gray-600 text-sm">До 48 часа до вашата врата</p>
              </div>
            </div>

            {/* Badge 2 */}
            <div className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-transparent border border-gray-100">
              <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Гарантирано Качество</h3>
                <p className="text-gray-600 text-sm">Само оригинални продукти</p>
              </div>
            </div>

            {/* Badge 3 */}
            <div className="flex items-start gap-4 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-transparent border border-gray-100">
              <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">Експертна Поддръжка</h3>
                <p className="text-gray-600 text-sm">Професионален сервиз и съвети</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories - Modern Card Grid */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Популярни Категории</h2>
            <p className="text-xl text-gray-600">Разгледайте нашата широка гама от продукти</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* ATV Category */}
            <Link href="/category/atv" className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
              <div className="aspect-[4/3] relative overflow-hidden">
                <DynamicImage
                  src={atvImageUrl}
                  alt="Мощни АТВ машини за всяко офроуд предизвикателство"
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">АТВ</h3>
                <p className="text-sm text-gray-200 mb-3">Машини за всяко предизвикателство</p>
                <span className="inline-block px-4 py-2 bg-white text-primary rounded-lg text-sm font-semibold">
                  Разгледай →
                </span>
              </div>
            </Link>

            {/* Trikolki */}
            <Link href="/category/trikolki" className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
              <div className="aspect-[4/3] relative overflow-hidden">
                <DynamicImage
                  src={trikolkiImageUrl}
                  alt="Стабилни моторни триколки - комфорт и издръжливост"
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Триколки</h3>
                <p className="text-sm text-gray-200 mb-3">Стабилност и комфорт</p>
                <span className="inline-block px-4 py-2 bg-white text-primary rounded-lg text-sm font-semibold">
                  Разгледай →
                </span>
              </div>
            </Link>

            {/* Oils */}
            <Link href="/category/masla" className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
              <div className="aspect-[4/3] relative overflow-hidden">
                <DynamicImage
                  src={maslaImageUrl}
                  alt="Висококачествени моторни масла Motul и ARECA"
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Масла</h3>
                <p className="text-sm text-gray-200 mb-3">Висококачествени масла</p>
                <span className="inline-block px-4 py-2 bg-white text-primary rounded-lg text-sm font-semibold">
                  Разгледай →
                </span>
              </div>
            </Link>

            {/* Parts */}
            <Link href="/category/rezervni-chasti" className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
              <div className="aspect-[4/3] relative overflow-hidden">
                <DynamicImage
                  src={rezervniChastiImageUrl}
                  alt="Оригинални резервни части за АТВ и триколки"
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Резервни Части</h3>
                <p className="text-sm text-gray-200 mb-3">Оригинални части</p>
                <span className="inline-block px-4 py-2 bg-white text-primary rounded-lg text-sm font-semibold">
                  Разгледай →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products - Horizontal Scroll */}
      <section id="featured" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Препоръчани Продукти</h2>
              <p className="text-gray-600">Най-добрите оферти за вас</p>
            </div>
            <Link
              href="/category/all"
              className="hidden md:flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
            >
              Виж Всички
              <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {products.length > 0 ? (
            <>
              {/* Desktop: Horizontal Scroll */}
              <div className="hidden md:block relative">
                <div className="overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  <div className="flex gap-6" style={{ width: 'max-content' }}>
                    {products.map((product) => (
                      <div key={product.id} className="w-72 flex-shrink-0">
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute right-0 top-0 bottom-4 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />
              </div>

              {/* Mobile: Grid */}
              <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
                {products.slice(0, 6).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Mobile View All Button */}
              <div className="md:hidden mt-8 text-center">
                <Link
                  href="/category/all"
                  className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
                >
                  Виж Всички Продукти
                  <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Няма налични продукти</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Защо Да Изберете Нас?</h2>
            <p className="text-xl text-white/80">Над 18 години опит в индустрията</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">1000+ Продукта</h3>
              <p className="text-white/80">Широка гама от части и аксесоари</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Най-Добри Цени</h3>
              <p className="text-white/80">Конкурентни цени за всички продукти</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">5000+ Клиенти</h3>
              <p className="text-white/80">Доверие и качество от години</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">48ч Доставка</h3>
              <p className="text-white/80">Бърза и сигурна доставка</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Работим с Водещи Марки</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Link href="/category/akumulatori" className="bg-white rounded-xl shadow-sm hover:shadow-md p-8 flex items-center justify-center transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={batteriesLogoUrl}
                  alt="Акумулатори и батерии за АТВ"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
            <Link href="/category/masla" className="bg-white rounded-xl shadow-sm hover:shadow-md p-8 flex items-center justify-center transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={motulLogoUrl}
                  alt="Motul - висококачествени моторни масла"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
            <Link href="/category/masla" className="bg-white rounded-xl shadow-sm hover:shadow-md p-8 flex items-center justify-center transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={arecaLogoUrl}
                  alt="ARECA - професионални моторни масла"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
            <Link href="/category/gumi-i-djanti" className="bg-white rounded-xl shadow-sm hover:shadow-md p-8 flex items-center justify-center transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={mitasLogoUrl}
                  alt="Mitas - гуми и джанти за АТВ"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Имате Въпроси?</h2>
            <p className="text-xl mb-8 text-gray-300">Свържете се с нас и нашите експерти ще ви помогнат</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+359899500975"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-bold text-lg transition-all inline-flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Обадете се
              </a>
              <Link
                href="#contact"
                className="bg-white/10 backdrop-blur-sm border-2 border-white/50 hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
              >
                Напишете ни
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Свържете се с нас</h2>
            <p className="text-gray-600">Ще се радваме да чуем от вас</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Информация за контакт</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Адрес</h4>
                    <p className="text-gray-600">4400 гр. Пазарджик, с. Главиница, ул. Първа №100</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Телефони</h4>
                    <p className="text-gray-600">
                      <a href="tel:+359899500975" className="hover:text-primary transition-colors">+359 899 500 975</a><br />
                      <a href="tel:+359888160284" className="hover:text-primary transition-colors">+359 888 160 284</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Работно време</h4>
                    <p className="text-gray-600">
                      Пон - Пет: 9:00 - 18:00<br />
                      Събота: 9:00 - 14:00<br />
                      Неделя: Почивен ден
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
