import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Услуги',
  description: 'Открийте всички услуги, които MotoATV предлага - от сервиз и ремонт до продажба на части и консултации за АТВ и триколки.',
  openGraph: {
    title: 'Услуги | MotoATV',
    description: 'Открийте всички услуги, които MotoATV предлага - от сервиз и ремонт до продажба на части и консултации.',
    type: 'website',
  },
};

export default function UslugiPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Нашите Услуги</h1>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          MotoATV предлага пълна гама от услуги за вашите АТВ, триколки, електрически тротинетки
          и детски акумулаторни коли. Разчитайте на нашия опит и професионализъм.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Service 1 */}
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Сервиз и Ремонт</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Професионален сервиз и ремонт на АТВ, триколки и електрически превозни средства.
              Нашите механици имат богат опит и работят с най-съвременно оборудване.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Профилактични прегледи</li>
              <li>Двигателен ремонт</li>
              <li>Смяна на масла и филтри</li>
              <li>Диагностика и отстраняване на повреди</li>
              <li>Ремонт на спирачна система</li>
            </ul>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Резервни Части</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Предлагаме широка гама от оригинални и качествени резервни части за всички
              популярни марки и модели АТВ и триколки.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Оригинални части от производителя</li>
              <li>Качествени алтернативи</li>
              <li>Двигателни части</li>
              <li>Електрически компоненти</li>
              <li>Гуми и джанти</li>
            </ul>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Акумулатори и Батерии</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Специализирани в продажбата и смяната на акумулатори за АТВ, електрически
              тротинетки и детски превозни средства.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Високоефективни акумулатори</li>
              <li>Литиево-йонни батерии</li>
              <li>Смяна и диагностика</li>
              <li>Консултации за оптимален избор</li>
              <li>Гаранционно обслужване</li>
            </ul>
          </div>

          {/* Service 4 */}
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Консултации</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Експертни съвети и консултации за избор на правилните продукти и поддръжка
              на вашите превозни средства.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Подбор на подходящи части</li>
              <li>Съвети за поддръжка</li>
              <li>Оценка на техническо състояние</li>
              <li>Препоръки за подобрения</li>
              <li>Помощ при избор на масла и гуми</li>
            </ul>
          </div>

          {/* Service 5 */}
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Гаранционно Обслужване</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Пълно гаранционно и следгаранционно обслужване на продадени от нас продукти
              и превозни средства.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Гаранционни ремонти</li>
              <li>Безплатни прегледи в гаранционния период</li>
              <li>Оригинални резервни части</li>
              <li>Бърза обработка на рекламации</li>
              <li>Професионално обслужване</li>
            </ul>
          </div>

          {/* Service 6 */}
          <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Бърза Доставка</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Предлагаме бърза и надеждна доставка на резервни части и аксесоари до
              всяка точка на страната.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Доставка до 48 часа</li>
              <li>Проверка на продукта при получаване</li>
              <li>Наложен платеж</li>
              <li>Доставка до офис на Еконт</li>
              <li>Безплатна доставка при поръчки над определена сума</li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-primary-dark rounded-lg shadow-xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Имате нужда от наши услуги?</h2>
          <p className="text-xl mb-6 opacity-90">
            Свържете се с нас за консултация или запазване на час за сервиз
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/kontakti"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
            >
              Свържи се с нас
            </Link>
            <a
              href="tel:+359899500975"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors inline-block"
            >
              Обади се сега
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
