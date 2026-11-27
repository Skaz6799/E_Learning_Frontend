import React from "react";
import { Loader2 } from "lucide-react";

export const LoadingSpinner = ({ text = "Loading...", fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-sky-600 animate-spin" />
        <p className="text-slate-600 font-medium">{text}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-3">
      <Loader2 className="w-8 h-8 text-sky-600 animate-spin" />
      {text && <p className="text-slate-500 text-sm">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
