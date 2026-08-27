import React from 'react';
import { ShieldAlert, X, Check } from 'lucide-react';

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white border border-slate-200 max-w-lg w-full rounded-2xl p-6 shadow-xl space-y-4 text-slate-800">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2.5 text-amber-600">
            <ShieldAlert className="w-6 h-6 flex-shrink-0" />
            <h3 className="text-lg font-bold text-slate-900">
              Educational & Research Purpose Disclaimer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <p>
            <strong className="text-slate-900">1. Non-Diagnostic Educational Scope:</strong> This application and underlying machine learning model are developed strictly for academic engineering coursework, data science research, and educational demonstration.
          </p>
          <p>
            <strong className="text-slate-900">2. No Medical Claims:</strong> The system computes probabilistic statistical risk stratification based on historical benchmark clinical datasets. It does <strong>NOT</strong> constitute a clinical diagnosis, medical prescription, or definitive prognosis.
          </p>
          <p>
            <strong className="text-slate-900">3. Clinician Consultation:</strong> Individuals experiencing chest discomfort, dyspnea, palpitation, or cardiovascular symptoms must promptly seek formal medical evaluation from qualified healthcare professionals.
          </p>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>I Acknowledge & Understand</span>
          </button>
        </div>
      </div>
    </div>
  );
};

