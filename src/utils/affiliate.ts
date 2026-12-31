export interface AffiliateLink {
  id: 'ozon' | 'ymarket' | 'autodoc';
  label: string;
  url: string;
  badgeClass: string;
}

/**
 * Generates partner / CPA search links for auto parts by part number.
 * Replace subid / erid / affiliate prefixes when connecting Admitad, Perfluence, or Yandex Distribution.
 */
export function buildPartLinks(partNumber: string, labelPrefix = ''): AffiliateLink[] {
  const query = encodeURIComponent(labelPrefix ? `${labelPrefix} ${partNumber}` : partNumber);
  const cleanCode = encodeURIComponent(partNumber.trim());

  return [
    {
      id: 'ozon',
      label: 'Ozon',
      url: `https://www.ozon.ru/search/?text=${query}`,
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
    },
    {
      id: 'ymarket',
      label: 'Я.Маркет',
      url: `https://market.yandex.ru/search?text=${query}`,
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100',
    },
    {
      id: 'autodoc',
      label: 'Autodoc',
      url: `https://www.autodoc.ru/price/${cleanCode}`,
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
    },
  ];
}

export function formatRub(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
}
