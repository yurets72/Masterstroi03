import { Banknote, FileSignature, KeyRound, MessagesSquare } from 'lucide-react';

const STEPS = [
  {
    icon: MessagesSquare,
    title: 'Консультация и подбор участка/проекта',
    time: '1 день',
    text: 'Обсуждаем бюджет и пожелания, подбираем проект под лимит 6 млн ₽ и при необходимости — участок в Бурятии.',
  },
  {
    icon: Banknote,
    title: 'Подача заявки в банк и одобрение лимита',
    time: '3–7 дней',
    text: 'Помогаем собрать документы и подать заявку в Сбер, ВТБ, АТБ или Дом.РФ. Одобрение лимита 6 млн ₽ под 2%.',
  },
  {
    icon: FileSignature,
    title: 'Договор подряда и открытие эскроу-счёта',
    time: '1–2 дня',
    text: 'Фиксируем цену в договоре. Ваши деньги лежат на эскроу-счёте в банке — подрядчик получает оплату только после выполнения этапов.',
  },
  {
    icon: KeyRound,
    title: 'Строительство и передача ключей',
    time: 'от 3 месяцев',
    text: 'Строим по графику с фотоотчётами каждый этап. Принимаете дом, получаете ключи — и заезжаете.',
  },
];

export function Steps() {
  return (
    <section id="mortgage" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-graphite-900 sm:text-3xl">
            Как мы работаем по ДВ ипотеке — 4 простых шага
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-graphite-600">
            Берём на себя взаимодействие с банком и оформлением — вам остаётся
            только выбрать проект.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-graphite-100 bg-graphite-50 p-6 transition hover:border-wood-200 hover:bg-wood-50/50"
            >
              <span className="absolute right-5 top-5 text-4xl font-extrabold text-graphite-200">
                {i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-wood-600 text-white shadow-sm">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-bold leading-snug text-graphite-900">
                Шаг {i + 1}. {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite-600">
                {step.text}
              </p>
              <span className="mt-3 inline-block rounded-full bg-pine-100 px-3 py-1 text-xs font-semibold text-pine-700">
                {step.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
