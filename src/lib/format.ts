export function formatCOP(value: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

export function categoryLabel(category: string): string {
  const map: Record<string, string> = {
    CELULARES: "Celulares",
    PORTATIL: "Portátiles",
    "PC ESCRITORIO": "PC escritorio",
    "TODO EN UNO": "Todo en uno",
    "SMART TV": "Smart TV",
    "DISCO DURO INTERNO": "Almacenamiento",
    "MEMORIA RAM": "Memoria RAM",
    "TARJETA DE VIDEO": "Tarjetas de video",
    "FUENTE DE PODER": "Fuentes de poder",
    "USB HUBS": "Hubs USB",
    "POWER BANKS": "Power banks",
    "OLLA ARROCERA": "Ollas arroceras",
  };
  return map[category] ?? category.charAt(0) + category.slice(1).toLowerCase();
}
