import React, { useState, useMemo } from 'react';
import { RAW_HEART_DATASET } from '../data/heartDataset';
import { Database, Search, Filter, Download, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const DatasetTab: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterTarget, setFilterTarget] = useState<string>('all');
  const [filterSex, setFilterSex] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 15;

  const filteredData = useMemo(() => {
    return RAW_HEART_DATASET.filter((row) => {
      // Search filter across features
      const matchesSearch = 
        row.id.toString().includes(searchTerm) ||
        row.age.toString().includes(searchTerm) ||
        row.chol.toString().includes(searchTerm) ||
        row.trestbps.toString().includes(searchTerm);

      // Target class filter
      const matchesTarget = 
        filterTarget === 'all' || 
        row.target.toString() === filterTarget;

      // Sex filter
      const matchesSex = 
        filterSex === 'all' || 
        row.sex.toString() === filterSex;

      return matchesSearch && matchesTarget && matchesSex;
    });
  }, [searchTerm, filterTarget, filterSex]);

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const displayedRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage]);

  const handleDownloadCsv = () => {
    const headers = ['id', 'age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal', 'target'];
    let csv = headers.join(',') + '\n';
    RAW_HEART_DATASET.forEach(row => {
      csv += [
        row.id,
        row.age,
        row.sex,
        row.cp,
        row.trestbps,
        row.chol,
        row.fbs,
        row.restecg,
        row.thalach,
        row.exang,
        row.oldpeak,
        row.slope,
        row.ca,
        row.thal,
        row.target,
      ].join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'heart_disease_uci_cleveland_303.csv';
    a.click();
    URL.revokeObjectURL(url);
    confetti({ particleCount: 35, spread: 50 });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" />
              UCI Cleveland Clinical Heart Failure Dataset ($N=303$)
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
              Gold Standard Benchmark
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Standard benchmark dataset curated by Robert Detrano, M.D., Ph.D. (Cleveland Clinic Foundation) with 13 continuous/discrete physiological attributes.
          </p>
        </div>

        <button
          onClick={handleDownloadCsv}
          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Cleaned CSV (303 rows)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by ID, age, chol, BP..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
            />
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-500 font-semibold">Class:</span>
            <select
              value={filterTarget}
              onChange={(e) => {
                setFilterTarget(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
            >
              <option value="all">All Classes (303)</option>
              <option value="1">High Risk (Class 1)</option>
              <option value="0">Low Risk (Class 0)</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-500 font-semibold">Sex:</span>
            <select
              value={filterSex}
              onChange={(e) => {
                setFilterSex(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
            >
              <option value="all">All Biological Sex</option>
              <option value="1">Male (1)</option>
              <option value="0">Female (0)</option>
            </select>
          </div>
        </div>

        <span className="text-slate-500 font-mono text-xs">
          Showing <strong className="text-slate-900">{filteredData.length}</strong> matching records
        </span>
      </div>

      {/* Dataset Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-mono">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">#ID</th>
                <th className="p-3">Age</th>
                <th className="p-3">Sex</th>
                <th className="p-3">CP</th>
                <th className="p-3">Trestbps</th>
                <th className="p-3">Chol</th>
                <th className="p-3">FBS</th>
                <th className="p-3">RestECG</th>
                <th className="p-3">Thalach</th>
                <th className="p-3">Exang</th>
                <th className="p-3">Oldpeak</th>
                <th className="p-3">Slope</th>
                <th className="p-3">CA</th>
                <th className="p-3">Thal</th>
                <th className="p-3 text-center">Target (Risk)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayedRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3 text-slate-400 font-bold">#{row.id}</td>
                  <td className="p-3 text-slate-800">{row.age}</td>
                  <td className="p-3 text-slate-600">{row.sex === 1 ? 'M' : 'F'}</td>
                  <td className="p-3 text-slate-600">{row.cp}</td>
                  <td className="p-3 text-slate-700">{row.trestbps}</td>
                  <td className="p-3 text-slate-700">{row.chol}</td>
                  <td className="p-3 text-slate-600">{row.fbs}</td>
                  <td className="p-3 text-slate-600">{row.restecg}</td>
                  <td className="p-3 text-blue-700 font-bold">{row.thalach}</td>
                  <td className="p-3 text-slate-600">{row.exang}</td>
                  <td className="p-3 text-slate-800">{row.oldpeak.toFixed(1)}</td>
                  <td className="p-3 text-slate-600">{row.slope}</td>
                  <td className="p-3 text-purple-700 font-bold">{row.ca}</td>
                  <td className="p-3 text-slate-600">{row.thal}</td>
                  <td className="p-3 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      row.target === 1 
                        ? 'bg-rose-100 text-rose-800 border border-rose-200' 
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    }`}>
                      {row.target === 1 ? '1 (High Risk)' : '0 (Low Risk)'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="bg-slate-50 p-3 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            Page <strong className="text-slate-900">{currentPage}</strong> of <strong className="text-slate-900">{totalPages || 1}</strong>
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs transition-colors cursor-pointer"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage >= totalPages}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
