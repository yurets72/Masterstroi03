import { useContext } from 'react';
import { LeadForm } from '@/lib/leads';
import { LeadModalContext } from '@/lib/modal-context';
import { X } from 'lucide-react';

export function LeadModal() {
  const { isOpen, formType, message, title, buttonLabel, close } =
    useContext(LeadModalContext);
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-950/60 p-4"
      onClick={close}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-graphite-900">
              {title ?? 'Оставьте заявку'}
            </h3>
            <p className="mt-1 text-sm text-graphite-500">
              Свяжемся с вами в течение 10 минут в рабочее время
            </p>
          </div>
          <button
            onClick={close}
            className="rounded-lg p-1.5 text-graphite-400 transition hover:bg-graphite-100 hover:text-graphite-700"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <LeadForm
          formType={formType}
          message={message}
          buttonLabel={buttonLabel ?? 'Получить расчёт'}
          onSubmitted={close}
        />
      </div>
    </div>
  );
}
