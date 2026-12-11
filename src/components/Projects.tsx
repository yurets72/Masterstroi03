import { useState } from 'react';
import { useLeadModal } from '@/lib/lead-modal-context';
import { CheckCircle2 } from 'lucide-react';

type Tech = 'brus' | 'karkas';

interface Project {
  id: string;
  name: string;
  tech: Tech;
  techLabel: string;
  area: number;
  layout: string;
  price: string;
  img: string;
}

const PROJECTS: Project[] = [
  {
    id: 'brus-75',
    name: 'Проект «Уют-75»',
    tech: 'brus',
    techLabel: 'Брус 180×180',
    area: 75,
    layout: '3 спальни + кухня-гостиная',
    price: '4 850 000 ₽',
    img: 'https://images.pexels.com/photos/10882330/pexels-photo-10882330.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    id: 'karkas-85',
    name: 'Проект «Северный-85»',
    tech: 'karkas',
    techLabel: 'Каркас 200 мм',
    area: 85,
    layout: '3 спальни + кухня-гостиная',
    price: '5 300 000 ₽',
    img: 'https://images.pexels.com/photos/7587829/pexels-photo-7587829.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    id: 'brus-96',
    name: 'Проект «Байкал-96»',
    tech: 'brus',
    techLabel: 'Брус 180×180',
    area: 96,
    layout: '3 спальни + кухня-гостиная',
    price: '5 750 000 ₽',
    img: 'https://images.pexels.com/photos/5102445/pexels-photo-5102445.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    id: 'karkas-110',
    name: 'Проект «Селенга-110»',
    tech: 'karkas',
    techLabel: 'Каркас 200 мм',
    area: 110,
    layout: '3 спальни + кухня-гостиная',
    price: '5 990 000 ₽',
    img: 'https://images.pexels.com/photos/7031404/pexels-photo-7031404.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
];

const FILTERS: { id: 'all' | Tech; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'brus', label: 'Брус' },
  { id: 'karkas', label: 'Каркас' },
];

export function Projects() {
  const [filter, setFilter] = useState<'all' | Tech>('all');
  const { open } = useLeadModal();
  const visible = PROJECTS.filter((p) => filter === 'all' || p.tech === filter);

  return (
    <section id="projects" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-graphite-900 sm:text-3xl">
              Популярные проекты под лимит ДВ ипотеки (до 6 млн ₽)
            </h2>
            <p className="mt-3 max-w-2xl text-graphite-600">
              Типовые проекты, которые проходят по программе с фиксированной
              ценой в договоре — без скрытых доплат в процессе строительства.
            </p>
          </div>
          <div className="flex shrink-0 gap-1.5 rounded-xl bg-graphite-100 p-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={
                  'rounded-lg px-4 py-2 text-sm font-semibold transition ' +
                  (filter === f.id
                    ? 'bg-white text-graphite-900 shadow-sm'
                    : 'text-graphite-500 hover:text-graphite-800')
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {visible.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-graphite-100 bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.name} — ${p.techLabel}, ${p.area} м²`}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-pine-600 px-3 py-1 text-xs font-semibold text-white shadow">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Проходит по ДВ ипотеке
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-bold text-graphite-900">{p.name}</h3>
                <p className="mt-1 text-sm text-graphite-500">{p.techLabel}</p>
                <p className="mt-3 text-sm text-graphite-700">
                  <span className="font-semibold">{p.area} м²</span> · {p.layout}
                </p>
                <p className="mt-4 text-2xl font-extrabold text-wood-700">
                  {p.price}
                </p>
                <button
                  onClick={() =>
                    open(
                      'project',
                      `Заявка на проект: ${p.name} (${p.techLabel}, ${p.area} м², ${p.price})`,
                      'Получить планировку и смету',
                      'Получить планировку и смету'
                    )
                  }
                  className="mt-5 w-full rounded-lg border border-wood-600 px-4 py-2.5 text-sm font-semibold text-wood-700 transition hover:bg-wood-600 hover:text-white"
                >
                  Получить планировку и смету
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
