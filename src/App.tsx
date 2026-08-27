import React, { useState } from 'react';
import { Navbar, TabType } from './components/Navbar';
import { PredictorTab } from './components/PredictorTab';
import { EdaTab } from './components/EdaTab';
import { ModelsTab } from './components/ModelsTab';
import { ExplainabilityTab } from './components/ExplainabilityTab';
import { DatasetTab } from './components/DatasetTab';
import { DisclaimerModal } from './components/DisclaimerModal';
import { ML_MODELS_BENCHMARKS } from './data/heartDataset';
import { Heart, Activity, ShieldCheck, HelpCircle } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('predictor');
  const [selectedModel, setSelectedModel] = useState<string>(ML_MODELS_BENCHMARKS[0].name);
  const [showDisclaimer, setShowDisclaimer] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white font-sans antialiased">
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenDisclaimer={() => setShowDisclaimer(true)} 
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'predictor' && (
          <PredictorTab selectedModel={selectedModel} />
        )}
        {activeTab === 'eda' && (
          <EdaTab />
        )}
        {activeTab === 'models' && (
          <ModelsTab selectedModel={selectedModel} setSelectedModel={setSelectedModel} />
        )}
        {activeTab === 'xai' && (
          <ExplainabilityTab />
        )}
        {activeTab === 'dataset' && (
          <DatasetTab />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/90 backdrop-blur-xs py-4 px-4 sm:px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2 text-slate-700 font-medium">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>CardioML — Heart Failure ML Risk Stratification & Explainable AI (XAI) System</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowDisclaimer(true)}
              className="text-slate-600 hover:text-slate-900 underline text-xs font-medium cursor-pointer"
            >
              Academic Disclaimer
            </button>
            <span className="text-slate-300">|</span>
            <span className="font-mono text-[11px] text-slate-500">UCI Cleveland (N=303) • XGBoost + SHAP</span>
          </div>
        </div>
      </footer>

      {/* Disclaimer Modal */}
      <DisclaimerModal 
        isOpen={showDisclaimer} 
        onClose={() => setShowDisclaimer(false)} 
      />
    </div>
  );
}

export default App;
