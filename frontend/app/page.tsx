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
  title: 'Начало',
  description: 'MotoATV - водещ доставчик и сервиз на качествено оборудване за АТВ, триколки, електрически тротинетки и детски акумулаторни коли. Разгледайте нашата широка гама от резервни части, акумулатори, батерии, масла и гуми на супер цени.',
  openGraph: {
    title: 'MotoATV - Качествено оборудване и сервиз за АТВ, триколки, електрически тротинетки и детски акумулаторни коли.',
    description: 'Вашата дестинация за АТВ, триколки, електрически тротинетки и детски акумулаторни коли. Предлагаме широка гама от резервни части, акумулатори, батерии, масла и гуми на супер цени.',
    type: 'website',
  },
};

export default async function Home() {
  const [products, categories] = await Promise.all([getProducts(8), getCategories()]);
  const t = await getTranslations('home');

  // Get only parent categories (no parent_category_id) for the main category buttons
  const mainCategories = categories
    .filter(cat => !cat.parent_category_id)
    .sort((a, b) => (a.rank || 0) - (b.rank || 0))
    .slice(0, 5);

  // Generate all image URLs server-side for SEO
  const bannerImageUrl = getImageUrl('/matvmedia/2025/06/banner_image1.png');
  const atvImageUrl = getImageUrl('/matvmedia/2020/05/kymco-150-cc-atv-11549743903lkpe18dey0-1.png');
  const trikolkiImageUrl = getImageUrl('/matvmedia/2025/06/qwerrrrrr.png');
  const maslaImageUrl = getImageUrl('/matvmedia/2020/05/OIL_MOTUL_BG1.png');
  const rezervniChastiImageUrl = getImageUrl('/matvmedia/2020/05/d36f3291-e30b-4593-8ea9-5adc4e2beeb2-1024x1024.png');
  const accessoriesImageUrl = getImageUrl('/matvmedia/2020/05/parts_cat_bg-1.jpg');
  const batteriesLogoUrl = getImageUrl('/matvmedia/2020/05/logo.png');
  const motulLogoUrl = getImageUrl('/matvmedia/2020/05/motul.jpg');
  const arecaLogoUrl = getImageUrl('/matvmedia/2020/05/ARECA.jpg');
  const mitasLogoUrl = getImageUrl('/matvmedia/2020/05/mitas.jpg');

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-dark to-primary text-white overflow-hidden">
        <div className="absolute inset-0">
          <DynamicImage
            src={bannerImageUrl}
            alt="МотоАТВ - водещ доставчик на качествено оборудване за АТВ и триколки"
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/60 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              {t('heroTitle')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto drop-shadow-md">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#featured"
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block shadow-lg"
              >
                {t('shopNow')}
              </Link>
              <Link
                href="#categories"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors inline-block shadow-lg"
              >
                {t('browseCategories')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Info Bar */}
      <section className="bg-gray-100 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm text-gray-700">4400 гр. Пазарджик, с. Главиница, ул. Първа №100</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-sm text-gray-700 font-semibold">Доставките стават в срок до 48 часа!</span>
            </div>
            <div className="flex items-center justify-center md:justify-end gap-2">
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm text-gray-700">+359 899 500 975 | +359 888 160 284</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection Grid */}
      <section className="py-8 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Нашите категории</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:h-[400px] overflow-hidden rounded-lg shadow-lg">
            {/* Left Column - ATV (4/6) & Trikolki (2/6) */}
            <div className="grid grid-rows-2 lg:grid-rows-3 gap-0 lg:h-full lg:border-r lg:border-white/20">
              {/* ATV - Takes 2/3 of height (row-span-2) */}
              <Link href="/category/atv" className="group relative overflow-hidden hover:brightness-110 transition-all duration-300 lg:row-span-2 aspect-[3/2] lg:aspect-auto border-b border-white/20">
                <div className="absolute inset-0">
                  <DynamicImage
                    src={atvImageUrl}
                    alt="Мощни и издръжливи АТВ машини за всяко офроуд предизвикателство"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>
                <div className="relative h-full flex flex-col justify-end p-4 lg:p-5">
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-1">АТВ</h3>
                  <p className="text-gray-200 text-xs lg:text-sm">
                    Мощни и издръжливи АТВ машини за всяко офроуд предизвикателство
                  </p>
                </div>
              </Link>

              {/* Trikolki - Takes 1/3 of height (row-span-1) */}
              <Link href="/category/trikolki" className="group relative overflow-hidden hover:brightness-110 transition-all duration-300 lg:row-span-1 aspect-[3/2] lg:aspect-auto border-b border-white/20 lg:border-b-0">
                <div className="absolute inset-0">
                  <DynamicImage
                    src={trikolkiImageUrl}
                    alt="Стабилни моторни триколки за всеки път"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>
                <div className="relative h-full flex flex-col justify-end p-4">
                  <h3 className="text-lg lg:text-xl font-bold text-white mb-1">Триколки</h3>
                  <p className="text-gray-200 text-xs">
                    Стабилни моторни триколки за всеки път
                  </p>
                </div>
              </Link>
            </div>

            {/* Right Column - 3 Equal Boxes */}
            <div className="grid grid-rows-3 gap-0 lg:h-full">
              {/* Masla - 1/3 height */}
              <Link href="/category/masla" className="group relative overflow-hidden hover:brightness-110 transition-all duration-300 aspect-[3/2] lg:aspect-auto border-b border-white/20">
                <div className="absolute inset-0">
                  <DynamicImage
                    src={maslaImageUrl}
                    alt="Качествени моторни масла Motul и ARECA за моторни превозни средства"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </div>
                <div className="relative h-full flex flex-col justify-center p-4">
                  <h3 className="text-lg lg:text-xl font-bold text-white mb-1">Масла</h3>
                  <p className="text-gray-200 text-xs">
                    Моторни масла за моторни превозни средства
                  </p>
                </div>
              </Link>

              {/* Rezervni Chasti - 1/3 height */}
              <Link href="/category/rezervni-chasti" className="group relative overflow-hidden hover:brightness-110 transition-all duration-300 aspect-[3/2] lg:aspect-auto border-b border-white/20">
                <div className="absolute inset-0">
                  <DynamicImage
                    src={rezervniChastiImageUrl}
                    alt="Резервни части за АТВ и триколки - дълготрайност и надеждност"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </div>
                <div className="relative h-full flex flex-col justify-center p-4">
                  <h3 className="text-lg lg:text-xl font-bold text-white mb-1">Резервни части</h3>
                  <p className="text-gray-200 text-xs">
                    Резервни части за дълготрайност и надеждност
                  </p>
                </div>
              </Link>

              {/* Accessories - 1/3 height */}
              <Link href="/category/accessories" className="group relative overflow-hidden hover:brightness-110 transition-all duration-300 aspect-[3/2] lg:aspect-auto">
                <div className="absolute inset-0">
                  <DynamicImage
                    src={accessoriesImageUrl}
                    alt="Професионални аксесоари за АТВ и триколки - комфорт, защита и стил"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </div>
                <div className="relative h-full flex flex-col justify-center p-4">
                  <h3 className="text-lg lg:text-xl font-bold text-white mb-1">Аксесоари</h3>
                  <p className="text-gray-200 text-xs">
                    Професионални аксесоари за АТВ и триколки - комфорт, защита и стил
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">{t('featuredProducts')}</h2>
            <Link
              href="/category/all"
              className="text-primary hover:text-primary-dark font-semibold flex items-center gap-2"
            >
              {t('viewAll')}
              <svg
                className="w-5 h-5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Пазарувай по категории
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.handle}`}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-900 hover:text-primary transition-colors">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="text-sm text-gray-600 mt-2">{category.description}</p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Контакти</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-stretch">
            {/* Contact Information */}
            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Информация за контакт</h3>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg
                      className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900">Адрес</h4>
                      <p className="text-gray-700">4400 гр. Пазарджик<br />с. Главиница, ул. Първа №100</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <svg
                      className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900">Телефони</h4>
                      <p className="text-gray-700">
                        <a href="tel:+359899500975" className="hover:text-primary transition-colors">+359 899 500 975</a>
                        <br />
                        <a href="tel:+359888160284" className="hover:text-primary transition-colors">+359 888 160 284</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <svg
                      className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900">Работно време</h4>
                      <p className="text-gray-700">
                        Понеделник - Петък: 11:00 - 18:00<br />
                        Събота: 10:00 - 14:00<br />
                        Неделя: Почивен ден
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden flex-1">
                <h3 className="text-2xl font-semibold text-gray-900 p-6 pb-4">Нашето местоположение</h3>
                <div className="w-full h-80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2974.1!2d24.3334!3d42.1955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDExJzQzLjgiTiAyNMKwMjAnMDAuMiJF!5e0!3m2!1sen!2sbg!4v1234567890123"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="MotoATV Location"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="flex">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Partners / Suppliers Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Нашите доставчици</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Link href="/category/akumulatori" className="bg-white rounded-lg shadow-md p-8 flex items-center justify-center hover:shadow-xl transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={batteriesLogoUrl}
                  alt="Акумулатори и батерии за АТВ и електрически превозни средства"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
            <Link href="/category/masla" className="bg-white rounded-lg shadow-md p-8 flex items-center justify-center hover:shadow-xl transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={motulLogoUrl}
                  alt="Motul - висококачествени моторни масла"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
            <Link href="/category/masla" className="bg-white rounded-lg shadow-md p-8 flex items-center justify-center hover:shadow-xl transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={arecaLogoUrl}
                  alt="ARECA - професионални моторни масла"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
            <Link href="/category/gumi-i-djanti" className="bg-white rounded-lg shadow-md p-8 flex items-center justify-center hover:shadow-xl transition-shadow">
              <div className="relative w-full aspect-video">
                <DynamicImage
                  src={mitasLogoUrl}
                  alt="Mitas - гуми и джанти за АТВ и триколки"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">{t('readyToRide')}</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('discoverRange')}
          </p>
          <Link
            href="#featured"
            className="bg-primary hover:bg-primary-dark px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
          >
            {t('startShopping')}
          </Link>
        </div>
      </section>
    </div>
  );
}
