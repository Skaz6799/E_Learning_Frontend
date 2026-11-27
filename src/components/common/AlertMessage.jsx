import React from "react";
import { AlertCircle, CheckCircle, Info, XCircle, X } from "lucide-react";

export const AlertMessage = ({
  type = "info",
  message,
  onClose,
  className = "",
}) => {
  if (!message) return null;

  const styles = {
    success: "bg-emerald-50 border-emerald-300 text-emerald-800",
    error: "bg-rose-50 border-rose-300 text-rose-800",
    warning: "bg-amber-50 border-amber-300 text-amber-800",
    info: "bg-sky-50 border-sky-300 text-sky-800",
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
    error: <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-600 flex-shrink-0" />,
  };

  return (
    <div
      className={`border rounded-lg p-3.5 flex items-start justify-between gap-3 text-sm ${styles[type]} ${className}`}
    >
      <div className="flex items-center gap-2.5">
        {icons[type]}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default AlertMessage;
