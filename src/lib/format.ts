export function formatCOP(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function categoryLabel(category: string): string {
  if (category !== category.toUpperCase()) return category;
  return category.charAt(0) + category.slice(1).toLowerCase();
}
