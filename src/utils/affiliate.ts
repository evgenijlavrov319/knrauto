export interface AffiliateLink {
  id: 'yandex';
  label: string;
  url: string;
  badgeClass: string;
}

/**
 * Generates neutral search links for auto parts by part number.
 * Can be swapped to affiliate / CPA links later when monetization is enabled.
 */
export function buildPartLinks(partNumber: string, labelPrefix = ''): AffiliateLink[] {
  const query = encodeURIComponent(labelPrefix ? `${labelPrefix} ${partNumber}` : partNumber);

  return [
    {
      id: 'yandex',
      label: 'Найти в Яндексе ↗',
      url: `https://yandex.ru/search/?text=${query}`,
      badgeClass: 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:text-amber-900 hover:border-amber-200',
    },
  ];
}

export function formatRub(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
}
