export const MONTHS_UA = [
  'СІЧЕНЬ', 'ЛЮТИЙ', 'БЕРЕЗЕНЬ', 'КВІТЕНЬ', 'ТРАВЕНЬ', 'ЧЕРВЕНЬ',
  'ЛИПЕНЬ', 'СЕРПЕНЬ', 'ВЕРЕСЕНЬ', 'ЖОВТЕНЬ', 'ЛИСТОПАД', 'ГРУДЕНЬ',
];

export const EXPENSE_CATEGORIES = [
  { name: 'Продукти', label: 'ПРОДУКТИ', icon: '🛒' },
  { name: 'Алкоголь', label: 'АЛКОГОЛЬ', icon: '🍸' },
  { name: 'Розваги', label: 'РОЗВАГИ', icon: '🪁' },
  { name: 'Здоров’я', label: 'ЗДОРОВ’Я', icon: '🫶' },
  { name: 'Транспорт', label: 'ТРАНСПОРТ', icon: '🚗' },
  { name: 'Все для дому', label: 'ВСЕ ДЛЯ ДОМУ', icon: '🛋️' },
  { name: 'Техніка', label: 'ТЕХНІКА', icon: '🛠️' },
  { name: 'Комуналка, зв’язок', label: 'КОМУНАЛКА, ЗВ’ЯЗОК', icon: '🧾' },
  { name: 'Спорт, хобі', label: 'СПОРТ, ХОБІ', icon: '🏺' },
  { name: 'Освіта', label: 'НАВЧАННЯ', icon: '📖' },
  { name: 'Інше', label: 'ІНШЕ', icon: '🛸' },
];

export const INCOME_CATEGORIES = [
  { name: 'ЗП', label: 'ЗП', icon: '💰' },
  { name: 'Дод. дохід', label: 'ДОД. ДОХІД', icon: '💵' },
];

export const formatMoney = (value = 0) =>
  (Number(value) || 0)
    .toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .replace(',', '.');

export const parseMoney = (raw: string) =>
  parseFloat(raw.replace(/\s+/g, '').replace(',', '.'));
