'use client';

import { useState, useRef, useEffect } from 'react';
import { Shield, Home, BarChart3, History, Settings, MessageCircle, X, Send, Bot, User, Loader2, AlertCircle, Check } from 'lucide-react';
import Link from 'next/link';
import { ollamaClient, type OllamaMessage } from '@/lib/ollama';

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

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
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
              <Link href="/dashboard" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <Link href="/history" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                <History className="w-4 h-4" />
                <span className="hidden sm:inline">History</span>
              </Link>
              <Link href="/chatbot" className="text-blue-400 font-medium flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">AI Assistant</span>
              </Link>
              <Link href="/settings" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Settings</span>
              </Link>
            </nav>
            
            {/* Ollama Status */}
            <div className="flex items-center gap-2">
              {ollamaStatus === 'online' ? (
                <>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs text-green-400 hidden sm:inline">Ollama Online</span>
                </>
              ) : ollamaStatus === 'offline' ? (
                <>
                  <div className="w-2 h-2 bg-red-400 rounded-full" />
                  <span className="text-xs text-red-400 hidden sm:inline">Ollama Offline</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                  <span className="text-xs text-yellow-400 hidden sm:inline">Checking...</span>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-8rem)]">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  AI Assistant
                </h1>
                <p className="text-slate-400 text-lg">Ask questions about cryptography and firmware analysis</p>
              </div>
              <div className="flex items-center gap-3">
                {/* Model Selector */}
                {availableModels.length > 0 && (
                  <select
                    value={currentModel}
                    onChange={(e) => handleModelChange(e.target.value)}
                    className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm focus:border-blue-500 focus:outline-none"
                  >
                    {availableModels.map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                )}
                <button
                  onClick={clearChat}
                  disabled={messages.length === 0}
                  className="px-4 py-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white rounded-lg transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Clear Chat
                </button>
              </div>
            </div>
          </div>

          {/* Ollama Offline Warning */}
          {ollamaStatus === 'offline' && (
            <div className="mb-4 p-4 bg-red-900/30 border border-red-500/50 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-200 font-medium">Ollama is offline</p>
                <p className="text-red-300 text-sm mt-1">
                  Please start Ollama to use the AI assistant. Run: <code className="bg-red-950/50 px-2 py-0.5 rounded">ollama serve</code>
                </p>
              </div>
            </div>
          )}

          {/* Chat Messages */}
          <div className="flex-1 bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 overflow-y-auto backdrop-blur-sm mb-4">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="p-6 bg-blue-500/20 rounded-2xl mb-6">
                  <Bot className="w-16 h-16 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Welcome to AI Assistant</h3>
                <p className="text-slate-400 max-w-md mb-6">
                  Ask me anything about cryptography, firmware analysis, security vulnerabilities, or algorithm detection.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
                  {[
                    'What is AES encryption?',
                    'How to analyze firmware binaries?',
                    'Explain RSA algorithm',
                    'What are common crypto vulnerabilities?',
                  ].map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInput(suggestion)}
                      className="px-4 py-3 bg-slate-800/50 border border-slate-700 hover:border-slate-600 hover:bg-slate-800 text-slate-300 rounded-lg transition-all text-sm text-left"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <Bot className="w-5 h-5 text-blue-400" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] px-5 py-3 rounded-2xl ${
                        message.role === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'bg-slate-800/50 border border-slate-700/50 text-slate-200'
                      }`}
                    >
                      <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                      <p className="text-xs opacity-60 mt-2">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    {message.role === 'user' && (
                      <div className="flex-shrink-0 w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <User className="w-5 h-5 text-purple-400" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-4 justify-start">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <Bot className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="px-5 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl">
                      <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-4 backdrop-blur-sm">
            <div className="flex gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={ollamaStatus === 'offline' ? 'Ollama is offline...' : 'Ask me anything about cryptography...'}
                disabled={isLoading || ollamaStatus === 'offline'}
                className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                rows={2}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading || ollamaStatus === 'offline'}
                className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                  !input.trim() || isLoading || ollamaStatus === 'offline'
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:scale-105'
                }`}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Press Enter to send, Shift + Enter for new line
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
