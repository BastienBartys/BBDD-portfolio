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
    <div id="sidebar" className="relative flex flex-col w-[480px] overflow-hidden min-h-0 shadow-[8px_0_16px_-8px_rgba(0,0,0,0.10)]">
    {/* Sidebar */}

      <div id="content-wrapper" className="flex flex-col w-full h-screen min-h-0 z-10">
      {/* Wrapper for z-index */}

        <div id="head" className="flex flex-none flex-col h-fit p-8 gap-2">
        {/* Head */}
          <div id="title-flex" className="flex items-center gap-3 opacity-80">
          {/* Title */}
            <LogoIcon className="text-black" />
           <h1 className="font-serif text-[40px] leading-[52px] align-middle text-black">Bastien BARTYS</h1>
          </div>
          <div id="links-layout" className="flex gap-2">
          {/* Links */}
            <Button icon={<CvIcon/>} href="https://drive.google.com/file/d/1xWrxrr6IjyuHDrdQHii3zbb6HwbqAUtV/view?usp=drive_link">cv</Button>
            <Button icon={<EmailIcon/>} href="mailto:deborahdordoni@gmail.com">email</Button>
            <Button icon={<LinkedInIcon/>} href="https://linkedin.com/in/bb-dd/">linkedin</Button>
            <Button icon={<TwitterIcon/>} href="https://twitter.com/BastienBartys">twitter</Button>
          </div>
        </div>


          {/* Scrollable section */}
          <div id="content-wrapper" className="flex flex-col h-full overflow-auto overlay-scroll -mb-2">
            {/* Chat Messages, Inner flex */}
            <div className="relative flex flex-col h-fit p-8 gap-8 mt-auto">
              {chatMessages.map((message) => (
                <ChatMessageComponent key={message.id} message={message} />
              ))}
              {/* End marker out of layout so it doesn't create a gap */}
              <div ref={chatEndRef} className="absolute bottom-0" />
            </div>
          </div>


          {/* Message Input */}
          <ChatInput
            messageInput={messageInput}
            onMessageInputChange={setMessageInput}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </div>

    {/* Background - behind everything */}
    <div id="added-background" className="absolute z-0 inset-0 bg-[#f5f5f5] mix-blend-luminosity"></div>

    </div>
  );
}; 