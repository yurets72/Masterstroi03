import { useSuccessModal } from '@/lib/leads';
import { LeadForm } from '@/lib/leads';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PrivacyModal } from '@/components/PrivacyModal';

export function Footer() {
  const { modal, show } = useSuccessModal();

  return (
    <footer id="contacts" className="bg-graphite-900 text-graphite-300">
      {/* Финальный призыв */}
      <div className="border-b border-graphite-800">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Остались вопросы? Перезвоним за 10 минут
            </h2>
            <p className="mt-3 text-graphite-400">
              Расскажем, какой дом подойдет под ваш лимит ДВ ипотеки, и
              подберём участок в Улан-Удэ или пригороде. Бесплатно и без
              обязательств.
            </p>
          </div>
          <div className="rounded-2xl bg-graphite-800 p-6 ring-1 ring-graphite-700">
            <LeadForm
              formType="callback"
              compact
              namePlaceholder="Ваше имя"
              buttonLabel="Перезвоните мне за 10 минут"
              onSubmitted={show}
            />
          </div>
        </div>
      </div>

      {/* Контакты */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white">МАСТЕРСТРОЙ-38</p>
          <p className="mt-1 text-sm text-graphite-400">
            Строительство домов из бруса и каркасных домов под ключ
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <a
              href="tel:+79244560975"
              className="flex items-center gap-2.5 font-semibold text-white transition hover:text-wood-400"
            >
              <Phone className="h-4 w-4 text-wood-500" />
              +7 (924) 456-09-75
            </a>
            <a
              href="tel:+79243530350"
              className="flex items-center gap-2.5 transition hover:text-wood-400"
            >
              <Phone className="h-4 w-4 text-graphite-600" />
              +7 (924) 353-03-50
            </a>
            <a
              href="mailto:ip.vlg03@yandex.ru"
              className="flex items-center gap-2.5 transition hover:text-wood-400"
            >
              <Mail className="h-4 w-4 text-graphite-600" />
              ip.vlg03@yandex.ru
            </a>
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-graphite-600" />
              г. Улан-Удэ и Республика Бурятия
            </p>
          </div>
        </div>

        <div className="text-sm">
          <p className="font-semibold text-white">ДВ ипотека 2%</p>
          <ul className="mt-4 space-y-2.5">
            <li>Лимит до 6 000 000 ₽</li>
            <li>Первоначальный взнос — 0 ₽ или маткапитал</li>
            <li>Работаем через эскроу-счета</li>
            <li>Аккредитация: Сбер, ВТБ, АТБ, Дом.РФ</li>
          </ul>
        </div>

        <div className="rounded-xl bg-graphite-800 p-5 text-xs leading-relaxed text-graphite-400 ring-1 ring-graphite-700">
          <p className="mb-3 font-semibold text-graphite-200">
            Юридические реквизиты
          </p>
          <p>ООО «МАСТЕРСТРОЙ-38»</p>
          <p className="mt-2">
            Юридический адрес: 664038, Иркутская область, м.р-н Иркутский,
            с.п. Молодежное, п. Новая Разводная, ул. Светлая, зд. 38
          </p>
          <p className="mt-2">ИНН 3808291290 / КПП 380801001</p>
          <p>ОГРН 1253800003401 / ОКПО 61411065</p>
          <p className="mt-2">
            Директор: Волгушев Илья Михайлович (действует на основании Устава)
          </p>
        </div>
      </div>

      <div className="border-t border-graphite-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-graphite-500 sm:px-6 md:flex-row">
          <p>© {new Date().getFullYear()} ООО «МАСТЕРСТРОЙ-38». Все права защищены.</p>
          <PrivacyModal />
        </div>
      </div>
      {modal}
    </footer>
  );
}
