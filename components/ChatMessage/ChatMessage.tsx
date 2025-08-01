import React from 'react';
import { ChatMessageProps } from '../../types';

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUserMessage = message.sender === 'user';
  
  return (
    <div className={`flex ${isUserMessage ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
          isUserMessage 
            ? 'bg-blue-500 text-white' 
            : 'bg-white border border-gray-200 text-gray-900'
        }`}
      >
        <p className="text-sm">{message.text}</p>
        <p 
          className={`text-xs mt-1 ${
            isUserMessage ? 'text-blue-100' : 'text-gray-500'
          }`}
        >
          {message.timestamp}
        </p>
      </div>
    </div>
  );
}; 