import { useLeadModal } from '@/lib/lead-modal-context';
import { MapPin } from 'lucide-react';

const OBJECTS = [
  {
    location: 'п. Сотниково',
    area: 'каркасный дом 84 м²',
    img: 'https://images.pexels.com/photos/7031414/pexels-photo-7031414.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    location: 'с. Иволгинск',
    area: 'дом из бруса 92 м²',
    img: 'https://images.pexels.com/photos/35013080/pexels-photo-35013080.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    location: 'п. Вахмистрово',
    area: 'дом 78 м²',
    img: 'https://images.pexels.com/photos/12566236/pexels-photo-12566236.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    location: 'Верхняя Березовка',
    area: 'дом 105 м²',
    img: 'https://images.pexels.com/photos/7031405/pexels-photo-7031405.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    location: 'п. Нижний Саянтуй',
    area: 'дом 80 м²',
    img: 'https://images.pexels.com/photos/13897373/pexels-photo-13897373.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
  {
    location: 'с. Поселье',
    area: 'дом 90 м²',
    img: 'https://images.pexels.com/photos/7587830/pexels-photo-7587830.jpeg?auto=compress&cs=tinysrgb&w=940',
  },
];

export function Gallery() {
  const { open } = useLeadModal();

  return (
    <section id="gallery" className="bg-graphite-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-graphite-900 sm:text-3xl">
            Реализованные проекты в пригороде Улан-Удэ
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-graphite-600">
            Каждый дом построен в рамках бюджета до 6 млн ₽ и передан
            заказчику по эскроу-счёту.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OBJECTS.map((o) => (
            <article
              key={o.location}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-graphite-100 transition hover:shadow-lg"
            >
              <div className="relative overflow-hidden">
                <img
                  src={o.img}
                  alt={`${o.location} — ${o.area}`}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-wood-700 shadow">
                  до 6 млн ₽
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <p className="flex items-center gap-1.5 font-bold text-graphite-900">
                    <MapPin className="h-4 w-4 text-wood-600" />
                    {o.location}
                  </p>
                  <p className="mt-0.5 text-sm text-graphite-500">{o.area}</p>
                </div>
                <button
                  onClick={() =>
                    open(
                      'project',
                      `Хочу такой же дом: ${o.location}, ${o.area}`,
                      'Хочу такой же дом',
                      'Хочу такой же'
                    )
                  }
                  className="shrink-0 rounded-lg bg-wood-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-wood-700"
                >
                  Хочу такой же
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
