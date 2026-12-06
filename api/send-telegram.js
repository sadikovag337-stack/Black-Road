// Vercel Serverless Function: приём заявок с сайта и отправка в Telegram.
// Переменные окружения: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID

const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const clean = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  if (!BOT_TOKEN || !CHAT_ID) {
    return res.status(500).json({ ok: false, error: 'Telegram not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    const name = clean(body.name, 80);
    const contact = clean(body.contact, 80);
    const service = clean(body.service, 120);
    const subservices = clean(body.subservices, 300);
    const area = clean(body.area, 20);
    const total = clean(body.total, 30);
    const message = clean(body.message, 1000);

    if (name.length < 2 || contact.length < 5) {
      return res.status(400).json({ ok: false, error: 'Invalid name or contact' });
    }

    const time = new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent' });

    const lines = ['📩 <b>Новая заявка с сайта Black Road</b>', ''];
    if (service) lines.push(`📌 <b>Услуга:</b> ${esc(service)}`);
    if (subservices) lines.push(`🔧 <b>Подуслуги:</b> ${esc(subservices)}`);
    if (area) lines.push(`📐 <b>Площадь:</b> ${esc(area)} м²`);
    if (total) lines.push(`💰 <b>Итого:</b> ${esc(total)}`);
    lines.push(`👤 <b>Имя:</b> ${esc(name)}`);
    lines.push(`📱 <b>Контакт:</b> ${esc(contact)}`);
    if (message) lines.push(`📝 <b>Сообщение:</b> ${esc(message)}`);
    lines.push('', `🕐 ${esc(time)}`);

    const tg = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: lines.join('\n'),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const data = await tg.json();
    if (!data.ok) throw new Error(data.description || 'Telegram error');

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('send-telegram error:', error.message);
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
}
