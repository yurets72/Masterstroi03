import { useRef, useState } from 'react';
import { LeadModalState, LeadModalContext } from '@/lib/modal-context';
import { LeadForm } from '@/lib/leads';
import { X } from 'lucide-react';

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LeadModalState>({
    isOpen: false,
    formType: 'quiz',
  });
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openLeadModal = (
    formType: LeadModalState['formType'],
    message?: string,
    title?: string,
    buttonLabel?: string
  ) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setState({ isOpen: true, formType, message, title, buttonLabel });
  };

  const close = () => {
    setState((s) => ({ ...s, isOpen: false }));
    closeTimer.current = setTimeout(
      () => setState({ isOpen: false, formType: 'quiz' }),
      300
    );
  };

  return (
    <LeadModalContext.Provider value={{ ...state, open: openLeadModal, close }}>
      {children}
      <div
        className={
          'fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-graphite-950/60 p-4 transition-opacity duration-200 ' +
          (state.isOpen ? 'opacity-100' : 'pointer-events-none opacity-0')
        }
        onClick={close}
      >
        <div
          className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-graphite-900">
                {state.title ?? 'Оставьте заявку'}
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
            key={state.message ?? state.formType}
            formType={state.formType}
            message={state.message}
            buttonLabel={state.buttonLabel ?? 'Получить расчёт'}
            onSubmitted={close}
          />
        </div>
      </div>
    </LeadModalContext.Provider>
  );
}
