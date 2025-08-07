import React from 'react';
import { ChatMessageProps } from '../../types';

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUserMessage = message.sender === 'user';
  const username = isUserMessage ? 'Dovahkiin' : 'Bastien';
  const usernameClass = isUserMessage
    ? 'font-sans font-bold text-right text-gray/80'
    : 'font-sans font-bold text-left text-black/80';
  const usernameExtra = !isUserMessage ? '*' : '';

  return (
    <div className={`flex ${isUserMessage ? 'justify-end' : 'justify-start'}`}>
      <div>
        <div className={`${usernameClass} mb-1`}>
          {username}
          {!isUserMessage && <span className="text-green-600">*</span>}
        </div>
        <div
          className={`max-w-xs lg:max-w-md ${
            isUserMessage
              ? 'p-2 rounded-lg rounded-tr-[1px] bg-black/80 text-white/75'
              : 'text-gray-900'
          }`}
        >
          <p className="font-sans text-sm">{message.text}</p>
        </div>
      </div>
    </div>
  );
}; 