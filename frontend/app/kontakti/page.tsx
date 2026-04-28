import ContactForm from '@/components/contact-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Контакти',
  description: 'Свържете се с MotoATV за въпроси, поръчки и консултации. Намерете нашите контактни данни и работно време.',
  openGraph: {
    title: 'Контакти | MotoATV',
    description: 'Свържете се с MotoATV за въпроси, поръчки и консултации.',
    type: 'website',
  },
};

export default function KontaktiPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Контакти</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-stretch">
        {/* Contact Information */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Информация за контакт</h2>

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
                  <h3 className="font-semibold text-gray-900">Адрес</h3>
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
                  <h3 className="font-semibold text-gray-900">Телефони</h3>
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
                  <h3 className="font-semibold text-gray-900">Работно време</h3>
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
            <h2 className="text-2xl font-semibold text-gray-900 p-6 pb-4">Нашето местоположение</h2>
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

      {/* Additional Information */}
      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Как да ни намерите</h2>
        <p className="text-gray-700 mb-4">
          Нашият магазин и сервиз се намират в с. Главиница, община Пазарджик.
          Лесно достъпни сме както с лек автомобил, така и с по-големи превозни средства.
        </p>
        <p className="text-gray-700">
          За по-големи поръчки или специални консултации, моля предварително да се
          свържете с нас на посочените телефони, за да сме сигурни, че ще можем да
          ви обслужим в най-кратки срокове.
        </p>
      </div>
    </div>
  );
}
