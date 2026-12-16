import { useState } from 'react';

// ============================================================
// ОТПРАВКА ЗАЯВОК В TELEGRAM
// ------------------------------------------------------------
// Чтобы заявки с сайта падали в Telegram:
//   1. Создайте бота у @BotFather — он выдаст токен вида
//      "123456789:AAH9x...". Вставьте его в TELEGRAM_BOT_TOKEN.
//   2. Узнайте ID чата, куда должны приходить заявки
//      (например, через бота @userinfobot). Вставьте в TELEGRAM_CHAT_ID.
//   3. Готово — больше никаких настроек не нужно.
//
// ВАЖНО: этот файл попадает в итоговую сборку сайта, поэтому
// токен бота технически виден тому, кто будет разбирать код
// страницы. Для защиты от чужих заявок можно ограничить бота
// (например, пересоздать токен, если он «утёк»).
// ============================================================
const TELEGRAM_BOT_TOKEN = 'ВСТАВЬТЕ_СЮДА_BOT_TOKEN';
const TELEGRAM_CHAT_ID = 'ВСТАВЬТЕ_СЮДА_CHAT_ID';

export interface LeadPayload {
  name?: string;
  phone: string;
  formType: 'quiz' | 'project' | 'callback';
  message?: string;
}

const FORM_LABELS: Record<LeadPayload['formType'], string> = {
  quiz: 'Калькулятор / квиз',
  project: 'Заявка с проекта',
  callback: 'Обратный звонок',
};

export async function sendLead(payload: LeadPayload): Promise<boolean> {
  const text =
    `<b>Новая заявка — МАСТЕРСТРОЙ-38</b>\n` +
    (payload.name ? `Имя: ${payload.name}\n` : '') +
    `Телефон: ${payload.phone}\n` +
    `Форма: ${FORM_LABELS[payload.formType]}` +
    (payload.message ? `\n${payload.message}` : '');

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          parse_mode: 'HTML',
          text,
        }),
      }
    );
    return response.ok;
  } catch {
    return false;
  }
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
}

export function LeadForm({
  formType,
  buttonLabel,
  message,
  namePlaceholder = 'Ваше имя',
  compact = false,
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [agree, setAgree] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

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
    const ok = await sendLead({ name: name.trim() || undefined, phone, formType, message });
    setSending(false);
    if (ok) {
      setSent(true);
    } else {
      setError(
        'Не удалось отправить заявку. Позвоните нам: +7 (924) 456-09-75'
      );
    }
  }

  if (sent) {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-pine-100">
          <svg
            className="h-7 w-7 text-pine-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-lg font-bold text-graphite-900">Спасибо!</p>
        <p className="mt-1 text-sm text-graphite-600">
          Сметчик свяжется с вами в течение 10 минут
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
