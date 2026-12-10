export type StockScope = "total" | "size";
export type StockLevel = "critical" | "warning" | "healthy";

export interface StockAlertStyle {
  level: StockLevel;
  label: string;
  badge: string;
  card: string;
  text: string;
  dot: string;
}

const STOCK_STYLE_MAP: Record<StockLevel, Omit<StockAlertStyle, "level">> = {
  critical: {
    label: "Crítico",
    badge: "bg-danger-soft text-danger-text border-danger-border",
    card: "bg-danger-bg/70 border-danger-border text-danger-text",
    text: "text-danger-text",
    dot: "bg-danger",
  },
  warning: {
    label: "Atenção",
    badge: "bg-warning-soft text-warning-text border-warning-border",
    card: "bg-warning-bg/70 border-warning-border text-warning-text",
    text: "text-warning-text",
    dot: "bg-warning",
  },
  healthy: {
    label: "Saudável",
    badge: "bg-success-soft text-success-text border-success-border",
    card: "bg-success-bg/70 border-success-border text-success-text",
    text: "text-success-text",
    dot: "bg-success",
  },
};

/**
 * Classifica o nível de estoque:
 * - Por tamanho ("size"): <= 3 crítico (vermelho), 4..9 atenção (amarelo), >= 10 saudável (verde)
 * - Geral do produto ("total"): <= 10 crítico (vermelho), 11..24 atenção (amarelo), >= 25 saudável (verde)
 */
export function getStockLevel(
  quantity: number,
  scope: StockScope = "total",
): StockLevel {
  const qty = Number.isFinite(quantity) ? quantity : 0;

  if (scope === "size") {
    if (qty <= 3) return "critical";
    if (qty <= 9) return "warning";
    return "healthy";
  }

  if (qty <= 10) return "critical";
  if (qty <= 24) return "warning";
  return "healthy";
}

export function getStockAlertStyle(
  quantity: number,
  scope: StockScope = "total",
): StockAlertStyle {
  const level = getStockLevel(quantity, scope);
  return {
    level,
    ...STOCK_STYLE_MAP[level],
  };
}
