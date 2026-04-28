import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Политика за бисквитки',
  description: 'Политика за бисквитки на МотоАТВ. Информация за използването на бисквитки на нашия уебсайт.',
  robots: {
    index: true,
    follow: true,
  },
};

export default async function CookiePolicyPage() {
  const t = await getTranslations('cookies');

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Политика за бисквитки</h1>

      <div className="prose prose-gray max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Какво са бисквитките?</h2>
          <p className="text-gray-700 leading-relaxed">
            Бисквитките са малки текстови файлове, които се поставят на Вашето устройство (компютър, таблет или мобилен
            телефон), когато посещавате уебсайт. Бисквитките се използват широко, за да накарат уебсайтовете да работят
            по-ефективно, както и да предоставят информация на собствениците на сайта.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Как използваме бисквитки?</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Използваме бисквитки за следните цели:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Да Ви разпознаваме, когато посещавате нашия уебсайт</li>
            <li>Да запомняме съдържанието на Вашата пазарска количка</li>
            <li>Да подобряваме скоростта и сигурността на сайта</li>
            <li>Да персонализираме съдържанието според Вашите предпочитания</li>
            <li>Да анализираме как посетителите използват нашия уебсайт</li>
            <li>Да показваме релевантна реклама</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Видове бисквитки, които използваме</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3.1. Необходими бисквитки</h3>
              <p className="text-gray-700 leading-relaxed">
                Тези бисквитки са абсолютно необходими за работата на уебсайта. Те Ви позволяват да навигирате из
                сайта и да използвате неговите функции, като например достъп до защитени области. Без тези бисквитки
                някои услуги не могат да бъдат предоставени.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3.2. Функционални бисквитки</h3>
              <p className="text-gray-700 leading-relaxed">
                Тези бисквитки позволяват на уебсайта да запомня направените от Вас избори (като Вашето потребителско
                име, език или регион) и да предостави подобрени, по-персонализирани функции. Например, уебсайт може да
                Ви предостави местни прогнози за времето или информация за трафика, като съхранява в бисквитка региона,
                в който се намирате в момента.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3.3. Аналитични бисквитки</h3>
              <p className="text-gray-700 leading-relaxed">
                Тези бисквитки ни позволяват да разпознаваме и да броим посетителите и да виждаме как те се движат из
                нашия уебсайт. Това ни помага да подобрим начина, по който работи уебсайтът ни, например като гарантираме,
                че потребителите лесно намират това, което търсят.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">3.4. Рекламни бисквитки</h3>
              <p className="text-gray-700 leading-relaxed">
                Тези бисквитки се използват за доставяне на реклами, които са по-релевантни за Вас и Вашите интереси.
                Те също така се използват, за да ограничат броя пъти, в които виждате дадена реклама, както и да помогнат
                за измерване на ефективността на рекламната кампания.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Бисквитки на трети страни</h2>
          <p className="text-gray-700 leading-relaxed">
            В някои случаи използваме и бисквитки, предоставени от доверени трети страни. Следните секции детайлизират
            бисквитките на трети страни, с които може да се сблъскате чрез този сайт:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mt-3">
            <li>Google Analytics - за анализ на трафика</li>
            <li>Google Maps - за показване на нашето местоположение</li>
            <li>Социални мрежи (Facebook, Instagram) - за споделяне на съдържание</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Управление на бисквитките</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Можете да контролирате и/или изтриете бисквитките, както желаете. Можете да изтриете всички бисквитки,
            които вече са на Вашия компютър, и можете да настроите повечето браузъри да предотвратяват поставянето им.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Имайте предвид обаче, че ако направите това, може да се наложи ръчно да коригирате някои предпочитания
            всеки път, когато посещавате сайт, и някои услуги и функции може да не работят правилно.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Промени в политиката</h2>
          <p className="text-gray-700 leading-relaxed">
            Можем да актуализираме тази политика за бисквитки от време на време. Всички промени ще бъдат публикувани на
            тази страница. Моля, проверявайте редовно за актуализации.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Контакт</h2>
          <p className="text-gray-700 leading-relaxed">
            Ако имате въпроси относно нашата политика за бисквитки, моля свържете се с нас на:<br />
            Телефон: +359 899 500 975 | +359 888 160 284<br />
            Адрес: 4400 гр. Пазарджик, с. Главиница, ул. Първа №100
          </p>
        </section>

        <section>
          <p className="text-gray-600 text-sm mt-8">
            Последна актуализация: Декември 2025
          </p>
        </section>
      </div>
    </div>
  );
}
