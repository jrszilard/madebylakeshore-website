export function formatPrice(
  priceCents: number | null | undefined,
  override: string | null | undefined
): string {
  if (override) return override;
  if (priceCents == null) return '';
  return `$${(priceCents / 100).toFixed(2)}`;
}

const CATEGORY_LABELS: Record<string, string> = {
  sticker: 'sticker',
  shirt: 'shirt',
  print: 'print',
  other: 'physical object',
};

export function formatCategory(category?: string | null): string {
  if (!category) return 'unclassified';
  return CATEGORY_LABELS[category] ?? category.replace(/_/g, ' ');
}
