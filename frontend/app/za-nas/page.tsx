import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'За Нас',
  description: 'Научете повече за MotoATV - вашият надежден партньор за АТВ, триколки, електрически тротинетки и акумулаторни коли.',
  openGraph: {
    title: 'За Нас | MotoATV',
    description: 'Научете повече за MotoATV - вашият надежден партньор за АТВ, триколки, електрически тротинетки и акумулаторни коли.',
    type: 'website',
  },
};

export default async function ZaNasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">За Нас</h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Добре дошли в MotoATV</h2>
            <p className="text-gray-700 mb-4">
              MotoATV е водещ доставчик на качествено оборудване и сервиз за АТВ, триколки,
              електрически тротинетки и детски акумулаторни коли в България. С над 18 години
              опит в бранша, ние сме изградили репутация на надежден партньор за хиляди
              доволни клиенти.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Нашата Мисия</h2>
            <p className="text-gray-700 mb-4">
              Нашата мисия е да предоставим на нашите клиенти най-добрите продукти и услуги
              в областта на мотоциклетите, АТВ-тата и превозните средства. Работим само с
              проверени и доверени производители и марки като Motul, ARECA, Mitas и други,
              за да гарантираме качеството на всеки продукт, който предлагаме.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Какво Предлагаме</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Широка гама от резервни части за АТВ и триколки</li>
              <li>Висококачествени моторни масла (Motul, ARECA)</li>
              <li>Гуми и джанти за всички типове терени</li>
              <li>Акумулатори и батерии с дълъг живот</li>
              <li>Професионални аксесоари за безопасност и комфорт</li>
              <li>Експертен сервиз и техническа поддръжка</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Защо Да Изберете Нас</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Опит и Експертиза</h3>
                <p className="text-gray-700">
                  Над 18 години опит в бранша и дълбоки познания за всеки продукт,
                  който предлагаме.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Качество и Надеждност</h3>
                <p className="text-gray-700">
                  Работим само с проверени марки и гарантираме качеството на всеки продукт.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Бърза Доставка</h3>
                <p className="text-gray-700">
                  Доставка до 48 часа до всяка точка на страната с проверени куриерски фирми.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Професионална Поддръжка</h3>
                <p className="text-gray-700">
                  Нашият екип от специалисти е винаги на разположение за консултации и помощ.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Нашият Екип</h2>
            <p className="text-gray-700 mb-4">
              Ние сме екип от ентусиасти и професионалисти, обединени от страстта си към
              мотоциклетите и превозните средства. Всеки член от екипа ни притежава дълбоки
              познания и богат опит, което ни позволява да предоставяме най-доброто обслужване
              на нашите клиенти.
            </p>
          </section>

          <section className="mb-8 bg-primary/10 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Свържете се с Нас</h2>
            <p className="text-gray-700 mb-4">
              Ако имате въпроси или искате да научите повече за нашите продукти и услуги,
              не се колебайте да се свържете с нас. Нашият екип е винаги готов да ви помогне!
            </p>
            <div className="space-y-2">
              <p className="text-gray-700">
                <strong>Телефон:</strong> +359 899 500 975 | +359 888 160 284
              </p>
              <p className="text-gray-700">
                <strong>Адрес:</strong> 4400 гр. Пазарджик, с. Главиница, ул. Първа №100
              </p>
              <p className="text-gray-700">
                <strong>Работно време:</strong> Понеделник - Петък: 11:00 - 18:00 | Събота: 10:00 - 14:00
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
