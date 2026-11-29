import React from 'react';
import { AlertTriangle, Check, X } from 'lucide-react';
import { soundEffects } from '../../utils/audio';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * In-app glassmorphic confirmation modal replacing native window.confirm() dialogs.
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  const variantClasses =
    variant === 'danger'
      ? 'bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 shadow-rose-600/25'
      : variant === 'warning'
      ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-amber-500/25'
      : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-600/25';

  const iconBg =
    variant === 'danger'
      ? 'bg-rose-500/15 border-rose-500/30 text-rose-400'
      : variant === 'warning'
      ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
      : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-xs rounded-3xl papan-glass-dark border border-white/15 p-5 shadow-2xl space-y-4 animate-scale-up text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mx-auto ${iconBg}`}>
          <AlertTriangle className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-black text-white font-heading">{title}</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{message}</p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              soundEffects.playClick();
              onCancel();
            }}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700/70 flex items-center justify-center gap-1 btn-tactile font-heading"
          >
            <X className="w-3.5 h-3.5" />
            <span>{cancelLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEffects.playPop();
              onConfirm();
            }}
            className={`flex-1 py-2.5 px-3 rounded-xl text-white text-xs font-black shadow-lg flex items-center justify-center gap-1 btn-tactile font-heading ${variantClasses}`}
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
