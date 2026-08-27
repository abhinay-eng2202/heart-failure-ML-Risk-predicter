import React from 'react';
import { ML_MODELS_BENCHMARKS } from '../data/heartDataset';
import { ModelMetrics } from '../types';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { Brain, Award, Zap, Sliders, ShieldCheck } from 'lucide-react';

interface ModelsTabProps {
  selectedModel: string;
  setSelectedModel: (modelName: string) => void;
}

export const ModelsTab: React.FC<ModelsTabProps> = ({ selectedModel, setSelectedModel }) => {
  const currentModel: ModelMetrics = ML_MODELS_BENCHMARKS.find(m => m.name === selectedModel) || ML_MODELS_BENCHMARKS[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" />
              Machine Learning Model Benchmarks & Validation
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
              5 Algorithms Evaluated
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Comparative performance across 5 diverse algorithms evaluated on the 20% stratified holdout test set ($N=61$).
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
          <Award className="w-4 h-4 text-amber-500" />
          <span className="text-slate-600">Best Model:</span>
          <span className="text-amber-800 font-bold">XGBoost (0.9324 ROC-AUC)</span>
        </div>
      </div>

      {/* Model Benchmark Table */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-600" />
            1. Comparative Performance Matrix
          </h3>
          <span className="text-xs text-slate-500 font-mono">Stratified Test Set (N=61)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Model Architecture</th>
                <th className="py-3 px-3 text-center">Accuracy</th>
                <th className="py-3 px-3 text-center">Precision</th>
                <th className="py-3 px-3 text-center">
                  <span className="text-rose-600 font-bold">Recall (Sensitivity)</span>
                </th>
                <th className="py-3 px-3 text-center">F1-Score</th>
                <th className="py-3 px-3 text-center">
                  <span className="text-emerald-700 font-bold">ROC-AUC</span>
                </th>
                <th className="py-3 px-4 text-right">Select for Inference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ML_MODELS_BENCHMARKS.map((m, idx) => {
                const isSelected = selectedModel === m.name;
                const isTop = idx === 0;

                return (
                  <tr 
                    key={m.name}
                    className={`transition-colors ${
                      isSelected ? 'bg-blue-50/70 font-semibold' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-semibold text-slate-900 flex items-center space-x-2">
                      {isTop && <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />}
                      <span>{m.name}</span>
                      {isTop && (
                        <span className="text-[10px] px-1.5 py-0.2 bg-amber-100 text-amber-800 border border-amber-200 rounded font-mono font-semibold">
                          Optimal
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono text-slate-700">
                      {(m.accuracy * 100).toFixed(2)}%
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono text-slate-700">
                      {(m.precision * 100).toFixed(2)}%
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono font-bold text-rose-600">
                      {(m.recall * 100).toFixed(2)}%
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono text-slate-700">
                      {m.f1Score.toFixed(4)}
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono font-bold text-emerald-700">
                      {m.rocAuc.toFixed(4)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedModel(m.name)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
                        }`}
                      >
                        {isSelected ? 'Active Model ✓' : 'Use Model'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 2: Deep Dive into Active Model (Confusion Matrix & ROC Curve) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Confusion Matrix Analyzer */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                2. Confusion Matrix ({currentModel.name})
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Evaluation on test partition (N_test = 61) at decision threshold p = 0.50
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            {/* True Positive */}
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-1">
              <span className="text-[11px] text-emerald-800 font-semibold uppercase tracking-wider">
                True Positive (TP)
              </span>
              <div className="text-3xl font-bold font-mono text-emerald-700">
                {currentModel.confusionMatrix.tp}
              </div>
              <p className="text-[10px] text-slate-600">Correctly detected High Risk</p>
            </div>

            {/* False Positive */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl space-y-1">
              <span className="text-[11px] text-amber-800 font-semibold uppercase tracking-wider">
                False Positive (FP - Type I)
              </span>
              <div className="text-3xl font-bold font-mono text-amber-700">
                {currentModel.confusionMatrix.fp}
              </div>
              <p className="text-[10px] text-slate-600">Predicted Risk for Healthy</p>
            </div>

            {/* False Negative */}
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl space-y-1">
              <span className="text-[11px] text-rose-800 font-semibold uppercase tracking-wider">
                False Negative (FN - Type II)
              </span>
              <div className="text-3xl font-bold font-mono text-rose-600">
                {currentModel.confusionMatrix.fn}
              </div>
              <p className="text-[10px] text-rose-700 font-semibold">Critical: Missed High Risk</p>
            </div>

            {/* True Negative */}
            <div className="bg-slate-100/80 border border-slate-200 p-4 rounded-xl space-y-1">
              <span className="text-[11px] text-slate-700 font-semibold uppercase tracking-wider">
                True Negative (TN)
              </span>
              <div className="text-3xl font-bold font-mono text-slate-800">
                {currentModel.confusionMatrix.tn}
              </div>
              <p className="text-[10px] text-slate-600">Correctly identified Healthy</p>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1 text-slate-700">
            <div className="flex justify-between">
              <span>Sensitivity / Recall ($TP / (TP + FN)$):</span>
              <span className="font-mono font-bold text-rose-600">
                {((currentModel.confusionMatrix.tp / (currentModel.confusionMatrix.tp + currentModel.confusionMatrix.fn)) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span>Specificity ($TN / (TN + FP)$):</span>
              <span className="font-mono font-bold text-slate-800">
                {((currentModel.confusionMatrix.tn / (currentModel.confusionMatrix.tn + currentModel.confusionMatrix.fp)) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* ROC Curve Visualizer */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              3. Receiver Operating Characteristic (ROC) Curve
            </h3>
            <span className="text-xs text-emerald-800 font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              AUC = {currentModel.rocAuc.toFixed(4)}
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentModel.rocCurve} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis 
                  dataKey="fpr" 
                  stroke="#64748B" 
                  fontSize={11} 
                  label={{ value: 'False Positive Rate (1 - Specificity)', position: 'insideBottom', offset: -5, fill: '#64748B', fontSize: 10 }} 
                />
                <YAxis 
                  dataKey="tpr" 
                  stroke="#64748B" 
                  fontSize={11} 
                  label={{ value: 'True Positive Rate (Sensitivity)', angle: -90, position: 'insideLeft', fill: '#64748B', fontSize: 10 }} 
                />
                <Tooltip 
                  formatter={(val: any, name: any) => [Number(val).toFixed(2), name === 'tpr' ? 'True Positive Rate' : name]}
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '0.75rem', fontSize: '12px', color: '#0F172A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="tpr" 
                  name={`${currentModel.name} (AUC: ${currentModel.rocAuc.toFixed(3)})`} 
                  stroke="#2563EB" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#3B82F6' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Hyperparameter Optimization Details */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5 mb-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-600" />
              Optimal Hyperparameters (GridSearchCV 5-Fold Stratified):
            </span>
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              {Object.entries(currentModel.bestParams).map(([k, v]) => (
                <span key={k} className="bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-700 shadow-xs">
                  {k}: <strong className="text-blue-700">{String(v)}</strong>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
