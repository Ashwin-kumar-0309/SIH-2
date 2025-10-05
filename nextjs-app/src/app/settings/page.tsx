'use client';

import { useState } from 'react';
import { Shield, Home, BarChart3, History, Settings as SettingsIcon, Moon, Sun, Bell, Lock, Database, Download, Trash2, Save, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function Settings() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [maxFileSize, setMaxFileSize] = useState(10);
  const [apiUrl, setApiUrl] = useState('http://localhost:5000/api');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // Save settings to localStorage
    localStorage.setItem('settings', JSON.stringify({
      theme,
      notifications,
      autoSave,
      maxFileSize,
      apiUrl,
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    if (confirm('Reset all settings to default?')) {
      setTheme('dark');
      setNotifications(true);
      setAutoSave(true);
      setMaxFileSize(10);
      setApiUrl('http://localhost:5000/api');
      localStorage.removeItem('settings');
    }
  };

  const clearAllData = () => {
    if (confirm('This will clear all history and cached data. Continue?')) {
      localStorage.clear();
      alert('All data cleared successfully');
    }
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
              <Link href="/history" className="text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium">
                <History className="w-5 h-5" />
                <span>History</span>
              </Link>
              <Link 
                href="/chatbot" 
                className="text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>AI Chat</span>
              </Link>
              <Link href="/settings" className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium">
                <SettingsIcon className="w-5 h-5" />
                <span>Settings</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
          <p className="text-slate-400 text-lg">Customize your crypto analyzer experience</p>
        </div>

        <div className="space-y-6">
          {/* Appearance */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              {theme === 'dark' ? (
                <Moon className="w-6 h-6 text-blue-400" />
              ) : (
                <Sun className="w-6 h-6 text-yellow-400" />
              )}
              <h2 className="text-2xl font-bold text-white">Appearance</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Theme</p>
                  <p className="text-sm text-slate-400">Choose your preferred color scheme</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setTheme('dark')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      theme === 'dark'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    Dark
                  </button>
                  <button
                    onClick={() => setTheme('light')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      theme === 'light'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    Light
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Notifications</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Analysis Notifications</p>
                  <p className="text-sm text-slate-400">Get notified when analysis completes</p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications ? 'bg-blue-600' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Auto-save Results</p>
                  <p className="text-sm text-slate-400">Automatically save analysis to history</p>
                </div>
                <button
                  onClick={() => setAutoSave(!autoSave)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    autoSave ? 'bg-blue-600' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      autoSave ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Upload Settings */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <Download className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Upload Settings</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-white font-medium mb-2">
                  Maximum File Size (MB)
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={maxFileSize}
                  onChange={(e) => setMaxFileSize(parseInt(e.target.value))}
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                />
                <p className="text-sm text-slate-400 mt-1">Maximum size for uploaded files (1-50 MB)</p>
              </div>
            </div>
          </div>

          {/* API Settings */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <Database className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">API Configuration</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-white font-medium mb-2">
                  Backend API URL
                </label>
                <input
                  type="text"
                  value={apiUrl}
                  onChange={(e) => setApiUrl(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:outline-none font-mono"
                  placeholder="http://localhost:5000/api"
                />
                <p className="text-sm text-slate-400 mt-1">URL of your Flask backend API</p>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Data Management</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Clear All Data</p>
                  <p className="text-sm text-slate-400">Remove all history and cached data</p>
                </div>
                <button
                  onClick={clearAllData}
                  className="flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-500/50 hover:bg-red-900/50 text-red-300 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear Data
                </button>
              </div>
            </div>
          </div>

          {/* Save Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-lg transition-all shadow-lg"
            >
              <Save className="w-5 h-5" />
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all"
            >
              Reset to Default
            </button>
          </div>

          {saved && (
            <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-4 flex items-center gap-3">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <p className="text-green-300">Settings saved successfully!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
