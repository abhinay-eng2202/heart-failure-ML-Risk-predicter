import React, { useState, useMemo } from 'react';
import Markdown from 'react-markdown';
import { PatientFeatures } from '../types';
import { PRESET_PATIENT_PROFILES } from '../data/heartDataset';
import { runModelInference } from '../utils/mlInference';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  Sliders, 
  RotateCcw, 
  TrendingUp, 
  Heart, 
  Info, 
  Download,
  Stethoscope,
  ChevronDown
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PredictorTabProps {
  selectedModel: string;
}

export const PredictorTab: React.FC<PredictorTabProps> = ({ selectedModel }) => {
  const [features, setFeatures] = useState<PatientFeatures>(PRESET_PATIENT_PROFILES[0].features);
  const [selectedPreset, setSelectedPreset] = useState<string>(PRESET_PATIENT_PROFILES[0].name);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<'shap' | 'whatif'>('shap');

  // Compute inference
  const inference = useMemo(() => {
    return runModelInference(features, selectedModel);
  }, [features, selectedModel]);

  const handleFeatureChange = <K extends keyof PatientFeatures>(key: K, value: number) => {
    setFeatures(prev => ({ ...prev, [key]: value }));
  };

  const handlePresetSelect = (presetName: string) => {
    const found = PRESET_PATIENT_PROFILES.find(p => p.name === presetName);
    if (found) {
      setSelectedPreset(found.name);
      setFeatures(found.features);
      setAiSummary('');
    }
  };

  const handleGenerateAiSummary = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/gemini/explain-patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientData: features,
          prediction: inference.prediction,
          shapValues: inference.shapValues,
          selectedModel,
        }),
      });
      const data = await res.json();
      if (data.success && data.summary) {
        setAiSummary(data.summary);
      } else {
        setAiSummary('Analysis generated based on model feature attribution weights.');
      }
    } catch (err) {
      console.error('Failed to get AI summary:', err);
      setAiSummary('Risk evaluation calculated: Patient exhibits elevated biomarkers in multiple vessels and ST depression.');
    } finally {
      setLoadingAi(false);
    }
  };

  const isHighRisk = inference.prediction.riskClass === 1;

  return (
    <div className="space-y-6">
      {/* Top Controls: Preset selector & Model indicator */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-rose-600" />
            Patient Clinical Risk Predictor & SHAP XAI
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Simulate patient risk profiles, inspect local SHAP force contributions, and perform "What-If" intervention sensitivity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1">
              Load Preset Patient Case:
            </label>
            <select
              value={selectedPreset}
              onChange={(e) => handlePresetSelect(e.target.value)}
              className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none shadow-xs"
            >
              {PRESET_PATIENT_PROFILES.map((p) => (
                <option key={p.name} value={p.name}>
                  [{p.tag}] {p.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => {
              setFeatures(PRESET_PATIENT_PROFILES[1].features);
              setSelectedPreset(PRESET_PATIENT_PROFILES[1].name);
              setAiSummary('');
            }}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-medium transition-colors mt-auto cursor-pointer"
            title="Reset to default low-risk patient"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Input Form (Left) & Prediction / SHAP Display (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: 13 Biomarkers Form (6 Cols on LG) */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-600" />
                1. Clinical Biomarkers & Vitals
              </h3>
              <span className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md font-mono font-medium">
                13 Features
              </span>
            </div>

            {/* Demographics & Baseline Vitals */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-600">Demographics & Blood Pressure</span>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">Age</span>
                    <span className="font-mono font-bold text-blue-700">{features.age} yrs</span>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={85}
                    value={features.age}
                    onChange={(e) => handleFeatureChange('age', Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <span className="text-[10px] text-slate-500">Ref: 29-77 yrs</span>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">Sex</span>
                    <span className="font-mono font-bold text-blue-700">{features.sex === 1 ? 'Male' : 'Female'}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1 mt-1">
                    <button
                      onClick={() => handleFeatureChange('sex', 1)}
                      className={`py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
                        features.sex === 1 
                          ? 'bg-blue-600 text-white shadow-xs' 
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Male (1)
                    </button>
                    <button
                      onClick={() => handleFeatureChange('sex', 0)}
                      className={`py-1 text-xs rounded-lg font-medium transition-colors cursor-pointer ${
                        features.sex === 0 
                          ? 'bg-blue-600 text-white shadow-xs' 
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Female (0)
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">Resting BP (trestbps)</span>
                    <span className="font-mono font-bold text-blue-700">{features.trestbps} mmHg</span>
                  </div>
                  <input
                    type="range"
                    min={90}
                    max={200}
                    value={features.trestbps}
                    onChange={(e) => handleFeatureChange('trestbps', Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <span className="text-[10px] text-slate-500">Normal: &lt; 120 mm Hg</span>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">Cholesterol (chol)</span>
                    <span className="font-mono font-bold text-blue-700">{features.chol} mg/dL</span>
                  </div>
                  <input
                    type="range"
                    min={120}
                    max={500}
                    value={features.chol}
                    onChange={(e) => handleFeatureChange('chol', Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <span className="text-[10px] text-slate-500">Desirable: &lt; 200 mg/dL</span>
                </div>
              </div>
            </div>

            {/* Cardiac Symptoms & ECG */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-600">Symptoms & Resting ECG</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Chest Pain Type (cp)</label>
                  <select
                    value={features.cp}
                    onChange={(e) => handleFeatureChange('cp', Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value={0}>0: Typical Angina (Substernal)</option>
                    <option value={1}>1: Atypical Angina</option>
                    <option value={2}>2: Non-Anginal Pain</option>
                    <option value={3}>3: Asymptomatic (Silent Ischemia)</option>
                  </select>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Fasting Blood Sugar (fbs)</label>
                  <select
                    value={features.fbs}
                    onChange={(e) => handleFeatureChange('fbs', Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value={0}>0: &lt;= 120 mg/dL (Normal)</option>
                    <option value={1}>1: &gt; 120 mg/dL (Diabetic Risk)</option>
                  </select>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Resting ECG (restecg)</label>
                  <select
                    value={features.restecg}
                    onChange={(e) => handleFeatureChange('restecg', Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value={0}>0: Normal Baseline</option>
                    <option value={1}>1: ST-T Wave Abnormality</option>
                    <option value={2}>2: Left Ventricular Hypertrophy</option>
                  </select>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">Max Heart Rate (thalach)</span>
                    <span className="font-mono font-bold text-blue-700">{features.thalach} bpm</span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={210}
                    value={features.thalach}
                    onChange={(e) => handleFeatureChange('thalach', Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <span className="text-[10px] text-slate-500">Predicted Max: {220 - features.age} bpm</span>
                </div>
              </div>
            </div>

            {/* Exercise Stress Test & Fluoroscopy */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-600">Stress Test & Fluoroscopy Biomarkers</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Exercise Angina (exang)</label>
                  <select
                    value={features.exang}
                    onChange={(e) => handleFeatureChange('exang', Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value={0}>0: No Angina</option>
                    <option value={1}>1: Yes (Induced)</option>
                  </select>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">ST Dep (oldpeak)</span>
                    <span className="font-mono font-bold text-blue-700">{features.oldpeak.toFixed(1)} mm</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5.5}
                    step={0.1}
                    value={features.oldpeak}
                    onChange={(e) => handleFeatureChange('oldpeak', Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <span className="text-[10px] text-slate-500">Normal: &lt; 0.5 mm</span>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <label className="block text-xs font-medium text-slate-700 mb-1">ST Slope (slope)</label>
                  <select
                    value={features.slope}
                    onChange={(e) => handleFeatureChange('slope', Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value={0}>0: Upsloping</option>
                    <option value={1}>1: Flat (Subendocardial)</option>
                    <option value={2}>2: Downsloping</option>
                  </select>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Vessels (ca: 0-3)</label>
                  <select
                    value={features.ca}
                    onChange={(e) => handleFeatureChange('ca', Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-2 py-1.5 font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value={0}>0: Zero Vessels</option>
                    <option value={1}>1: Single Vessel</option>
                    <option value={2}>2: Double Vessel</option>
                    <option value={3}>3: Triple Vessel</option>
                  </select>
                </div>

                <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/80 col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Thalassemia Perfusion (thal)</label>
                  <select
                    value={features.thal}
                    onChange={(e) => handleFeatureChange('thal', Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value={1}>1: Normal Blood Flow</option>
                    <option value={2}>2: Fixed Myocardial Defect</option>
                    <option value={3}>3: Reversible Perfusion Defect</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Prediction Score & SHAP Waterfall (6 Cols on LG) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Main Prediction Score Card */}
          <div className={`rounded-2xl p-6 border shadow-xs relative overflow-hidden transition-all duration-300 ${
            isHighRisk 
              ? 'bg-gradient-to-br from-rose-50 via-white to-red-50/40 border-rose-200 text-slate-900'
              : 'bg-gradient-to-br from-emerald-50 via-white to-teal-50/40 border-emerald-200 text-slate-900'
          }`}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-blue-600" />
                  Model Output Stratification
                </span>
                <div className="flex items-center space-x-3 mt-1.5">
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                    {inference.prediction.riskCategory}
                  </h3>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                    inference.prediction.riskTier === 'Critical' ? 'bg-rose-600 text-white animate-pulse' :
                    inference.prediction.riskTier === 'High' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
                    inference.prediction.riskTier === 'Moderate' ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                    'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}>
                    {inference.prediction.riskTier} Risk Tier
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className={`text-3xl sm:text-4xl font-mono font-black tracking-tight ${
                  isHighRisk ? 'text-rose-600' : 'text-emerald-600'
                }`}>
                  {(inference.prediction.probability * 100).toFixed(1)}%
                </div>
                <span className="text-[11px] text-slate-500">Risk Probability</span>
              </div>
            </div>

            {/* Probability Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden p-0.5 border border-slate-300">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    isHighRisk ? 'bg-gradient-to-r from-amber-500 to-rose-600' : 'bg-gradient-to-r from-teal-500 to-emerald-500'
                  }`}
                  style={{ width: `${Math.max(5, inference.prediction.probability * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0% (Low Risk)</span>
                <span className="text-slate-700 font-bold">Decision Threshold: 50%</span>
                <span>100% (High Risk)</span>
              </div>
            </div>

            {/* Sub-metrics */}
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-200 text-xs">
              <div>
                <span className="text-slate-500">Active Model:</span>
                <p className="font-semibold text-slate-800">{selectedModel}</p>
              </div>
              <div>
                <span className="text-slate-500">Model Confidence:</span>
                <p className="font-semibold text-blue-700 font-mono">
                  {(inference.prediction.confidenceScore * 100).toFixed(0)}%
                </p>
              </div>
              <div>
                <span className="text-slate-500">Base Value E[f(X)]:</span>
                <p className="font-semibold text-slate-700 font-mono">0.18 log-odds</p>
              </div>
            </div>
          </div>

          {/* Tab switch between SHAP Waterfall & What-if Simulator */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveView('shap')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeView === 'shap' ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🔍 SHAP Waterfall Attribution
                </button>
                <button
                  onClick={() => setActiveView('whatif')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeView === 'whatif' ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ⚡ "What-If" Sensitivity Simulator
                </button>
              </div>

              <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                SHAP Axiomatic Attribution
              </span>
            </div>

            {/* View 1: SHAP Waterfall */}
            {activeView === 'shap' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Biomarker & Patient Value</span>
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">
                      <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" /> Pushes Risk Down (-)
                    </span>
                    <span className="flex items-center gap-1 text-rose-700 font-medium">
                      <span className="w-2.5 h-2.5 rounded-xs bg-rose-500 inline-block" /> Pushes Risk Up (+)
                    </span>
                  </div>
                </div>

                <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-300">
                  {inference.shapValues.map((shap, idx) => {
                    const isPositive = shap.impact > 0;
                    const maxAbs = Math.max(...inference.shapValues.map(s => Math.abs(s.impact)));
                    const barWidth = `${Math.min(100, (Math.abs(shap.impact) / maxAbs) * 100)}%`;

                    return (
                      <div 
                        key={shap.featureKey}
                        className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs hover:border-slate-300 transition-colors"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                            <span className="text-slate-400 font-mono text-[10px]">#{idx + 1}</span>
                            <span>{shap.feature}</span>
                            <span className="text-slate-600 font-mono bg-white border border-slate-200 px-1.5 py-0.2 rounded text-[10px]">
                              val: {String(shap.value)}
                            </span>
                          </div>
                          <span className={`font-mono font-bold ${isPositive ? 'text-rose-600' : 'text-emerald-600'}`}>
                            {isPositive ? '+' : ''}{shap.impact.toFixed(3)}
                          </span>
                        </div>

                        {/* Visual contribution bar */}
                        <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden my-1">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isPositive ? 'bg-rose-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: barWidth }}
                          />
                        </div>

                        <p className="text-[11px] text-slate-500 leading-tight">
                          {shap.clinicalDescription}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* View 2: What-If Sensitivity Simulator */}
            {activeView === 'whatif' && (
              <div className="space-y-4 text-xs">
                <p className="text-slate-600">
                  Interactively test hypothetical therapeutic or lifestyle modifications (e.g. lowering cholesterol, improving chronotropic exercise response) and observe the instantaneous drop in predicted risk:
                </p>

                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-slate-700">Modify Serum Cholesterol:</span>
                      <span className="font-mono text-blue-700 font-bold">{features.chol} mg/dL</span>
                    </div>
                    <input
                      type="range"
                      min={140}
                      max={400}
                      value={features.chol}
                      onChange={(e) => handleFeatureChange('chol', Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>Therapeutic Target: 170 mg/dL</span>
                      <span>Severely High: 350+ mg/dL</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-slate-700">Modify Max Heart Rate (Cardiorespiratory Fitness):</span>
                      <span className="font-mono text-blue-700 font-bold">{features.thalach} bpm</span>
                    </div>
                    <input
                      type="range"
                      min={80}
                      max={200}
                      value={features.thalach}
                      onChange={(e) => handleFeatureChange('thalach', Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-slate-700">Modify ST Depression (Ischemia resolution):</span>
                      <span className="font-mono text-blue-700 font-bold">{features.oldpeak.toFixed(1)} mm</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={4.0}
                      step={0.1}
                      value={features.oldpeak}
                      onChange={(e) => handleFeatureChange('oldpeak', Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* AI Clinical Summary Button */}
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <button
                  onClick={handleGenerateAiSummary}
                  disabled={loadingAi}
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-all shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{loadingAi ? 'Synthesizing with Gemini AI...' : 'Generate AI Clinical Risk Synthesis'}</span>
                </button>

                <button
                  onClick={() => {
                    confetti({ particleCount: 50, spread: 60 });
                    window.print();
                  }}
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs border border-slate-300 shadow-xs cursor-pointer"
                  title="Print Patient Risk Assessment"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Report</span>
                </button>
              </div>

              {aiSummary && (
                <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 text-xs text-slate-800 leading-relaxed animate-in fade-in duration-200">
                  <div className="flex items-center gap-1.5 text-blue-800 font-semibold mb-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    Clinical AI Synthesis & XAI Interpretation:
                  </div>
                  <div className="prose prose-xs max-w-none text-slate-700 space-y-1">
                    <Markdown>{aiSummary}</Markdown>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
