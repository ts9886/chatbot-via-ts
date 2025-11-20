import React from 'react';
import { CpuIcon } from './Icons';
import { APP_CONFIG } from '../config';

interface DeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DeveloperModal: React.FC<DeveloperModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="relative bg-gray-900/40 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-[0_0_80px_rgba(8,145,178,0.25)] backdrop-blur-2xl transform transition-all scale-100 overflow-hidden ring-1 ring-white/5">
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-[50px] -mr-10 -mt-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 rounded-full blur-[50px] -ml-10 -mb-10 animate-pulse"></div>

        <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8 text-cyan-400">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-md">
                  <CpuIcon className="w-8 h-8" />
              </div>
              <div>
                  <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-cyan-400 to-purple-200">SYSTEM CORE</h2>
                  <p className="text-[10px] text-cyan-300/50 tracking-[0.3em] uppercase mt-1 font-bold">Authorized Access Only</p>
              </div>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="group flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-gray-400 font-mono text-xs uppercase">Developer</span>
                  <span className="text-white font-semibold tracking-wide">{APP_CONFIG.developer}</span>
              </div>
              <div className="group flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <span className="text-gray-400 font-mono text-xs uppercase">Dataset</span>
                  <span className="text-green-400 font-semibold tracking-wide shadow-green-500/20 drop-shadow-sm">{APP_CONFIG.datasetInfo}</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-black/20 rounded-xl border border-white/5 text-center">
                 <p className="italic text-xs text-gray-500 leading-relaxed">
                  "{APP_CONFIG.description}"
                </p>
            </div>

            <button 
              onClick={onClose}
              className="mt-8 w-full py-4 bg-gradient-to-r from-cyan-900/50 to-cyan-800/50 hover:from-cyan-500/20 hover:to-cyan-400/20 border border-cyan-500/30 text-cyan-100 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.1)] hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] uppercase text-xs font-bold tracking-[0.2em] group overflow-hidden relative"
            >
              <span className="relative z-10 group-hover:scale-105 block transition-transform">Terminate Session</span>
              <div className="absolute inset-0 bg-cyan-400/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
        </div>
      </div>
    </div>
  );
};

export default DeveloperModal;