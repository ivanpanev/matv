import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Условия за ползване',
  description: 'Общи условия за ползване на МотоАТВ. Правила и условия за използване на нашия уебсайт и услуги.',
  robots: {
    index: true,
    follow: true,
  },
};

export default async function TermsOfUsePage() {
  const t = await getTranslations('terms');

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Условия за ползване</h1>

      <div className="prose prose-gray max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Общи условия</h2>
          <p className="text-gray-700 leading-relaxed">
            Добре дошли в MotoATV. Като използвате нашия уебсайт, Вие приемате тези условия за ползване в пълния им обем.
            Ако не сте съгласни с тези условия, моля не използвайте този уебсайт. MotoATV си запазва правото да променя
            тези условия по всяко време без предизвестие.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Продукти и цени</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Всички продукти, предлагани на този уебсайт, са обект на наличност. Цените са посочени в евро (EUR) и
            български лева (BGN) и включват ДДС, освен ако не е посочено друго.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Запазваме си правото да променяме цените по всяко време без предизвестие. Цените, валидни към момента на
            поръчката, ще бъдат приложени към Вашата покупка.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Поръчки</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Когато направите поръчка чрез нашия уебсайт, Вие приемате да предоставите точна и пълна информация. Всички
            поръчки подлежат на приемане от наша страна.
          </p>
          <p className="text-gray-700 leading-relaxed">
            След като направите поръчка, ще получите имейл за потвърждение с детайли за поръчката. Договорът между нас
            ще бъде сключен, когато изпратим продуктите.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Плащане</h2>
          <p className="text-gray-700 leading-relaxed">
            Приемаме следните методи на плащане:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mt-3">
            <li>Плащане при доставка (наложен платеж)</li>
            <li>Банков превод</li>
            <li>Кредитна/дебитна карта</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mt-3">
            Всички плащания трябва да бъдат извършени в пълен размер преди доставката на продуктите, освен при наложен платеж.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Доставка</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Доставките се извършват чрез куриерска фирма в срок до 48 часа от потвърждаването на поръчката за територията
            на България.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            Цените за доставка варират в зависимост от теглото и размера на продуктите, както и от Вашето местоположение.
            Точната цена ще бъде показана при оформянето на поръчката.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Не носим отговорност за забавяния в доставката, причинени от обстоятелства извън нашия контрол.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Право на отказ</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Съгласно Закона за защита на потребителите, имате право да се откажете от договора в 14-дневен срок без да
            посочвате причина. Срокът за отказ изтича след 14 дни от деня, в който Вие или посочено от Вас трето лице
            (различно от превозвача) е придобило физическо владение върху стоката.
          </p>
          <p className="text-gray-700 leading-relaxed">
            За да упражните правото на отказ, трябва да ни уведомите чрез ясно изявление. Продуктите трябва да бъдат
            върнати в оригиналната им опаковка и в състояние, позволяващо препродажбата им.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Гаранция</h2>
          <p className="text-gray-700 leading-relaxed">
            Всички продукти се продават с гаранция съгласно българското законодателство. Гаранционните условия варират
            в зависимост от производителя и продукта. Подробна информация за гаранцията можете да намерите в документацията,
            придружаваща продукта.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Интелектуална собственост</h2>
          <p className="text-gray-700 leading-relaxed">
            Съдържанието на този уебсайт, включително текст, графики, логота, изображения и софтуер, е собственост на
            MotoATV и е защитено от закони за авторско право. Не можете да използвате, копирате или разпространявате
            никакво съдържание без нашето предварително писмено разрешение.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Ограничение на отговорността</h2>
          <p className="text-gray-700 leading-relaxed">
            В максимална степен, разрешена от приложимото право, MotoATV не носи отговорност за каквито и да е косвени,
            случайни, специални или последващи щети, произтичащи от използването на нашия уебсайт или продукти.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Приложимо право</h2>
          <p className="text-gray-700 leading-relaxed">
            Тези условия се уреждат от и тълкуват в съответствие с законите на Република България. Всички спорове,
            произтичащи от или свързани с тези условия, ще бъдат разглеждани от компетентните български съдилища.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Контакт</h2>
          <p className="text-gray-700 leading-relaxed">
            Ако имате въпроси относно тези условия за ползване, моля свържете се с нас на:<br />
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
