export interface StatusBadgeProps {
  active: boolean;
}

export default function StatusBadge({ active }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
        active
          ? "bg-success-soft text-success-text"
          : "bg-surface-muted text-text-secondary"
      }`}
    >
      {active ? "Ativo" : "Inativo"}
    </span>
  );
}
