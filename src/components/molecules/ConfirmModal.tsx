import React from "react";
import { AlertTriangle, Trash2, Power, CheckCircle2 } from "lucide-react";

export type ConfirmModalVariant = "danger" | "warning" | "success";

export interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  loadingText?: string;
  variant?: ConfirmModalVariant;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

const VARIANT_STYLES: Record<
  ConfirmModalVariant,
  {
    iconBg: string;
    buttonBg: string;
    Icon: React.FC<{ className?: string }>;
    ConfirmIcon: React.FC<{ className?: string }>;
  }
> = {
  danger: {
    iconBg: "bg-danger-soft text-danger-text",
    buttonBg: "bg-danger-hover hover:bg-danger-text",
    Icon: Trash2,
    ConfirmIcon: AlertTriangle,
  },
  warning: {
    iconBg: "bg-warning-soft text-warning-text",
    buttonBg: "bg-warning-hover hover:bg-warning-text",
    Icon: Power,
    ConfirmIcon: Power,
  },
  success: {
    iconBg: "bg-success-soft text-success-text",
    buttonBg: "bg-success-hover hover:bg-success-text",
    Icon: CheckCircle2,
    ConfirmIcon: Power,
  },
};

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmText = "Sim, Excluir",
  cancelText = "Cancelar",
  loadingText = "Excluindo...",
  variant = "danger",
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!isOpen) return null;

  const { iconBg, buttonBg, Icon, ConfirmIcon } = VARIANT_STYLES[variant];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pl-64 p-4 bg-surface-dark/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-branco rounded-2xl p-6 shadow-2xl border border-border-light space-y-5 animate-in zoom-in-95 duration-200">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-text-primary">{title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium text-text-body bg-surface-muted hover:bg-surface-subtle transition-colors cursor-pointer disabled:opacity-60"
          >
            {cancelText}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-branco transition-colors cursor-pointer shadow-sm disabled:opacity-60 flex items-center gap-2 ${buttonBg}`}
          >
            {loading ? (
              <span>{loadingText}</span>
            ) : (
              <>
                <ConfirmIcon className="w-4 h-4" />
                <span>{confirmText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
