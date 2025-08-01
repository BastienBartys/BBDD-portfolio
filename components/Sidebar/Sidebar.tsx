import React, { useState, useRef, useEffect } from 'react';
import { User } from 'lucide-react';
import { ChatSession, ChatMessage } from '../../types';
import { ChatMessage as ChatMessageComponent } from '../ChatMessage/ChatMessage';
import { ChatInput } from '../ChatInput/ChatInput';
import { createUserMessage, createBotResponse, generateBotResponse } from '../../utils/chatUtils';

interface SidebarProps {
  chatSessions: ChatSession[];
  initialMessages: ChatMessage[];
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  chatSessions, 
  initialMessages 
}) => {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialMessages);
  const [messageInput, setMessageInput] = useState<string>('');
  const [selectedChatSession, setSelectedChatSession] = useState<ChatSession>(chatSessions[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newUserMessage = createUserMessage(messageInput, chatMessages);
    setChatMessages(prev => [...prev, newUserMessage]);
    setMessageInput('');
    setIsLoading(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponseText = generateBotResponse(messageInput);
      const botResponse = createBotResponse(botResponseText, chatMessages);
      setChatMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col h-screen">
      {/* Profile Section */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">AI Clone</h3>
            <p className="text-sm text-gray-600">Always here to help</p>
          </div>
        </div>
      </div>

      {/* Chat Sessions */}
      <div className="p-4 border-b border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Recent Chats</h4>
        <div className="space-y-2">
          {chatSessions.map((session) => (
            <div
              key={session.id}
              onClick={() => setSelectedChatSession(session)}
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                selectedChatSession.id === session.id 
                  ? 'bg-blue-100 border border-blue-200' 
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <h5 className="text-sm font-medium text-gray-900 truncate">
                  {session.title}
                </h5>
                <span className="text-xs text-gray-500">{session.timestamp}</span>
              </div>
              <p className="text-xs text-gray-600 mt-1 truncate">
                {session.lastMessage}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.map((message) => (
          <ChatMessageComponent key={message.id} message={message} />
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Message Input */}
      <ChatInput
        messageInput={messageInput}
        onMessageInputChange={setMessageInput}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
    </div>
  );
}; 