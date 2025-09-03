import React from 'react';
import { ChatMessageProps } from '../../types';

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUserMessage = message.sender === 'user';
  const username = isUserMessage ? '' : 'Bastien';
  const usernameClass = isUserMessage
    ? 'font-sans font-bold text-right text-gray/80 leading-[20px]'
    : 'font-sans font-bold text-left text-black/80 leading-[20px]';
  const usernameExtra = !isUserMessage ? '*' : '';

  return (
    <div className={`flex ${isUserMessage}`}>
      <div>
        <div className={`${usernameClass} `}>
          {username}
          {!isUserMessage && <span className="text-green-600"> *</span>}
        </div>
        <div
          className={` ${
            isUserMessage
              ? 'flex w-fit p-2 rounded-lg rounded-tl-[4px] bg-black/80 text-white/75'
              : 'text-gray-900'
          }`}
        >
          <p className="font-sans whitespace-pre-line">{message.text}</p>
        </div>
      </div>
    </div>
  );
}; 