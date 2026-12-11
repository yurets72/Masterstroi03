import { useState } from 'react';
import { scrollToId } from '@/lib/modal-context';
import { useLeadModal } from '@/lib/lead-modal-context';
import { CalendarCheck, Ruler, ShieldCheck, Wallet } from 'lucide-react';

const HERO_IMG =
  'https://images.pexels.com/photos/7031411/pexels-photo-7031411.jpeg?auto=compress&cs=tinysrgb&w=1200';

const BULLETS = [
  {
    icon: Wallet,
    text: 'Фиксированная цена в договоре до 6 млн ₽',
  },
  {
    icon: CalendarCheck,
    text: 'Срок строительства от 3 месяцев',
  },
  {
    icon: ShieldCheck,
    text: 'Ипотека без первоначального взноса (или с маткапиталом)',
  },
];

export function Hero() {
  const open = useLeadModal();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f7f4ef] to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pine-200 bg-pine-50 px-4 py-1.5 text-sm font-semibold text-pine-700">
            <ShieldCheck className="h-4 w-4" />
            Аккредитованный подрядчик · Работаем через эскроу-счета
          </div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-graphite-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            Строительство домов из бруса и каркасных домов в Улан-Удэ под ДВ
            ипотеку до 6 млн ₽
          </h1>
          <p className="mt-5 text-base leading-relaxed text-graphite-600 sm:text-lg">
            Уложимся в лимит программы без скрытых доплат. Строим с учетом
            морозов Бурятии до −45°C. Поможем с одобрением ипотеки под 2%.
          </p>
          <ul className="mt-7 grid gap-3">
            {BULLETS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-wood-100 text-wood-700">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-graphite-800">{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => scrollToId('quiz')}
              className="rounded-lg bg-wood-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-wood-700 active:scale-[0.99]"
            >
              Подобрать проект под мой бюджет
            </button>
            <button
              onClick={() => scrollToId('projects')}
              className="rounded-lg border border-graphite-300 bg-white px-7 py-3.5 font-semibold text-graphite-800 transition hover:border-graphite-400 hover:bg-graphite-50"
            >
              Смотреть проекты
            </button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-graphite-500">
            <Ruler className="h-4 w-4 text-wood-600" />
            Бесплатный расчёт сметы и подборка проектов под ваш лимит — за 1 день
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <img
              src={HERO_IMG}
              alt="Современный деревянный дом, построенный МАСТЕРСТРОЙ-38 в Улан-Удэ"
              className="h-64 w-full object-cover sm:h-80 lg:h-[30rem]"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-5 left-4 rounded-xl bg-white px-5 py-3.5 shadow-lg ring-1 ring-graphite-100 sm:left-6">
            <p className="text-xl font-extrabold text-pine-700">2%</p>
            <p className="text-xs text-graphite-500">
              ставка по ДВ ипотеке
              <br />
              на 20 лет
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
