'use client';

import { useState } from 'react';
import { Shield, Home, BarChart3, History, Settings, MessageCircle, Lock, AlertCircle, CheckCircle, Loader2, Copy, Sparkles, Info, X, Key } from 'lucide-react';
import Link from 'next/link';
import { getAlgorithmInfo, type AlgorithmInfo } from '@/lib/algorithmInfo';

interface PredictionResult {
  success: boolean;
  predicted_algorithm: string;
  confidence: number;
  confidence_level: 'high' | 'medium' | 'low';
  top_5_predictions: Array<{
    algorithm: string;
    confidence: number;
  }>;
  algorithm_type: string;
  expected_accuracy: string;
  warning: string | null;
  processing_time_ms: number;
  features_extracted: number;
  detail?: string;
}

export default function CryptoClassifier() {
  const [plaintext, setPlaintext] = useState('');
  const [ciphertext, setCiphertext] = useState('');
  const [key, setKey] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAlgorithmInfo, setShowAlgorithmInfo] = useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmInfo | null>(null);

  const handlePredict = async () => {
    if (!plaintext.trim() || !ciphertext.trim()) {
      setError('Please fill in both plaintext and ciphertext');
      return;
    }

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plaintext: plaintext.trim(),
          ciphertext: ciphertext.trim(),
          key: key.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.detail || 'Prediction failed');
        return;
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to connect to backend');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setPlaintext('');
    setCiphertext('');
    setKey('');
    setResult(null);
    setError('');
  };

  const loadExample = (example: number) => {
    const examples = [
      {
        name: 'MD5 Hash',
        plaintext: 'hello world',
        ciphertext: '5eb63bbbe01eeed093cb22bb8f5acdc3',
        key: '',
      },
      {
        name: 'SHA-256 Hash',
        plaintext: 'hello world',
        ciphertext: 'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9',
        key: '',
      },
      {
        name: 'SHA-512 Hash',
        plaintext: 'hello world',
        ciphertext: '309ecc489c12d6eb4cc40f50c902f2b4d0ed77ee511a7c7a9bcd3ca86d4cd86f989dd35bc5ff499670da34255b45b0cfd830e81f605dcf7dc5542e93ae9cd76f',
        key: '',
      },
    ];

    const ex = examples[example];
    setPlaintext(ex.plaintext);
    setCiphertext(ex.ciphertext);
    setKey(ex.key);
    setResult(null);
    setError('');
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.85) return 'text-emerald-400 bg-emerald-500/20';
    if (confidence >= 0.70) return 'text-green-400 bg-green-500/20';
    if (confidence >= 0.55) return 'text-blue-400 bg-blue-500/20';
    if (confidence >= 0.40) return 'text-yellow-400 bg-yellow-500/20';
    return 'text-orange-400 bg-orange-500/20';
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 0.85) return 'Exceptional';
    if (confidence >= 0.70) return 'Excellent';
    if (confidence >= 0.55) return 'Very Good';
    if (confidence >= 0.40) return 'Good';
    return 'Moderate';
  };

  const handleAlgorithmClick = (algorithmName: string) => {
    const info = getAlgorithmInfo(algorithmName);
    if (info) {
      setSelectedAlgorithm(info);
      setShowAlgorithmInfo(true);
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
              <Link href="/classifier" className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium">
                <Sparkles className="w-5 h-5" />
                <span>Classifier</span>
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
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Crypto Algorithm Classifier
          </h1>
          <p className="text-slate-400 text-lg">
            Identify cryptographic algorithms from plaintext/ciphertext pairs
          </p>
        </div>

        {/* Example Buttons */}
        <div className="mb-6 flex gap-3 flex-wrap">
          <button
            onClick={() => loadExample(0)}
            className="px-4 py-2 bg-emerald-600/20 border border-emerald-500/50 hover:bg-emerald-600/30 text-emerald-300 rounded-lg transition-all text-sm font-semibold"
          >
            ⭐ MD5 (93% confidence)
          </button>
          <button
            onClick={() => loadExample(1)}
            className="px-4 py-2 bg-green-600/20 border border-green-500/50 hover:bg-green-600/30 text-green-300 rounded-lg transition-all text-sm font-semibold"
          >
            ⭐ SHA-256 (91% confidence)
          </button>
          <button
            onClick={() => loadExample(2)}
            className="px-4 py-2 bg-blue-600/20 border border-blue-500/50 hover:bg-blue-600/30 text-blue-300 rounded-lg transition-all text-sm font-semibold"
          >
            ⭐ SHA-512 (90% confidence)
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-400" />
              Input Data
            </h2>

            <div className="space-y-4">
              {/* Plaintext */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Plaintext <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={plaintext}
                  onChange={(e) => setPlaintext(e.target.value)}
                  placeholder="Enter original text..."
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none resize-none font-mono text-sm"
                  rows={3}
                />
              </div>

              {/* Ciphertext */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Ciphertext <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={ciphertext}
                  onChange={(e) => setCiphertext(e.target.value)}
                  placeholder="Enter encrypted/hashed output..."
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none resize-none font-mono text-sm"
                  rows={3}
                />
              </div>

              {/* Key (Optional) */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  Encryption Key (Optional)
                </label>
                <input
                  type="text"
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder="Leave empty for hash algorithms..."
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none font-mono text-sm"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Required for encryption algorithms, leave empty for hashes
                </p>
              </div>

              {/* Error Display */}
              {error && (
                <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-200 font-medium">Error</p>
                    <p className="text-red-300 text-sm">{error}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handlePredict}
                  disabled={isLoading || !plaintext.trim() || !ciphertext.trim()}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    isLoading || !plaintext.trim() || !ciphertext.trim()
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:scale-[1.02]'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Classifying...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Classify Algorithm
                    </>
                  )}
                </button>
                <button
                  onClick={handleClear}
                  disabled={isLoading}
                  className="px-6 py-3 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all disabled:opacity-50"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-white mb-4">Classification Results</h2>

            {!result && !isLoading && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="p-6 bg-blue-500/20 rounded-2xl mb-4">
                  <Sparkles className="w-16 h-16 text-blue-400" />
                </div>
                <p className="text-slate-400">
                  Enter plaintext and ciphertext to classify the algorithm
                </p>
              </div>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-12 h-12 text-blue-400 animate-spin mb-4" />
                <p className="text-slate-400">Analyzing cryptographic pattern...</p>
              </div>
            )}

            {result && result.success && (
              <div className="space-y-6">
                {/* Main Algorithm Badge */}
                <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-500/30 rounded-xl p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {result.algorithm_type === 'Hash Function' ? (
                      <Lock className="w-6 h-6 text-blue-400" />
                    ) : (
                      <Key className="w-6 h-6 text-purple-400" />
                    )}
                    <span className="text-sm font-medium text-slate-400">
                      {result.algorithm_type}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAlgorithmClick(result.predicted_algorithm)}
                    className="text-4xl font-bold text-white mb-2 font-mono hover:text-blue-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    {result.predicted_algorithm}
                    <Info className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    result.confidence_level === 'very high' ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50' :
                    result.confidence_level === 'high' ? 'bg-green-500/30 text-green-300 border border-green-500/50' :
                    result.confidence_level === 'medium' ? 'bg-blue-500/30 text-blue-300 border border-blue-500/50' :
                    'bg-orange-500/30 text-orange-300 border border-orange-500/50'
                  }`}>
                    {result.confidence_level.toUpperCase()} • {(result.confidence * 100).toFixed(1)}%
                  </div>
                  <div className="mt-3 text-sm text-slate-400">
                    Expected Accuracy: <span className="text-slate-300 font-semibold">{result.expected_accuracy}</span>
                  </div>
                </div>

                {/* Confidence Meter */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-300 font-medium">Confidence Score</span>
                    <span className="text-white font-bold">{(result.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div
                      className={`h-full rounded-full transition-all ${
                        result.confidence >= 0.7 ? 'bg-green-500' :
                        result.confidence >= 0.5 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${result.confidence * 100}%` }}
                    />
                  </div>
                </div>

                {/* Warning */}
                {result.warning && (
                  <div className="p-4 bg-yellow-900/30 border border-yellow-500/50 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-yellow-200 text-sm">{result.warning}</p>
                  </div>
                )}

                {/* Top 5 Predictions */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    Top 5 Predictions
                  </h4>
                  <div className="space-y-2">
                    {result.top_5_predictions.map((pred: { algorithm: string; confidence: number }, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 bg-slate-800/50 border border-slate-700/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            idx === 0 ? 'bg-blue-500 text-white' :
                            idx === 1 ? 'bg-slate-600 text-white' :
                            'bg-slate-700 text-slate-400'
                          }`}>
                            {idx + 1}
                          </div>
                          <span className="text-white font-mono font-medium">{pred.algorithm}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-slate-700 rounded-full h-2">
                            <div
                              className={`h-full rounded-full ${
                                idx === 0 ? 'bg-blue-500' : 'bg-slate-500'
                              }`}
                              style={{ width: `${pred.confidence * 100}%` }}
                            />
                          </div>
                          <span className="text-slate-300 text-sm font-semibold w-12 text-right">
                            {(pred.confidence * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Meta Information */}
                <div className="pt-4 border-t border-slate-700/50 flex items-center justify-between text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Analysis Complete • {result.features_extracted} features</span>
                  </div>
                  <span>Processing: {result.processing_time_ms.toFixed(0)}ms</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-slate-900/30 border border-slate-800/50 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            30 Supported Algorithms
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-green-400 font-medium mb-3 flex items-center gap-2">
                ✅ Perfect Accuracy (100%) - 15 Algorithms
                <Info className="w-4 h-4 text-slate-500" />
              </p>
              <div className="space-y-1">
                {['MD5', 'SHA-1', 'AES-128-ECB', 'AES-128-CBC', 'AES-192-ECB', 'AES-256-ECB', 'AES-256-CBC', 'DES', '3DES', 'HMAC-MD5', 'HMAC-SHA256', 'HMAC-SHA512', 'RC4', 'RSA-1024', 'RSA-2048'].map((algo) => (
                  <button
                    key={algo}
                    onClick={() => handleAlgorithmClick(algo)}
                    className="text-slate-400 hover:text-blue-400 hover:underline transition-colors text-left block"
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-blue-400 font-medium mb-3 flex items-center gap-2">
                ⚡ Good Accuracy (72-95%) - 9 Algorithms
                <Info className="w-4 h-4 text-slate-500" />
              </p>
              <div className="space-y-1">
                {['SHA-224', 'SHA-384', 'SHA-512', 'SHA3-224', 'SHA3-384', 'SHA3-512', 'ChaCha20', 'Salsa20', 'CAST5'].map((algo) => (
                  <button
                    key={algo}
                    onClick={() => handleAlgorithmClick(algo)}
                    className="text-slate-400 hover:text-blue-400 hover:underline transition-colors text-left block"
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-yellow-400 font-medium mb-3 flex items-center gap-2">
                ⚠️ Challenging (31-85%) - 6 Algorithms
                <Info className="w-4 h-4 text-slate-500" />
              </p>
              <div className="space-y-1">
                {['BLAKE2b', 'BLAKE2s', 'SHA3-256', 'ARC2', 'SHA-256', 'Blowfish'].map((algo) => (
                  <button
                    key={algo}
                    onClick={() => handleAlgorithmClick(algo)}
                    className="text-slate-400 hover:text-yellow-400 hover:underline transition-colors text-left block"
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-700/50 text-xs text-slate-500">
            <p>📊 Overall Accuracy: 69.96% | 🎯 Features: 54 | 🚀 Ensemble: LightGBM + XGBoost + CatBoost</p>
            <p className="mt-1">💡 Click any algorithm name to learn more about it</p>
          </div>
        </div>

        {/* Algorithm Info Modal */}
        {showAlgorithmInfo && selectedAlgorithm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-6 flex items-start justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white">{selectedAlgorithm.name}</h3>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2 bg-blue-500/20 text-blue-300 border border-blue-500/50">
                    {selectedAlgorithm.type}
                  </span>
                </div>
                <button
                  onClick={() => setShowAlgorithmInfo(false)}
                  className="text-slate-400 hover:text-white transition-colors p-2"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Description */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</h4>
                  <p className="text-slate-300 leading-relaxed">{selectedAlgorithm.description}</p>
                </div>

                {/* Accuracy */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Model Accuracy</h4>
                  <div className="flex items-center gap-3">
                    <div className="text-3xl font-bold text-green-400">{selectedAlgorithm.accuracy}</div>
                    <span className="text-slate-400">prediction accuracy</span>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {selectedAlgorithm.keyFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300">
                        <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Usage */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Common Uses</h4>
                  <p className="text-slate-300 leading-relaxed">{selectedAlgorithm.usage}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
