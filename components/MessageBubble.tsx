import React from 'react';
import { Message } from '../types';
import { BotIcon } from './Icons';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end gap-3`}>
        
        {/* Avatar */}
        <div className={`
          flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center 
          backdrop-blur-md border shadow-lg
          ${isUser 
            ? 'bg-purple-500/10 border-purple-400/30 text-purple-200' 
            : 'bg-cyan-500/10 border-cyan-400/30 text-cyan-200'
          }
        `}>
          {isUser ? (
            <span className="text-xs font-bold">YOU</span>
          ) : (
            <BotIcon className="w-5 h-5" />
          )}
        </div>

        {/* Bubble */}
        <div className={`
          relative p-5 rounded-2xl text-sm leading-relaxed shadow-xl backdrop-blur-xl border
          transition-all duration-300 animate-[fadeIn_0.3s_ease-out] whitespace-pre-wrap
          ${isUser 
            ? 'bg-purple-600/10 border-purple-500/20 text-white rounded-br-none hover:bg-purple-600/20 shadow-purple-900/20' 
            : 'bg-gray-800/40 border-white/10 text-gray-100 rounded-bl-none hover:bg-gray-800/50 shadow-black/20'
          }
        `}>
            {message.text}
            <div className={`text-[10px] mt-3 opacity-40 font-mono uppercase tracking-widest ${isUser ? 'text-right' : 'text-left'}`}>
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;