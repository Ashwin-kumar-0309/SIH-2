'use client';

import { useState, useRef, useEffect } from 'react';
import { Shield, Home, BarChart3, History, Settings, MessageCircle, X, Send, Bot, User, Loader2, AlertCircle, Check } from 'lucide-react';
import Link from 'next/link';
import { ollamaClient, type OllamaMessage } from '@/lib/ollama';
import { HeroSection } from '@/components/ui/hero-section';
import { FloatingNavbar } from '@/components/ui/floating-navbar';

interface ChatMessage extends OllamaMessage {
  id: string;
  timestamp: Date;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [ollamaStatus, setOllamaStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [currentModel, setCurrentModel] = useState('phi:latest');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    checkOllamaStatus();
    loadChatHistory();
  }, []);

  // Removed auto-scroll to prevent glitching during AI streaming

  const checkOllamaStatus = async () => {
    try {
      const isOnline = await ollamaClient.checkStatus();
      setOllamaStatus(isOnline ? 'online' : 'offline');
      
      if (isOnline) {
        const models = await ollamaClient.getModels();
        console.log('Found models:', models);
        setAvailableModels(models);
        
        if (models.length > 0) {
          // Use the first model if current model isn't in the list
          const modelToUse = models.includes(currentModel) ? currentModel : models[0];
          setCurrentModel(modelToUse);
          ollamaClient.setModel(modelToUse);
          console.log('Using model:', modelToUse);
        } else {
          console.warn('No models found. Please pull a model: ollama pull llama2');
        }
      }
    } catch (err) {
      console.error('Ollama status check failed:', err);
      setOllamaStatus('offline');
    }
  };

  const loadChatHistory = () => {
    const saved = localStorage.getItem('chatHistory');
    if (saved) {
      const parsed = JSON.parse(saved);
      setMessages(parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })));
    }
  };

  const saveChatHistory = (msgs: ChatMessage[]) => {
    localStorage.setItem('chatHistory', JSON.stringify(msgs));
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || ollamaStatus === 'offline') return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare context for Ollama (include system prompt about crypto analysis)
      const systemPrompt: OllamaMessage = {
        role: 'system',
        content: `You are a helpful AI assistant specialized in cryptography, firmware analysis, and cybersecurity. You help users understand cryptographic algorithms, binary analysis, and security vulnerabilities. Provide clear, technical but accessible answers.`,
      };

      const ollamaMessages: OllamaMessage[] = [
        systemPrompt,
        ...updatedMessages.slice(-10).map(m => ({ role: m.role, content: m.content })),
      ];

      let assistantContent = '';
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      };

      // Add placeholder message
      setMessages([...updatedMessages, assistantMessage]);

      // Stream response
      await ollamaClient.chatStream(
        ollamaMessages,
        (chunk) => {
          assistantContent += chunk;
          assistantMessage.content = assistantContent;
          setMessages([...updatedMessages, { ...assistantMessage }]);
        },
        currentModel
      );

      // Save final state
      const finalMessages = [...updatedMessages, { ...assistantMessage, content: assistantContent }];
      setMessages(finalMessages);
      saveChatHistory(finalMessages);
    } catch (err: any) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Error: ${err.message}. Make sure Ollama is running on port 11434.`,
        timestamp: new Date(),
      };
      const finalMessages = [...updatedMessages, errorMessage];
      setMessages(finalMessages);
      saveChatHistory(finalMessages);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    if (confirm('Clear all chat history?')) {
      setMessages([]);
      localStorage.removeItem('chatHistory');
    }
  };

  const handleModelChange = (model: string) => {
    setCurrentModel(model);
    ollamaClient.setModel(model);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex flex-col overflow-hidden">
      {/* Floating Navbar */}
      <FloatingNavbar />

      {/* Main Content - Full Screen */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-[50px] pb-4 overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Compact Header with Ollama Status */}
          <div className="mb-2 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent mb-1">
                  AI Security Assistant
                </h1>
                <div className="flex items-center gap-3">
                  <p className="text-slate-300 text-xs flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
                    Ask questions about cryptography, firmware analysis, and security
                  </p>
                  {/* Ollama Status */}
                  <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-full border border-slate-700/50">
                    {ollamaStatus === 'online' ? (
                      <>
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-xs text-green-400 font-medium">Ollama Online</span>
                      </>
                    ) : ollamaStatus === 'offline' ? (
                      <>
                        <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                        <span className="text-xs text-red-400 font-medium">Ollama Offline</span>
                      </>
                    ) : (
                      <>
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse" />
                        <span className="text-xs text-yellow-400 font-medium">Checking...</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {/* Model Selector */}
                {availableModels.length > 0 && (
                  <select
                    value={currentModel}
                    onChange={(e) => handleModelChange(e.target.value)}
                    className="px-4 py-2 bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 rounded-xl text-slate-200 text-xs font-medium focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all shadow-lg shadow-slate-900/50 hover:bg-slate-700/80"
                  >
                    {availableModels.map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                )}
                <button
                  onClick={clearChat}
                  disabled={messages.length === 0}
                  className="px-4 py-2 bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 hover:bg-red-500/20 hover:border-red-500/50 text-slate-200 hover:text-red-300 rounded-xl transition-all text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-800/80 disabled:hover:border-slate-600/50 disabled:hover:text-slate-200 shadow-lg shadow-slate-900/50"
                >
                  Clear Chat
                </button>
              </div>
            </div>
          </div>

          {/* Ollama Offline Warning */}
          {ollamaStatus === 'offline' && (
            <div className="mb-4 p-4 bg-gradient-to-r from-red-900/40 to-orange-900/40 backdrop-blur-sm border border-red-500/40 rounded-2xl flex items-start gap-3 flex-shrink-0 shadow-lg shadow-red-900/20">
              <div className="flex-shrink-0 w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center border border-red-400/30">
                <AlertCircle className="w-5 h-5 text-red-300 animate-pulse" />
              </div>
              <div>
                <p className="text-red-100 font-semibold text-sm mb-1">🔴 Ollama Service Offline</p>
                <p className="text-red-200/90 text-xs leading-relaxed">
                  Please start the Ollama service to use AI features. Run: <code className="bg-red-950/60 px-2 py-1 rounded border border-red-700/50 text-red-200 font-mono">ollama serve</code>
                </p>
              </div>
            </div>
          )}

          {/* Chat Messages - Full Height */}
          <div className="flex-1 relative rounded-2xl min-h-0 overflow-hidden shadow-2xl">
            {/* Hero Section with slide-up fade-out animation */}
            <div 
              className={`absolute inset-0 z-10 transition-all duration-1000 ease-out ${
                messages.length > 0 ? 'opacity-0 -translate-y-20 pointer-events-none' : 'opacity-100 translate-y-0'
              }`}
            >
              <HeroSection />
            </div>
            
            {/* Chat Messages Container with slide-up fade-in */}
            <div 
              className={`h-full bg-gradient-to-b from-slate-900/60 to-slate-900/80 backdrop-blur-sm border border-slate-700/40 rounded-2xl p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900/50 transition-all duration-1000 ease-out ${
                messages.length === 0 ? 'opacity-0 translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0'
              }`}
              style={{ maxHeight: '100%' }}
            >
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-xl flex items-center justify-center border border-blue-400/20 shadow-lg shadow-blue-500/10">
                        <Bot className="w-5 h-5 text-blue-300" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-lg ${
                        message.role === 'user'
                          ? 'bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 text-white border border-blue-400/30 shadow-blue-500/20'
                          : 'bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 text-slate-100 shadow-slate-900/50'
                      }`}
                    >
                      <p className="whitespace-pre-wrap leading-relaxed text-sm">{message.content}</p>
                      <p className={`text-xs mt-2 flex items-center gap-1 ${
                        message.role === 'user' ? 'text-blue-100/70' : 'text-slate-400'
                      }`}>
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    {message.role === 'user' && (
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-xl flex items-center justify-center border border-purple-400/20 shadow-lg shadow-purple-500/10">
                        <User className="w-5 h-5 text-purple-300" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3 justify-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-xl flex items-center justify-center border border-blue-400/20 shadow-lg shadow-blue-500/10">
                      <Bot className="w-5 h-5 text-blue-300" />
                    </div>
                    <div className="px-4 py-3 bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 rounded-2xl shadow-lg shadow-slate-900/50">
                      <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
          </div>

          {/* Input Area - Enhanced */}
          <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-600/40 rounded-2xl p-4 flex-shrink-0 shadow-2xl shadow-slate-950/50">
            <div className="flex gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={ollamaStatus === 'offline' ? '⚠️ Ollama is offline...' : '💬 Ask me anything about cryptography, algorithms, or security...'}
                disabled={isLoading || ollamaStatus === 'offline'}
                className="flex-1 px-4 py-3 bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-xl text-slate-100 text-sm placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none resize-none disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-inner"
                rows={2}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading || ollamaStatus === 'offline'}
                className={`px-5 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg ${
                  !input.trim() || isLoading || ollamaStatus === 'offline'
                    ? 'bg-slate-700/50 text-slate-400 cursor-not-allowed border border-slate-600/30'
                    : 'bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 hover:from-blue-400 hover:via-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 border border-cyan-400/30'
                }`}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <span className="text-slate-500">💡</span>
                Press <kbd className="px-1.5 py-0.5 bg-slate-700/50 border border-slate-600 rounded text-xs">Enter</kbd> to send
              </p>
              {ollamaStatus === 'online' && (
                <p className="text-xs text-green-400/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  Ready
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
