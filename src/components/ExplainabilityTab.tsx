import React, { useState } from 'react';
import { GLOBAL_FEATURE_IMPORTANCE } from '../data/heartDataset';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  CartesianGrid
} from 'recharts';
import { Search, Sparkles, BookOpen, Layers, CheckCircle } from 'lucide-react';

export const ExplainabilityTab: React.FC = () => {
  const [selectedFeature, setSelectedFeature] = useState(GLOBAL_FEATURE_IMPORTANCE[0]);

  // Simulated Partial Dependence Plot (PDP) data
  const oldpeakPdp = [
    { value: 0.0, riskProb: 0.20 },
    { value: 0.5, riskProb: 0.26 },
    { value: 1.0, riskProb: 0.42 },
    { value: 2.0, riskProb: 0.70 },
    { value: 3.0, riskProb: 0.88 },
    { value: 4.5, riskProb: 0.96 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-5 h-5 text-blue-600" />
              Explainable AI (XAI) & SHAP Laboratory
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
              TreeExplainer
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Deconstructing black-box ensemble decisions using game-theoretic Shapley values (Lloyd Shapley, 1953; Lundberg & Lee, 2017).
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span className="text-slate-500 font-mono">Game Theory:</span>
          <span className="text-slate-900 font-bold">4 Axiomatic Guarantees</span>
        </div>
      </div>

      {/* 4 Axioms of SHAP */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-blue-600" /> 1. Efficiency
          </span>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Feature attributions $\sum \phi_i$ sum exactly to the difference between model prediction $f(x)$ and expected base value $E[f(X)]$.
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-blue-600" /> 2. Symmetry
          </span>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            If two features contribute identically across all feature subsets, their computed Shapley values are mathematically identical.
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-blue-600" /> 3. Dummy (Null Player)
          </span>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            A feature that has no impact on any subset prediction is strictly assigned a SHAP value of $\phi_i = 0$.
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-blue-700 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-blue-600" /> 4. Additivity
          </span>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            For ensemble trees (Random Forest/XGBoost), total SHAP values equal the weighted sum of individual tree Shapley values.
          </p>
        </div>
      </div>

      {/* Row: Global SHAP Feature Importance Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-rose-600" />
              Global Mean |SHAP| Feature Ranking
            </h3>
            <span className="text-xs text-slate-500 font-mono">XGBoost TreeExplainer</span>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={GLOBAL_FEATURE_IMPORTANCE}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 70, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" stroke="#64748B" fontSize={11} />
                <YAxis dataKey="feature" type="category" stroke="#475569" fontSize={10} width={130} />
                <Tooltip 
                  formatter={(val: any) => [`${val} mean |SHAP| impact`, 'Mean |SHAP|']}
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '0.75rem', fontSize: '12px', color: '#0F172A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08)' }}
                />
                <Bar 
                  dataKey="shapMeanAbs" 
                  name="Mean |SHAP|" 
                  fill="#2563EB" 
                  radius={[0, 4, 4, 0]}
                  onClick={(data: any) => setSelectedFeature(data)}
                  className="cursor-pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
            <strong className="text-slate-900">Clinical Hierarchy:</strong> Fluoroscopy vessel count (ca), Chest pain type (cp), and Thalassemia defect (thal) dominate global feature importance, followed closely by exercise-induced ST depression (oldpeak).
          </p>
        </div>

        {/* Selected Feature Deep Dive & Partial Dependence */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              Biomarker Clinical Analysis
            </h3>
            <span className="text-xs text-blue-700 font-mono font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              {selectedFeature.feature.split(' ')[0]}
            </span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-900 text-sm">{selectedFeature.feature}</span>
              <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded font-mono font-semibold">
                Weight: {(selectedFeature.importance * 100).toFixed(1)}%
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {selectedFeature.description}
            </p>
            <div className="pt-2 border-t border-slate-200 text-slate-500 text-[11px]">
              Mean Absolute Attribution Impact: <strong className="text-blue-700 font-mono">+{selectedFeature.shapMeanAbs} log-odds</strong>
            </div>
          </div>

          {/* Partial Dependence Curves */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-700">
              Partial Dependence: ST Depression (oldpeak) vs Risk Probability
            </span>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={oldpeakPdp} margin={{ top: 5, right: 15, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="value" stroke="#64748B" fontSize={10} />
                  <YAxis stroke="#64748B" fontSize={10} domain={[0, 1]} />
                  <Tooltip 
                    formatter={(val: any) => [`${(Number(val) * 100).toFixed(1)}%`, 'Risk Probability']}
                    contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '0.75rem', fontSize: '11px', color: '#0F172A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08)' }}
                  />
                  <Line type="monotone" dataKey="riskProb" stroke="#E11D48" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
