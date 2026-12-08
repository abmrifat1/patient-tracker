'use client';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  name: string;
}

export default function DeleteModal({ isOpen, onClose, onConfirm, name }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-bgCard w-full max-w-sm rounded-2xl p-6 shadow-2xl border border-borderColor">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Delete Patient</h2>
          <button onClick={onClose} className="text-textMuted hover:text-red-500"><X /></button>
        </div>
        <p className="text-textMuted mb-6">
          Are you sure you want to delete <span className="font-semibold text-textMain">{name}</span>? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-borderColor">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}