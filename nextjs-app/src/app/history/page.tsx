'use client';

import { useState, useEffect } from 'react';
import { Shield, History as HistoryIcon, Home, Settings, BarChart3, Download, Calendar, Clock, CheckCircle, XCircle, AlertCircle, MessageCircle } from 'lucide-react';
import Link from 'next/link';

interface AnalysisHistory {
  id: string;
  filename: string;
  algorithm: string;
  confidence: number;
  timestamp: string;
  status: 'success' | 'failed';
}

export default function History() {
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [filter, setFilter] = useState<'all' | 'success' | 'failed'>('all');

  useEffect(() => {
    // Load history from localStorage
    const savedHistory = localStorage.getItem('analysisHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const clearHistory = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      localStorage.removeItem('analysisHistory');
      setHistory([]);
    }
  };

  const exportHistory = () => {
    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `history_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Shield className="w-6 h-6 text-blue-400" />
              <span className="text-lg font-semibold text-white">Crypto Analyzer</span>
            </Link>
            <nav className="flex items-center gap-3">
              <Link href="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <Link href="/history" className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium">
                <HistoryIcon className="w-5 h-5" />
                <span>History</span>
              </Link>
              <Link 
                href="/chatbot" 
                className="text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>AI Chat</span>
              </Link>
              <Link href="/settings" className="text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium">
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Analysis History</h1>
          <p className="text-slate-400 text-lg">View and manage your past firmware analyses</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          {/* Filters */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              All ({history.length})
            </button>
            <button
              onClick={() => setFilter('success')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === 'success'
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Success ({history.filter(h => h.status === 'success').length})
            </button>
            <button
              onClick={() => setFilter('failed')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === 'failed'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Failed ({history.filter(h => h.status === 'failed').length})
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={exportHistory}
              disabled={history.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 hover:bg-slate-800 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              onClick={clearHistory}
              disabled={history.length === 0}
              className="px-4 py-2 bg-red-900/30 border border-red-500/50 hover:bg-red-900/50 text-red-300 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-12 text-center backdrop-blur-sm">
            <HistoryIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No history yet</h3>
            <p className="text-slate-400 mb-6">
              {filter === 'all' 
                ? 'Start analyzing firmware binaries to see your history here'
                : `No ${filter} analyses found`
              }
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              <BarChart3 className="w-5 h-5" />
              Start Analysis
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 hover:border-slate-700/50 transition-all backdrop-blur-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Status Icon */}
                    <div className={`p-2 rounded-lg ${
                      item.status === 'success' 
                        ? 'bg-green-500/20' 
                        : 'bg-red-500/20'
                    }`}>
                      {item.status === 'success' ? (
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-400" />
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white mb-1 truncate">
                        {item.filename}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(item.timestamp).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                        {item.status === 'success' && (
                          <>
                            <span className="text-blue-400 font-medium">
                              {item.algorithm}
                            </span>
                            <span className="text-green-400">
                              {(item.confidence * 100).toFixed(1)}% confidence
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-slate-800/50 border border-slate-700 hover:bg-slate-800 text-white rounded-lg transition-all text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
