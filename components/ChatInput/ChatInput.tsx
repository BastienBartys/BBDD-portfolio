import React from 'react';
import { Send } from 'lucide-react';
import { ChatInputProps } from '../../types';
import Button from '../Button/Button';

export const ChatInput: React.FC<ChatInputProps> = ({ 
  messageInput, 
  onMessageInputChange, 
  onSendMessage, 
  isLoading = false 
}) => {
  return (
    <div className="z-10 flex flex-col items-center m-8 mt-0">
      <div className=" flex flex-col w-full p-4 gap-2 bg-[#F5F5F5] rounded-xl input-shadows">
        {/* Input Wrapper */}
          <input
            type="text"
            value={messageInput}
            onChange={(e) => onMessageInputChange(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onSendMessage(e)}
            placeholder="Ask about projects, hobbies..."
            disabled={isLoading}
            className="flex bg-transparent font-sans leading-[20px] focus:outline-none disabled:opacity-50"
          />

        <div className='flex flex-row justify-between'>
          <Button>add context</Button>
          <button
            onClick={onSendMessage}
            disabled={isLoading || !messageInput.trim()}
            className="flex p-2 bg-[#f5f5f5] text-black rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className='flex w-fit rounded-b-lg p-2 font-sans text-xs text-white/50 bg-black/80 mateo-shadow'>Thanks to my friend <span className="text-white/75"> @Matéo </span>who helped me build this.</div>
    </div>
  );
}; 