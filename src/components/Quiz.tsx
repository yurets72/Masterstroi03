import { useMemo, useState } from 'react';
import { useSuccessModal } from '@/lib/leads';
import { LeadForm } from '@/lib/leads';
import { Calculator, Info } from 'lucide-react';

type Tech = 'brus' | 'karkas';
type Mortgage = 'dv' | 'family' | 'cash';

const TECH_OPTIONS: { id: Tech; label: string; hint: string }[] = [
  { id: 'brus', label: 'Брус', hint: 'классика, усадка' },
  { id: 'karkas', label: 'Каркас', hint: 'тёплый и быстрый' },
];

const MORTGAGE_OPTIONS: { id: Mortgage; label: string; hint: string }[] = [
  { id: 'dv', label: 'ДВ ипотека 2%', hint: 'для жителей ДФО' },
  { id: 'family', label: 'Семейная ипотека', hint: 'для семей с детьми' },
  { id: 'cash', label: 'Наличные', hint: 'оплата по этапам' },
];

// Ставка ДВ ипотеки — 2%, срок 20 лет (240 месяцев)
const RATE = 0.02;
const MONTHS = 240;

function formatMoney(v: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(v)) + ' ₽';
}

export function Quiz() {
  const [tech, setTech] = useState<Tech>('karkas');
  const [area, setArea] = useState(85);
  const [land, setLand] = useState<'have' | 'help'>('have');
  const [mortgage, setMortgage] = useState<Mortgage>('dv');
  const { modal, show } = useSuccessModal();

  const { totalPrice, monthly } = useMemo(() => {
    const basePerM2 = tech === 'brus' ? 58_000 : 62_000;
    let price = basePerM2 * area;
    if (land === 'help') price += 350_000; // подбор и организация участка
    const loan = price * 0.85; // пример: 15% погашаем маткапиталом/своими
    const payment =
      (loan * (RATE / 12) * Math.pow(1 + RATE / 12, MONTHS)) /
      (Math.pow(1 + RATE / 12, MONTHS) - 1);
    return { totalPrice: price, monthly: payment };
  }, [tech, area, land]);

  return (
    <section id="quiz" className="bg-graphite-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-graphite-900 sm:text-3xl">
            Узнайте, какой дом пройдет по ДВ ипотеке
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-graphite-600">
            Ответьте на 4 вопроса — рассчитаем примерную стоимость дома и
            ежемесячный платёж, подберём проекты под ваш лимит.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Шаги выбора */}
          <div className="space-y-7 lg:col-span-3">
            <div>
              <p className="mb-3 font-semibold text-graphite-900">
                1. Технология строительства
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {TECH_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setTech(o.id)}
                    className={
                      'rounded-xl border-2 px-5 py-4 text-left transition ' +
                      (tech === o.id
                        ? 'border-wood-600 bg-wood-50'
                        : 'border-graphite-200 bg-white hover:border-graphite-300')
                    }
                  >
                    <span className="block font-bold text-graphite-900">
                      {o.label}
                    </span>
                    <span className="text-sm text-graphite-500">{o.hint}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <p className="font-semibold text-graphite-900">2. Площадь дома</p>
                <p className="text-lg font-extrabold text-wood-700">{area} м²</p>
              </div>
              <input
                type="range"
                min={60}
                max={120}
                step={5}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-wood-600"
              />
              <div className="mt-1 flex justify-between text-xs text-graphite-500">
                <span>60 м²</span>
                <span>120 м²</span>
              </div>
            </div>

            <div>
              <p className="mb-3 font-semibold text-graphite-900">3. Наличие участка</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { id: 'have' as const, label: 'Есть участок в Бурятии' },
                  { id: 'help' as const, label: 'Нужна помощь с подбором участка' },
                ].map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setLand(o.id)}
                    className={
                      'rounded-xl border-2 px-5 py-4 text-left font-semibold transition ' +
                      (land === o.id
                        ? 'border-wood-600 bg-wood-50 text-graphite-900'
                        : 'border-graphite-200 bg-white text-graphite-700 hover:border-graphite-300')
                    }
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 font-semibold text-graphite-900">4. Способ оплаты</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {MORTGAGE_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setMortgage(o.id)}
                    className={
                      'rounded-xl border-2 px-4 py-4 text-left transition ' +
                      (mortgage === o.id
                        ? 'border-wood-600 bg-wood-50'
                        : 'border-graphite-200 bg-white hover:border-graphite-300')
                    }
                  >
                    <span className="block font-bold text-graphite-900">{o.label}</span>
                    <span className="text-sm text-graphite-500">{o.hint}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Результат + форма */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-pine-800 p-6 text-white shadow-xl sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-center gap-2 text-pine-200">
                <Calculator className="h-5 w-5" />
                <p className="text-sm font-semibold uppercase tracking-wide">
                  Предварительный расчёт
                </p>
              </div>
              <div className="mt-5 rounded-xl bg-pine-900/60 p-5">
                <p className="text-sm text-pine-200">Стоимость дома под ключ</p>
                <p className="mt-1 text-3xl font-extrabold">{formatMoney(totalPrice)}</p>
                <p
                  className={
                    'mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ' +
                    (totalPrice <= 6_000_000
                      ? 'bg-pine-600 text-white'
                      : 'bg-amber-100 text-amber-900')
                  }
                >
                  {totalPrice <= 6_000_000
                    ? 'Проходит по лимиту ДВ ипотеки (6 млн ₽)'
                    : 'Немного выше лимита — подберём комплектацию'}
                </p>
              </div>
              {mortgage !== 'cash' && (
                <div className="mt-4 rounded-xl bg-pine-900/60 p-5">
                  <p className="text-sm text-pine-200">
                    Ежемесячный платёж
                    {mortgage === 'family' ? ' (Семейная ипотека)' : ' (ДВ ипотека 2%)'}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold">
                    ≈ {formatMoney(monthly)}
                    <span className="text-base font-medium text-pine-300"> / мес.</span>
                  </p>
                  <p className="mt-2 text-xs text-pine-300">
                    Расчёт при ставке 2% на 20 лет, первоначальный взнос 15%
                    (можно маткапиталом)
                  </p>
                </div>
              )}
              <div className="mt-6 rounded-xl bg-white p-5">
                <LeadForm
                  formType="quiz"
                  compact
                  message={`Расчёт: ${tech === 'brus' ? 'брус' : 'каркас'}, ${area} м², ${
                    land === 'have' ? 'участок есть' : 'нужен участок'
                  }, оплата: ${
                    mortgage === 'dv'
                      ? 'ДВ ипотека 2%'
                      : mortgage === 'family'
                        ? 'Семейная ипотека'
                        : 'наличные'
                  }, стоимость ≈ ${formatMoney(totalPrice)}`}
                  buttonLabel="Получить расчет и подборку проектов в WhatsApp / Telegram"
                  namePlaceholder="Имя"
                  onSubmitted={show}
                />
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-pine-200">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Расчёт предварительный. Точную смету с фиксированной ценой в
                договоре сделает сметчик — бесплатно.
              </p>
            </div>
          </div>
        </div>
      </div>
      {modal}
    </section>
  );
}
