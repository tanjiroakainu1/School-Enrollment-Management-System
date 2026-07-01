import { useState } from 'react';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white dark:bg-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto scrollbar-thin border border-white/20 dark:border-slate-700 animate-fade-in-up">
        <div className="sticky top-0 glass flex items-center justify-between p-5 sm:p-6 border-b border-slate-100 dark:border-slate-700 z-10 rounded-t-3xl sm:rounded-t-3xl">
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 pr-4">{title}</h3>
          <button onClick={onClose} className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all hover:rotate-90 duration-300 shrink-0">
            <X className="w-5 h-5 text-slate-500 dark:text-slate-300" />
          </button>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

export function useModal() {
  const [isOpen, setIsOpen] = useState(false);
  return { isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) };
}
