import React, { useEffect } from "react";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  message: string;
  type?: ToastType;
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  onClose,
  duration = 3500,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const styles = {
    success: {
      bg: "bg-success-bg border-success-border text-success-text",
      icon: <CheckCircle2 className="w-5 h-5 text-success-text shrink-0" />,
    },
    error: {
      bg: "bg-danger-bg border-danger-border text-danger-text",
      icon: <XCircle className="w-5 h-5 text-danger-text shrink-0" />,
    },
    warning: {
      bg: "bg-warning-bg border-warning-border text-warning-text",
      icon: <AlertTriangle className="w-5 h-5 text-warning-text shrink-0" />,
    },
    info: {
      bg: "bg-info-bg border-info-border text-info-text",
      icon: <Info className="w-5 h-5 text-info-text shrink-0" />,
    },
  }[type];

  return (
    <div className="fixed top-6 left-64 right-0 z-50 flex justify-center pointer-events-none px-4">
      <div
        className={`pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-xl transition-all duration-300 max-w-lg ${styles.bg}`}
      >
        {styles.icon}
        <span className="text-sm font-semibold">{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-auto text-text-subtle hover:text-text-body p-0.5 rounded transition-colors cursor-pointer"
          title="Fechar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
