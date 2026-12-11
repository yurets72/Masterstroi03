import { useLeadModal } from '@/lib/lead-modal-context';
import { Flame, Home, Snowflake, Timer, Wallet } from 'lucide-react';

export function TechCompare() {
  const { open } = useLeadModal();

  const rows = [
    {
      icon: Flame,
      criterion: 'Теплоэффективность зимой',
      brus: 'Брус 180×180 с дополнительным утеплением — держит тепло при правильной конопатке',
      karkas: 'Утепление 200–250 мм — оптимально для морозов Улан-Удэ до −45°C',
      winner: 'karkas' as const,
    },
    {
      icon: Timer,
      criterion: 'Сроки заезда',
      brus: 'Усадка 6–12 месяцев до чистовой отделки и заезда',
      karkas: 'Заезд сразу после сборки — усадка не требуется',
      winner: 'karkas' as const,
    },
    {
      icon: Wallet,
      criterion: 'Стоимость в рамках лимита 6 млн ₽',
      brus: 'От 4 850 000 ₽ — большой выбор проектов под лимит',
      karkas: 'От 5 300 000 ₽ — отделка и инженерия уже в смете',
      winner: 'both' as const,
    },
    {
      icon: Home,
      criterion: 'Экология и микроклимат',
      brus: 'Массив дерева «дышит», естественный микроклимат',
      karkas: 'Деревянный каркас + минеральная вата, паропрониаемый пирог стены',
      winner: 'both' as const,
    },
  ];

  return (
    <section id="tech" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-graphite-900 sm:text-3xl">
            Брус или Каркас — что выбрать для Бурятии?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-graphite-600">
            Честно сравниваем технологии с учётом климата Улан-Удэ и лимита
            Дальневосточной ипотеки.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-graphite-100 shadow-sm">
          {/* Шапка таблицы */}
          <div className="hidden grid-cols-[1.1fr_1.4fr_1.4fr] bg-graphite-900 text-white md:grid">
            <div className="flex items-center gap-2 px-5 py-4 text-sm font-semibold uppercase tracking-wide text-graphite-300">
              <Snowflake className="h-4 w-4" />
              Критерий
            </div>
            <div className="px-5 py-4 font-bold">Дом из бруса</div>
            <div className="flex items-center gap-2 bg-pine-800/60 px-5 py-4 font-bold">
              Каркасный дом
              <span className="rounded-full bg-pine-500 px-2 py-0.5 text-xs font-semibold text-white">
                хит для климата Бурятии
              </span>
            </div>
          </div>

          {rows.map(({ icon: Icon, criterion, brus, karkas, winner }) => (
            <div
              key={criterion}
              className="grid border-t border-graphite-100 md:grid-cols-[1.1fr_1.4fr_1.4fr]"
            >
              <div className="flex items-center gap-2.5 px-5 py-4 font-semibold text-graphite-900">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-wood-100 text-wood-700">
                  <Icon className="h-4 w-4" />
                </span>
                {criterion}
              </div>
              <div className="border-t border-graphite-100 px-5 py-4 text-sm text-graphite-700 md:border-t-0">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-graphite-400 md:hidden">
                  Брус
                </span>
                {brus}
              </div>
              <div className="relative px-5 py-4 text-sm text-graphite-700 md:border-l-4 md:border-l-pine-500 md:bg-pine-50/50">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-graphite-400 md:hidden">
                  Каркас
                </span>
                {karkas}
                {winner === 'karkas' && (
                  <span className="ml-2 hidden rounded-full bg-pine-100 px-2 py-0.5 text-xs font-semibold text-pine-700 md:inline">
                    плюс
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() =>
              open(
                'quiz',
                'Вопрос по выбору технологии: брус или каркас',
                'Нужна помощь с выбором технологии?',
                'Получить консультацию'
              )
            }
            className="rounded-lg bg-pine-700 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-pine-800 active:scale-[0.99]"
          >
            Помогите выбрать технологию
          </button>
        </div>
      </div>
    </section>
  );
}
