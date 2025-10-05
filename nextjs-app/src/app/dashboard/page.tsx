'use client';

import { useState, useRef, useEffect } from 'react';
import { Shield, Upload, BarChart3, FileCode, Loader2, CheckCircle, XCircle, Download, History, Settings, Home, Zap, X, Plus, Layers, MessageCircle, AlertCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { apiClient, type AnalysisResult } from '@/lib/api';

type UploadMode = 'single' | 'batch';

interface FileWithProgress {
  file: File;
  progress: number;
  result?: AnalysisResult;
  error?: string;
}

export default function Dashboard() {
  const [uploadMode, setUploadMode] = useState<UploadMode>('single');
  const [files, setFiles] = useState<FileWithProgress[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Confidence level helpers
  const getConfidenceLevel = (confidence: number) => {
    if (confidence >= 0.85) return { label: 'EXCEPTIONAL', color: 'emerald', bgColor: 'bg-emerald-500/20', textColor: 'text-emerald-300', borderColor: 'border-emerald-500/50' };
    if (confidence >= 0.70) return { label: 'EXCELLENT', color: 'green', bgColor: 'bg-green-500/20', textColor: 'text-green-300', borderColor: 'border-green-500/50' };
    if (confidence >= 0.55) return { label: 'VERY GOOD', color: 'blue', bgColor: 'bg-blue-500/20', textColor: 'text-blue-300', borderColor: 'border-blue-500/50' };
    if (confidence >= 0.40) return { label: 'GOOD', color: 'yellow', bgColor: 'bg-yellow-500/20', textColor: 'text-yellow-300', borderColor: 'border-yellow-500/50' };
    return { label: 'MODERATE', color: 'orange', bgColor: 'bg-orange-500/20', textColor: 'text-orange-300', borderColor: 'border-orange-500/50' };
  };

  const getConfidenceBarColor = (confidence: number) => {
    if (confidence >= 0.85) return 'bg-emerald-500';
    if (confidence >= 0.70) return 'bg-green-500';
    if (confidence >= 0.55) return 'bg-blue-500';
    if (confidence >= 0.40) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  useEffect(() => {
    checkBackendStatus();
  }, []);

  const checkBackendStatus = async () => {
    try {
      await apiClient.healthCheck();
      setBackendStatus('online');
    } catch (err) {
      setBackendStatus('offline');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    addFiles(selectedFiles);
  };

  const addFiles = (newFiles: File[]) => {
    const allowedExtensions = ['bin', 'o', 'elf', 'exe', 'dll', 'so'];
    const maxSize = 10 * 1024 * 1024;

    const validFiles = newFiles.filter(file => {
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (!ext || !allowedExtensions.includes(ext)) {
        alert(`Invalid file type: ${file.name}. Allowed: ${allowedExtensions.join(', ')}`);
        return false;
      }
      if (file.size > maxSize) {
        alert(`File too large: ${file.name}. Max 10MB`);
        return false;
      }
      return true;
    });

    const filesWithProgress: FileWithProgress[] = validFiles.map(file => ({
      file,
      progress: 0,
    }));

    if (uploadMode === 'single') {
      setFiles(filesWithProgress.slice(0, 1));
    } else {
      setFiles(prev => [...prev, ...filesWithProgress]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (files.length === 0 || backendStatus === 'offline') return;

    setIsAnalyzing(true);

    if (uploadMode === 'single') {
      // Single file analysis
      const fileData = files[0];
      try {
        const result = await apiClient.analyzeFile(fileData.file, (progress) => {
          setFiles([{ ...fileData, progress }]);
        });

        setFiles([{ ...fileData, progress: 100, result }]);
        
        // Save to history
        if (result.success) {
          saveToHistory(fileData.file.name, result);
        }
      } catch (err: any) {
        setFiles([{ ...fileData, progress: 0, error: err.message }]);
      }
    } else {
      // Batch analysis
      for (let i = 0; i < files.length; i++) {
        const fileData = files[i];
        try {
          const result = await apiClient.analyzeFile(fileData.file, (progress) => {
            setFiles(prev => prev.map((f, idx) => 
              idx === i ? { ...f, progress } : f
            ));
          });

          setFiles(prev => prev.map((f, idx) => 
            idx === i ? { ...f, progress: 100, result } : f
          ));

          if (result.success) {
            saveToHistory(fileData.file.name, result);
          }
        } catch (err: any) {
          setFiles(prev => prev.map((f, idx) => 
            idx === i ? { ...f, progress: 0, error: err.message } : f
          ));
        }
      }
    }

    setIsAnalyzing(false);
  };

  const saveToHistory = (filename: string, result: AnalysisResult) => {
    const history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');
    history.unshift({
      id: Date.now().toString(),
      filename,
      algorithm: result.algorithm,
      confidence: result.confidence,
      timestamp: new Date().toISOString(),
      status: 'success',
    });
    localStorage.setItem('analysisHistory', JSON.stringify(history.slice(0, 50)));
  };

  const downloadResults = () => {
    const results = files.map(f => f.result).filter(Boolean);
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `batch_analysis_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetAnalysis = () => {
    setFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const hasResults = files.some(f => f.result);
  const allCompleted = files.every(f => f.result || f.error);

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
            <nav className="flex items-center gap-6">
              <Link href="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <Link href="/dashboard" className="text-blue-400 font-medium flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <Link 
                href="/classifier" 
                className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium"
              >
                <Sparkles className="w-5 h-5" />
                <span>Classifier</span>
              </Link>
              <Link 
                href="/history" 
                className="text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium"
              >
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
              <Link 
                href="/settings" 
                className="text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium"
              >
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </Link>
            </nav>
            
            <div className="flex items-center gap-2">
              {backendStatus === 'online' ? (
                <>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs text-green-400 hidden sm:inline">Online</span>
                </>
              ) : backendStatus === 'offline' ? (
                <>
                  <div className="w-2 h-2 bg-red-400 rounded-full" />
                  <span className="text-xs text-red-400 hidden sm:inline">Offline</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                  <span className="text-xs text-yellow-400 hidden sm:inline">Checking</span>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Firmware Analysis Dashboard
          </h1>
          <p className="text-slate-400 text-lg">Upload and analyze firmware binaries with AI-powered detection</p>
        </div>

        {/* Mode Selector */}
        <div className="mb-6">
          <div className="inline-flex bg-slate-900/50 border border-slate-800/50 rounded-xl p-1 backdrop-blur-sm">
            <button
              onClick={() => {
                setUploadMode('single');
                setFiles([]);
              }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                uploadMode === 'single'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileCode className="w-5 h-5" />
              Single File
            </button>
            <button
              onClick={() => {
                setUploadMode('batch');
                setFiles([]);
              }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                uploadMode === 'batch'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-5 h-5" />
              Batch Upload
            </button>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8 mb-8 backdrop-blur-sm shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Upload className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {uploadMode === 'single' ? 'Upload Firmware Binary' : 'Batch Upload Binaries'}
                </h2>
                <p className="text-slate-400 text-sm">
                  {uploadMode === 'single' ? 'Analyze a single firmware file' : 'Upload multiple files for batch analysis'}
                </p>
              </div>
            </div>
            {files.length > 0 && (
              <button
                onClick={resetAnalysis}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white rounded-lg transition-all"
              >
                <X className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>

          {/* Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-blue-400 bg-blue-400/10 scale-[1.02]'
                : 'border-slate-700 bg-slate-900/30 hover:border-slate-600 hover:bg-slate-900/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".bin,.o,.elf,.exe,.dll,.so"
              onChange={handleFileSelect}
              multiple={uploadMode === 'batch'}
              className="hidden"
            />
            
            <div className="flex flex-col items-center gap-4">
              <div className={`p-4 rounded-full ${isDragging ? 'bg-blue-500/20' : 'bg-slate-800/50'} transition-colors`}>
                <Plus className={`w-12 h-12 ${isDragging ? 'text-blue-400' : 'text-slate-500'}`} />
              </div>
              
              <div>
                <p className="text-xl font-semibold text-white mb-2">
                  {isDragging ? 'Drop files here' : 'Drop files or click to upload'}
                </p>
                <p className="text-slate-400">
                  Supported: .bin, .elf, .exe, .dll, .so, .o • Max 10MB
                  {uploadMode === 'batch' && ' • Multiple files allowed'}
                </p>
              </div>
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-6 space-y-3">
              {files.map((fileData, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 transition-all hover:border-slate-600"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`p-2 rounded-lg flex-shrink-0 ${
                        fileData.result?.success ? 'bg-green-500/20' :
                        fileData.error ? 'bg-red-500/20' :
                        'bg-blue-500/20'
                      }`}>
                        {fileData.result?.success ? (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        ) : fileData.error ? (
                          <XCircle className="w-5 h-5 text-red-400" />
                        ) : (
                          <FileCode className="w-5 h-5 text-blue-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">{fileData.file.name}</p>
                        <p className="text-sm text-slate-400">
                          {(fileData.file.size / 1024).toFixed(2)} KB
                          {fileData.result && ` • ${fileData.result.algorithm} • ${(fileData.result.confidence! * 100).toFixed(1)}%`}
                          {fileData.error && ` • ${fileData.error}`}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      disabled={isAnalyzing}
                      className="p-2 hover:bg-slate-700 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <X className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                  
                  {fileData.progress > 0 && fileData.progress < 100 && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>Analyzing...</span>
                        <span>{fileData.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                          style={{ width: `${fileData.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleAnalyze}
              disabled={files.length === 0 || isAnalyzing || backendStatus === 'offline' || hasResults}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold transition-all ${
                files.length === 0 || isAnalyzing || backendStatus === 'offline' || hasResults
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  {uploadMode === 'single' ? 'Analyze File' : `Analyze ${files.length} Files`}
                </>
              )}
            </button>
            
            {hasResults && (
              <button
                onClick={downloadResults}
                className="flex items-center gap-2 px-6 py-4 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all"
              >
                <Download className="w-5 h-5" />
                Export Results
              </button>
            )}
          </div>

          {backendStatus === 'offline' && (
            <div className="mt-4 p-4 bg-red-900/30 border border-red-500/50 rounded-lg flex items-center gap-3">
              <XCircle className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-red-200 font-medium">Backend Offline</p>
                <p className="text-red-300 text-sm">Please start Flask server on port 5000</p>
              </div>
            </div>
          )}
        </div>

        {/* Results Section */}
        {hasResults && allCompleted && (
          <div className="space-y-6">
            {/* Summary Header */}
            <div className="bg-gradient-to-br from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-2xl p-8 backdrop-blur-sm shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-500/20 rounded-xl">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">Analysis Complete!</h2>
                  <p className="text-slate-300">
                    {uploadMode === 'single' 
                      ? 'Your firmware has been analyzed successfully'
                      : `${files.filter(f => f.result?.success).length} of ${files.length} files analyzed successfully`
                    }
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {files.filter(f => f.result?.success).map((fileData, idx) => {
                  const confLevel = getConfidenceLevel(fileData.result?.confidence || 0);
                  return (
                    <div key={idx} className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 hover:border-slate-700/50 transition-all">
                      <p className="text-slate-400 text-sm mb-2 truncate">{fileData.file.name}</p>
                      <p className="text-2xl font-bold text-white mb-1">{fileData.result!.algorithm}</p>
                      <div className="flex items-center gap-2">
                        <span className={`text-${confLevel.color}-400 font-medium`}>
                          {(fileData.result!.confidence! * 100).toFixed(1)}% confident
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full bg-${confLevel.color}-500/20 text-${confLevel.color}-400 font-semibold`}>
                          {confLevel.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed Reports */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <FileCode className="w-6 h-6 text-blue-400" />
                Detailed Analysis Reports
              </h3>
              
              {files.filter(f => f.result).map((fileData, idx) => (
                <div key={idx} className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 backdrop-blur-sm">
                  {/* File Header */}
                  <div className="flex items-start justify-between mb-6 pb-4 border-b border-slate-700/50">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${
                        fileData.result?.success ? 'bg-green-500/20' : 'bg-red-500/20'
                      }`}>
                        {fileData.result?.success ? (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-400" />
                        )}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">{fileData.file.name}</h4>
                        <div className="flex items-center gap-3 text-sm text-slate-400">
                          <span>Size: {(fileData.file.size / 1024).toFixed(2)} KB</span>
                          <span>•</span>
                          <span>Type: {fileData.file.type || 'Binary'}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold mb-1 ${
                        fileData.result?.success ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {fileData.result?.confidence ? (fileData.result.confidence * 100).toFixed(1) : '0'}%
                      </div>
                      {fileData.result?.confidence && (
                        <div className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                          getConfidenceLevel(fileData.result.confidence).bgColor
                        } ${
                          getConfidenceLevel(fileData.result.confidence).textColor
                        } border ${
                          getConfidenceLevel(fileData.result.confidence).borderColor
                        }`}>
                          {getConfidenceLevel(fileData.result.confidence).label}
                        </div>
                      )}
                      <div className="text-xs text-slate-400 mt-1">Confidence</div>
                    </div>
                  </div>

                  {/* Detection Results */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-3">
                      <h5 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Detection Results</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Algorithm:</span>
                          <span className="text-white font-mono font-bold">{fileData.result?.algorithm || 'Unknown'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Status:</span>
                          <span className={`font-semibold ${
                            fileData.result?.success ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {fileData.result?.success ? 'Detected' : 'Failed'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Confidence Score:</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-slate-700 rounded-full h-2">
                              <div 
                                className={`h-full rounded-full ${getConfidenceBarColor(fileData.result?.confidence || 0)}`}
                                style={{ width: `${(fileData.result?.confidence || 0) * 100}%` }}
                              />
                            </div>
                            <span className="text-white font-semibold">
                              {fileData.result?.confidence ? (fileData.result.confidence * 100).toFixed(1) : '0'}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h5 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Analysis Details</h5>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Processing Time:</span>
                          <span className="text-white font-medium">
                            {fileData.result?.processing_time ? `${fileData.result.processing_time.toFixed(2)}s` : 'N/A'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Model Version:</span>
                          <span className="text-white font-medium">
                            {fileData.result?.model_version || '1.0.0'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">Analyzed At:</span>
                          <span className="text-white font-medium">
                            {new Date().toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Algorithm Information */}
                  {fileData.result?.algorithm && (
                    <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-4 mb-6">
                      <h5 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Algorithm Information
                      </h5>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400 mb-1">Algorithm Type:</p>
                          <p className="text-white font-medium">
                            {fileData.result.algorithm.includes('AES') ? 'Symmetric Encryption' :
                             fileData.result.algorithm.includes('RSA') ? 'Asymmetric Encryption' :
                             fileData.result.algorithm.includes('SHA') || fileData.result.algorithm.includes('MD5') ? 'Hash Function' :
                             fileData.result.algorithm.includes('ECDSA') ? 'Digital Signature' :
                             'Cryptographic Primitive'}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-400 mb-1">Security Level:</p>
                          <p className="text-white font-medium">
                            {fileData.result.algorithm.includes('256') || fileData.result.algorithm.includes('512') ? 'High' :
                             fileData.result.algorithm.includes('128') ? 'Medium' :
                             fileData.result.algorithm.includes('MD5') ? 'Low (Deprecated)' :
                             'Standard'}
                          </p>
                        </div>
                        <div className="md:col-span-2">
                          <p className="text-slate-400 mb-1">Common Use Cases:</p>
                          <p className="text-white font-medium">
                            {fileData.result.algorithm.includes('AES') ? 'Data encryption, secure communication, file protection' :
                             fileData.result.algorithm.includes('RSA') ? 'Key exchange, digital signatures, SSL/TLS' :
                             fileData.result.algorithm.includes('SHA') ? 'Data integrity, password hashing, digital signatures' :
                             fileData.result.algorithm.includes('ECDSA') ? 'Digital signatures, blockchain, authentication' :
                             'General cryptographic operations'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Security Recommendations */}
                  <div className="bg-purple-900/20 border border-purple-500/30 rounded-xl p-4">
                    <h5 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Security Recommendations
                    </h5>
                    <ul className="space-y-2 text-sm text-slate-300">
                      {fileData.result?.algorithm?.includes('MD5') && (
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                          <span>MD5 is cryptographically broken. Consider upgrading to SHA-256 or SHA-3.</span>
                        </li>
                      )}
                      {fileData.result?.algorithm?.includes('AES') && (
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>AES is a secure encryption standard. Ensure proper key management and use CBC or GCM mode.</span>
                        </li>
                      )}
                      {fileData.result?.algorithm?.includes('RSA') && (
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>RSA is widely used. Ensure key size is at least 2048 bits for adequate security.</span>
                        </li>
                      )}
                      {fileData.result?.algorithm?.includes('SHA') && (
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>SHA algorithms are secure for hashing. SHA-256 or higher is recommended for sensitive data.</span>
                        </li>
                      )}
                      {fileData.result && (fileData.result.confidence || 0) < 0.7 && (
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                          <span>Low confidence detection. Consider manual review of the firmware binary.</span>
                        </li>
                      )}
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                        <span>Always verify cryptographic implementations against known standards and best practices.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
