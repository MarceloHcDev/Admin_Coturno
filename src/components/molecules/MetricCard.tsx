// src/components/molecules/MetricCard.tsx
import React from "react";
import { TrendBadge, IconProps } from "../atoms/Icons";

export interface MetricCardProps {
  /** O componente de átomo de ícone a ser renderizado */
  icon: React.ComponentType<IconProps>;
  /** Título da métrica (ex: "Receita Total") */
  label: string;
  /** Valor principal (ex: "R$ 147.890") */
  value: string;
  /** Valor da tendência em porcentagem (positivo ou negativo) */
  trend: number;
  /** Classe Tailwind para cor de fundo do ícone (ex: "bg-success") */
  iconBgColor?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  icon: Icon,
  label,
  value,
  trend,
  iconBgColor = "bg-info",
}) => {
  return (
    <div className="bg-branco p-6 rounded-xl border border-border-strong shadow-sm flex flex-col gap-4 min-w-60 hover:shadow-md transition-shadow duration-200">
      {/* Topo do Card: Ícone e Tendência */}
      <div className="flex items-start justify-between">
        <div
          className={`p-3 rounded-lg text-branco ${iconBgColor} shadow-lg shadow-current/10`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <TrendBadge value={trend} />
      </div>

      {/* Conteúdo: Label e Valor */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
          {label}
        </span>
        <h3 className="text-2xl font-bold text-text-primary tracking-tight">
          {value}
        </h3>
      </div>
    </div>
  );
};
