import React from 'react';
import { Send } from 'lucide-react';
import { ChatInputProps } from '../../types';

export const ChatInput: React.FC<ChatInputProps> = ({ 
  messageInput, 
  onMessageInputChange, 
  onSendMessage, 
  isLoading = false 
}) => {
  return (
    <div className="p-4 border-t border-gray-200 bg-white">
      <div className="flex space-x-2">
        <input
          type="text"
          value={messageInput}
          onChange={(e) => onMessageInputChange(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && onSendMessage(e)}
          placeholder="Type your message..."
          disabled={isLoading}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        />
        <button
          onClick={onSendMessage}
          disabled={isLoading || !messageInput.trim()}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}; 