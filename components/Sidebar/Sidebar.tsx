import React, { useState, useRef, useEffect } from 'react';
import { User } from 'lucide-react';
import { ChatSession, ChatMessage } from '../../types';
import { ChatMessage as ChatMessageComponent } from '../ChatMessage/ChatMessage';
import { ChatInput } from '../ChatInput/ChatInput';
import { createUserMessage, createBotResponse, generateBotResponse } from '../../utils/chatUtils';
import { typography } from '@/utils/typography';
import MyIcon from '../../assets/icons/logo.svg';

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
    <div id="sidebar" className="flex flex-col w-[480px] h-screen">
    {/* Sidebar */}

    <div id="head" className="flex flex-col h-fit p-8 space-y-2">
      {/* Head */}
        <div className="flex flex-row h-[52px] items-center space-x-3">
        {/* Title */}
        <MyIcon className="text-black opacity-80" />
        <h1 className="font-serif text-[40px] leading-none align-middle text-black opacity-80">Bastien BARTYS</h1>
      </div>
      <div className="flex flex-row h-fit space-x-2">
      {/* Links */}
        <h1 className="text-4xl font-serif text-gray-800">Bastien</h1>
        <h1 className="text-4xl font-serif text-gray-800">BARTYS</h1>
        <h1 className="text-4xl font-serif text-gray-800">Bastien</h1>
      </div>
    </div>

      <div id="chat" className="flex flex-col h-full p-8">
      {/* Chat */}
        <div className="p-4 border-b border-gray-200">
        {/* Chat Sessions */}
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
    </div>
  );
}; 