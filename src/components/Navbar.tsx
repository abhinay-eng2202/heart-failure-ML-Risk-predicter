import React from 'react';
import { 
  Activity, 
  BarChart3, 
  Brain, 
  Search, 
  Database, 
  ShieldAlert
} from 'lucide-react';

export type TabType = 'predictor' | 'eda' | 'models' | 'xai' | 'dataset';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenDisclaimer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenDisclaimer }) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'predictor', label: 'Patient Predictor', icon: <Activity className="w-4 h-4" />, badge: 'SHAP' },
    { id: 'eda', label: 'EDA Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'models', label: 'Model Benchmarks', icon: <Brain className="w-4 h-4" /> },
    { id: 'xai', label: 'Explainable AI', icon: <Search className="w-4 h-4" /> },
    { id: 'dataset', label: 'Dataset (303)', icon: <Database className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-xs">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl shadow-xs flex items-center justify-center text-white">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 flex items-center gap-2">
                CardioML <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">XAI System</span>
              </h1>
              <span className="hidden md:inline-block text-xs text-slate-500 font-mono">v2.4 • XGBoost + SHAP</span>
            </div>
            <p className="text-xs text-slate-500">
              Heart Failure Clinical Risk Prediction & Academic Engineering Platform
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <div className="hidden sm:flex items-center space-x-3 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
            <div className="flex items-center space-x-1.5 text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-semibold">93.2% ROC-AUC</span>
            </div>
            <span className="text-slate-300">|</span>
            <div className="text-slate-600">
              <span className="text-slate-500">Recall:</span> <span className="font-semibold text-rose-600">91.7%</span>
            </div>
          </div>

          <button
            onClick={onOpenDisclaimer}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-medium transition-colors cursor-pointer"
            title="View Educational & Clinical Research Disclaimer"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
            <span className="hidden sm:inline">Research Disclaimer</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <nav className="flex space-x-1 overflow-x-auto py-1.5 scrollbar-thin scrollbar-thumb-slate-300">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-slate-500'}>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-medium ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-blue-700 border border-blue-100'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
