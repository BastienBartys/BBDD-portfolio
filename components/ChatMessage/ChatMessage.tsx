import React from 'react';
import { ChatMessageProps } from '../../types';

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUserMessage = message.sender === 'user';
  
  return (
    <div className={`flex ${isUserMessage ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-xs lg:max-w-md ${
          isUserMessage 
            ? 'p-2 rounded-lg rounded-tr-[1px] bg-black/80 text-white/75'
            : 'text-gray-900'
        }`}
      >
        <p className="font-sans leading-[20px]">{message.text}</p>
      </div>
    </div>
  );
}; 