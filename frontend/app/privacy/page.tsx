import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Декларация за поверителност',
  description: 'Политика за поверителност на МотоАТВ. Информация за обработка на лични данни и защита на личната информация.',
  robots: {
    index: true,
    follow: true,
  },
};

export default async function PrivacyPolicyPage() {
  const t = await getTranslations('privacy');

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Декларация за поверителност</h1>

      <div className="prose prose-gray max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Общи положения</h2>
          <p className="text-gray-700 leading-relaxed">
            MotoATV (&quot;ние&quot;, &quot;нас&quot;, &quot;нашият&quot;) зачита Вашата поверителност и се ангажира да защитава личните Ви данни.
            Тази декларация за поверителност ще Ви информира как обработваме Вашите лични данни, когато посещавате нашия уебсайт
            и ще Ви информира за Вашите права по отношение на поверителността.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Данни, които събираме</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Може да събираме, използваме, съхраняваме и прехвърляме различни видове лични данни за Вас, които сме групирали по следния начин:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Данни за идентичност: име, фамилия</li>
            <li>Данни за контакт: имейл адрес, телефонен номер, адрес за доставка</li>
            <li>Данни за транзакции: детайли за поръчки и плащания</li>
            <li>Технически данни: IP адрес, данни за браузъра, часова зона</li>
            <li>Данни за профил: потребителско име, покупки, предпочитания</li>
            <li>Данни за използване: информация как използвате нашия уебсайт</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Как използваме Вашите данни</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Използваме Вашите лични данни само когато законът ни разрешава. Най-често ще използваме Вашите лични данни в следните случаи:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>За изпълнение на договор, сключен с Вас (обработка на поръчки)</li>
            <li>Когато е необходимо за нашите легитимни интереси (подобряване на услугите)</li>
            <li>Когато трябва да спазим правно или регулаторно задължение</li>
            <li>За комуникация относно Вашите поръчки и запитвания</li>
            <li>За подобряване на нашите услуги и функционалност на уебсайта</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Споделяне на данни</h2>
          <p className="text-gray-700 leading-relaxed">
            Може да споделяме Вашите лични данни с куриерски фирми за целите на доставката, с платежни процесори за
            обработка на плащания, и с правоприлагащи органи, когато това е изискано по закон. Не продаваме Вашите
            лични данни на трети страни.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Сигурност на данните</h2>
          <p className="text-gray-700 leading-relaxed">
            Приложили сме подходящи мерки за сигурност, за да предотвратим случайна загуба, използване или достъп до
            Вашите лични данни по неразрешен начин. Освен това, ограничаваме достъпа до Вашите лични данни само на
            служители, които имат нужда да ги знаят.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Вашите права</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Съгласно Общия регламент за защита на данните (GDPR), имате право на:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Достъп до Вашите лични данни</li>
            <li>Коригиране на неточни данни</li>
            <li>Изтриване на Вашите данни</li>
            <li>Възражение срещу обработка на Вашите данни</li>
            <li>Ограничаване на обработката</li>
            <li>Преносимост на данните</li>
            <li>Оттегляне на съгласие</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Срок на съхранение</h2>
          <p className="text-gray-700 leading-relaxed">
            Ще съхраняваме Вашите лични данни само толкова дълго, колкото е необходимо, за да изпълним целите, за които
            сме ги събрали, включително за целите на удовлетворяване на каквито и да е законови, счетоводни или
            отчетни изисквания.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Контакт</h2>
          <p className="text-gray-700 leading-relaxed">
            Ако имате въпроси относно тази декларация за поверителност или искате да упражните някое от Вашите права,
            моля свържете се с нас на:<br />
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
