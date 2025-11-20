import React from 'react';

interface GlassButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  title?: string;
}

const GlassButton: React.FC<GlassButtonProps> = ({ onClick, children, className = '', disabled, title }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`
        relative overflow-hidden group
        bg-white/5 backdrop-blur-xl backdrop-saturate-150
        border border-white/10
        text-cyan-50 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]
        rounded-xl p-3
        transition-all duration-300 ease-out
        hover:bg-white/10 hover:scale-110 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]
        active:scale-95 active:bg-white/5
        disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100
        ${className}
      `}
    >
      {/* Shine Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent z-10 pointer-events-none" />
      
      {/* Glow Background */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-cyan-500/0 via-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-20 flex items-center justify-center">
        {children}
      </div>
    </button>
  );
};

export default GlassButton;