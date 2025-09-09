import { ChatMessage } from '../types';

export const createUserMessage = (text: string, existingMessages: ChatMessage[]): ChatMessage => {
  return {
    id: existingMessages.length + 1,
    text,
    sender: 'user',
    timestamp: new Date().toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  };
};

export const createBotResponse = (text: string, existingMessages: ChatMessage[]): ChatMessage => {
  return {
    id: existingMessages.length + 2,
    text,
    sender: 'bot',
    timestamp: new Date().toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  };
};

export const generateBotResponse = (userMessage: string): string => {
  // Simple response logic - can be enhanced with actual AI integration
  const responses = [
    "Thanks for your message! I'm processing your request and will get back to you with helpful information.",
    "That's an interesting question! Let me think about that for a moment.",
    "I understand what you're asking. Here's what I can tell you about that.",
    "Great question! I'd be happy to help you with that.",
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}; 