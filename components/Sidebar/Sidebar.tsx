import React, { useState, useRef, useEffect } from 'react';
import { User } from 'lucide-react';
import { ChatSession, ChatMessage } from '../../types';
import { ChatMessage as ChatMessageComponent } from '../ChatMessage/ChatMessage';
import { ChatInput } from '../ChatInput/ChatInput';
import { createUserMessage, createBotResponse, generateBotResponse } from '../../utils/chatUtils';
import { typography } from '@/utils/typography';
import { LogoIcon, CvIcon, EmailIcon, LinkedInIcon, TwitterIcon } from '../../assets/icons';
import Button from '../Button/Button';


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
    <div id="sidebar" className="relative flex flex-col w-[480px] h-full shadow-[8px_0_16px_-8px_rgba(0,0,0,0.10)]">
    {/* Sidebar */}

      <div id="content-wrapper" className="flex flex-col w-full h-full z-10">
      {/* Wrapper for z-index */}

        <div id="head" className="flex flex-col h-fit p-8 gap-2">
        {/* Head */}
          <div id="title-flex" className="flex items-center gap-3 opacity-80">
          {/* Title */}
            <LogoIcon className="text-black" />
           <h1 className="font-serif text-[40px] leading-[52px] align-middle text-black">Bastien BARTYS</h1>
          </div>
          <div id="links-layout" className="flex gap-2">
          {/* Links */}
            <Button icon={<CvIcon/>} href="">cv</Button>
            <Button icon={<EmailIcon/>} href="mailto:deborahdordoni@gmail.com">email</Button>
            <Button icon={<LinkedInIcon/>} href="https://linkedin.com/in/bb-dd/">linkedin</Button>
            <Button icon={<TwitterIcon/>} href="https://twitter.com/BastienBartys">twitter</Button>
          </div>
        </div>


        <div id="chat" className="flex flex-auto flex-col w-full h-full p-8 gap-4 overflow-hidden">
        {/* Chat */}

          <div id="recent-chat" className="flex flex-col flex-none h-fit gap-4 border-gray-200">
          {/* Chat Sessions */}
            <h4 className="text-sm font-medium text-black/60">Recent Chats</h4>
            <div className="flex flex-col gap-2">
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
        <div className="flex flex-1 flex-col justify-end overflow-y-auto gap-8">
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

    {/* Background - behind everything */}
    <div id="added-background" className="absolute z-0 inset-0 bg-[#f5f5f5] mix-blend-luminosity"></div>

    </div>
  );
}; 