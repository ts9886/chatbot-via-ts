import React, { useState, useEffect, useRef } from 'react';
import { Message, ChatState } from './types';
import { generateTechResponse } from './services/geminiService';
import GlassButton from './components/GlassButton';
import MessageBubble from './components/MessageBubble';
import DeveloperModal from './components/DeveloperModal';
import { SendIcon, MicIcon, MicOffIcon, TrashIcon, DownloadIcon, InfoIcon, CpuIcon, BotIcon } from './components/Icons';
import { APP_CONFIG } from './config';

// Web Speech API types for TypeScript
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const App: React.FC = () => {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    isRecording: false,
    knowledgeBase: '',
  });
  const [inputText, setInputText] = useState('');
  const [isDevModalOpen, setDevModalOpen] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // 1. Load CSV Data on Mount
  useEffect(() => {
    const loadCSV = async () => {
      try {
        const response = await fetch('/problems.csv');
        if (response.ok) {
          const text = await response.text();
          setState(prev => ({ ...prev, knowledgeBase: text }));
        } else {
          console.warn("Failed to load problems.csv");
        }
      } catch (err) {
        console.error("Error loading CSV:", err);
      }
    };
    loadCSV();
  }, []);

  // 2. Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages, state.isLoading]);

  // 3. Initialize Speech Recognition
  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setState(prev => ({ ...prev, isRecording: false }));
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setState(prev => ({ ...prev, isRecording: false }));
      };

      recognitionRef.current.onend = () => {
        setState(prev => ({ ...prev, isRecording: false }));
      };
    }
  }, []);

  // Handlers
  const handleVoiceToggle = () => {
    if (state.isRecording) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
      setState(prev => ({ ...prev, isRecording: true }));
    }
  };

  const handleClearChat = () => {
    setState(prev => ({ ...prev, messages: [] }));
  };

  const handleDownloadChat = () => {
    const chatContent = state.messages.map(m => `[${m.role.toUpperCase()}] ${new Date(m.timestamp).toLocaleString()}: ${m.text}`).join('\n\n');
    const blob = new Blob([chatContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `techfix-chat-${new Date().toISOString()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSend = async (textOverride?: string) => {
    const text = textOverride || inputText;
    if (!text.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, newUserMsg],
      isLoading: true
    }));
    setInputText('');

    try {
      const aiResponseText = await generateTechResponse(text, state.knowledgeBase);
      
      const newAiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: aiResponseText,
        timestamp: Date.now()
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, newAiMsg],
        isLoading: false
      }));

    } catch (error) {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-6 bg-[#000000] overflow-hidden relative font-sans selection:bg-cyan-500/30">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
          {/* Dark base with heavy blurs */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(15,23,42,1),#000000)]"></div>
          
          {/* Animated Blobs */}
          <div className="absolute top-[-20%] left-[20%] w-[800px] h-[800px] bg-cyan-900/20 rounded-full blur-[150px] animate-[pulse_8s_infinite_ease-in-out]"></div>
          <div className="absolute bottom-[-20%] right-[10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[150px] animate-[pulse_10s_infinite_ease-in-out_1s]"></div>
          
          {/* Cyber Grid */}
          <div className="absolute inset-0 opacity-[0.05]" style={{ 
              backgroundImage: 'linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)', 
              backgroundSize: '60px 60px',
              maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)'
          }}></div>
      </div>

      {/* Main Glass Interface */}
      <div className="relative z-10 w-full max-w-6xl h-[92vh] bg-gray-900/30 backdrop-blur-3xl backdrop-saturate-200 border border-white/10 rounded-[2.5rem] shadow-[0_0_80px_-20px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden ring-1 ring-white/5">
        
        {/* Glossy Header */}
        <header className="relative p-6 border-b border-white/5 flex justify-between items-center bg-gradient-to-b from-white/5 to-transparent">
          <div className="flex items-center gap-5">
            <div className="relative group cursor-default">
              <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-20 group-hover:opacity-50 transition-all duration-500"></div>
              <div className="relative p-3 bg-gradient-to-br from-gray-800/80 to-black/80 rounded-2xl border border-white/10 shadow-lg backdrop-blur-md group-hover:scale-110 transition-transform duration-300">
                <CpuIcon className="w-8 h-8 text-cyan-300 drop-shadow-[0_0_8px_rgba(103,232,249,0.5)]" />
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
                {APP_CONFIG.title}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <p className="text-[10px] text-cyan-100/50 uppercase tracking-[0.2em] font-bold">Online // {APP_CONFIG.datasetInfo}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {state.messages.length > 0 && (
             <div className="flex gap-2 animate-[fadeIn_0.3s_ease-out]">
               <GlassButton onClick={handleClearChat} className="!p-3 !rounded-xl !bg-red-500/5 hover:!bg-red-500/20 border-red-500/20 text-red-300 hover:text-red-200" title="Clear Memory">
                 <TrashIcon className="w-5 h-5" />
               </GlassButton>
               <GlassButton onClick={handleDownloadChat} className="!p-3 !rounded-xl text-cyan-100" title="Export Data">
                 <DownloadIcon className="w-5 h-5" />
               </GlassButton>
             </div>
            )}
            <div className="h-8 w-px bg-white/10 mx-1"></div>
            <GlassButton onClick={() => setDevModalOpen(true)} className="!p-3 !rounded-xl text-purple-200 hover:text-purple-100 hover:border-purple-500/30 hover:shadow-purple-500/20" title="Core Info">
              <InfoIcon className="w-5 h-5" />
            </GlassButton>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 glass-scroll scroll-smooth relative">
            {state.messages.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-0">
                <div className="relative mb-8 group">
                    <div className="absolute inset-0 bg-cyan-500/10 blur-[100px] rounded-full"></div>
                    <BotIcon className="relative w-32 h-32 text-white/5 group-hover:text-cyan-500/20 transition-colors duration-700 ease-in-out transform group-hover:scale-110" />
                </div>
                <h3 className="text-4xl font-bold text-white/10 mb-4 tracking-tighter uppercase select-none">{APP_CONFIG.welcomeTitle}</h3>
                <p className="text-sm text-cyan-200/20 max-w-md leading-relaxed uppercase tracking-widest select-none">
                  {APP_CONFIG.welcomeSubtitle}
                </p>
              </div>
            )}

            {state.messages.length === 0 && (
                 <div className="relative z-10 h-full flex flex-col justify-end pb-10 items-center">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
                        {[
                            {l: "Hardware", q: "My laptop screen is flickering"},
                            {l: "Network", q: "WiFi connected but no internet"},
                            {l: "Performance", q: "Computer is running very slow"},
                            {l: "System", q: "Blue screen error code 0x000"}
                        ].map((item, i) => (
                            <button 
                                key={i} 
                                onClick={() => setInputText(item.q)} 
                                className="group p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300 text-left flex flex-col gap-1 hover:translate-y-[-2px] hover:shadow-lg cursor-pointer pointer-events-auto"
                            >
                                <span className="text-[10px] uppercase tracking-wider text-cyan-500/60 font-bold group-hover:text-cyan-400">{item.l}</span>
                                <span className="text-gray-400 group-hover:text-white text-sm">{item.q}</span>
                            </button>
                        ))}
                    </div>
                 </div>
            )}
            
            <div className="space-y-8 relative z-10">
                {state.messages.map(msg => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
                
                {state.isLoading && (
                  <div className="flex justify-start w-full animate-[fadeIn_0.3s_ease-out]">
                    <div className="bg-gray-800/40 border border-white/5 rounded-2xl rounded-bl-none p-5 flex gap-3 items-center backdrop-blur-xl shadow-lg">
                      <div className="flex space-x-1">
                          <span className="w-2 h-2 bg-cyan-500 rounded-full animate-[bounce_1s_infinite_0ms]"></span>
                          <span className="w-2 h-2 bg-purple-500 rounded-full animate-[bounce_1s_infinite_150ms]"></span>
                          <span className="w-2 h-2 bg-cyan-500 rounded-full animate-[bounce_1s_infinite_300ms]"></span>
                      </div>
                      <span className="text-xs text-gray-500 font-mono animate-pulse">ANALYZING DATASET...</span>
                    </div>
                  </div>
                )}
            </div>
            <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-gradient-to-t from-black/60 via-black/40 to-transparent backdrop-blur-sm">
          <div className="relative flex items-center gap-4 bg-gray-900/60 border border-white/10 rounded-[1.5rem] p-2 shadow-2xl backdrop-blur-xl ring-1 ring-white/5 focus-within:ring-cyan-500/30 focus-within:bg-gray-800/80 transition-all duration-500">
            
            <button
               onClick={handleVoiceToggle}
               className={`
                 p-4 rounded-2xl transition-all duration-300 border backdrop-blur-md group
                 ${state.isRecording 
                   ? 'bg-red-500/10 border-red-500/50 text-red-400 animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.2)]' 
                   : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white hover:border-white/20'
                 }
               `}
               title="Voice Input"
            >
              {state.isRecording ? <MicOffIcon className="w-6 h-6" /> : <MicIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />}
            </button>

            <div className="flex-1 relative">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your technical issue..."
                className="w-full bg-transparent border-none text-white placeholder-gray-500/50 focus:outline-none focus:ring-0 text-lg font-light tracking-wide h-full py-2"
              />
              {inputText && (
                 <button 
                    onClick={() => setInputText('')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/10 text-gray-600 hover:text-gray-300 transition-colors"
                 >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                 </button>
              )}
            </div>

            <GlassButton 
              onClick={() => handleSend()} 
              disabled={!inputText.trim() || state.isLoading}
              className={`!p-4 !rounded-2xl transition-all duration-500 ${!inputText.trim() ? 'opacity-30 scale-95 grayscale' : 'opacity-100 scale-100 bg-cyan-600/20 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]'}`}
            >
              <SendIcon className="w-6 h-6 transform rotate-0 group-hover:rotate-45 transition-transform duration-300" />
            </GlassButton>
          </div>
        </div>
      </div>

      <DeveloperModal isOpen={isDevModalOpen} onClose={() => setDevModalOpen(false)} />
    </div>
  );
};

export default App;