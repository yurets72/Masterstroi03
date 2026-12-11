import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

// ============================================================
// ОТПРАВКА ЗАЯВОК В TELEGRAM-БОТА
// ------------------------------------------------------------
// Чтобы заявки падали прямо в Telegram:
//   1. Создайте бота у @BotFather, получите BOT_TOKEN.
//   2. Узнайте свой CHAT_ID (например, через @userinfobot).
//   3. Вставьте их ниже вместо 'ВСТАВЬТЕ_...' и раскомментируйте
//      блок telegramUrl внутри sendLead().
// Пока токен не подставлен, заявка всё равно сохранится
// в базе (Supabase) и отправка не сломается.
// ============================================================
const BOT_TOKEN = 'ВСТАВЬТЕ_СЮДА_BOT_TOKEN';
const CHAT_ID = 'ВСТАВЬТЕ_СЮДА_CHAT_ID';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export interface LeadPayload {
  name?: string;
  phone: string;
  formType: 'quiz' | 'project' | 'callback';
  message?: string;
}

export async function sendLead(payload: LeadPayload): Promise<boolean> {
  // 1. Сохраняем заявку в базу — основной канал, ничего не теряется.
  const saved = await supabase.from('leads').insert({
    name: payload.name ?? null,
    phone: payload.phone,
    form_type: payload.formType,
    message: payload.message ?? null,
  });
  if (saved.error) {
    console.error('Не удалось сохранить заявку:', saved.error.message);
  }

  // 2. Дублируем заявку в Telegram-бота (раскомментируйте после подстановки
  //    BOT_TOKEN и CHAT_ID выше).
  // const telegramUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  // try {
  //   await fetch(telegramUrl, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({
  //       chat_id: CHAT_ID,
  //       parse_mode: 'HTML',
  //       text:
  //         `<b>Новая заявка — МАСТЕРСТРОЙ-38</b>\n` +
  //         (payload.name ? `Имя: ${payload.name}\n` : '') +
  //         `Телефон: ${payload.phone}\n` +
  //         `Форма: ${payload.formType}` +
  //         (payload.message ? `\nСообщение: ${payload.message}` : ''),
  //     }),
  //   });
  // } catch (e) {
  //   console.error('Ошибка отправки в Telegram:', e);
  // }

  return !saved.error;
}

export function formatPhone(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('8')) digits = '7' + digits.slice(1);
  if (!digits.startsWith('7')) digits = '7' + digits;
  digits = digits.slice(0, 11);
  const rest = digits.slice(1);
  let out = '+7';
  if (rest.length > 0) out += ' (' + rest.slice(0, 3);
  if (rest.length >= 3) out += ')';
  if (rest.length > 3) out += ' ' + rest.slice(3, 6);
  if (rest.length > 6) out += '-' + rest.slice(6, 8);
  if (rest.length > 8) out += '-' + rest.slice(8, 10);
  return out;
}

export function isPhoneValid(value: string): boolean {
  return /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(value);
}

export interface LeadFormProps {
  formType: 'quiz' | 'project' | 'callback';
  title?: string;
  buttonLabel: string;
  message?: string;
  namePlaceholder?: string;
  compact?: boolean;
  onSubmitted?: () => void;
}

export function LeadForm({
  formType,
  title,
  buttonLabel,
  message,
  namePlaceholder = 'Ваше имя',
  compact = false,
  onSubmitted,
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [agree, setAgree] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isPhoneValid(phone)) {
      setError('Введите корректный номер телефона');
      return;
    }
    if (!agree) {
      setError('Необходимо согласие на обработку персональных данных');
      return;
    }
    setError(null);
    setSending(true);
    await sendLead({ name: name.trim() || undefined, phone, formType, message });
    setSending(false);
    onSubmitted?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {title && <p className="font-semibold text-graphite-900">{title}</p>}
      <div className={compact ? 'space-y-3' : 'grid gap-3 sm:grid-cols-2'}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={namePlaceholder}
          className="w-full rounded-lg border border-graphite-200 bg-white px-4 py-3 text-graphite-900 placeholder-graphite-400 outline-none transition focus:border-wood-500 focus:ring-2 focus:ring-wood-200"
        />
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
          placeholder="+7 (___) ___-__-__"
          className="w-full rounded-lg border border-graphite-200 bg-white px-4 py-3 text-graphite-900 placeholder-graphite-400 outline-none transition focus:border-wood-500 focus:ring-2 focus:ring-wood-200"
        />
      </div>
      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-graphite-600">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-graphite-300 accent-wood-600"
        />
        <span>Я согласен на обработку персональных данных</span>
      </label>
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-lg bg-wood-600 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-wood-700 active:scale-[0.99] disabled:opacity-60"
      >
        {sending ? 'Отправляем...' : buttonLabel}
      </button>
    </form>
  );
}

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export function SuccessModal({ open, onClose }: SuccessModalProps) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-950/60 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-pine-100">
          <svg
            className="h-8 w-8 text-pine-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mb-2 text-2xl font-bold text-graphite-900">Спасибо!</h3>
        <p className="mb-6 text-graphite-600">
          Сметчик свяжется с вами в течение 10 минут
        </p>
        <button
          onClick={onClose}
          className="w-full rounded-lg bg-graphite-900 px-6 py-3 font-semibold text-white transition hover:bg-graphite-800"
        >
          Хорошо
        </button>
      </div>
    </div>
  );
}

export function useSuccessModal() {
  const [open, setOpen] = useState(false);
  return {
    open,
    show: () => setOpen(true),
    close: () => setOpen(false),
    modal: <SuccessModal open={open} onClose={() => setOpen(false)} />,
  };
}
