import { ReactNode } from 'react';

export interface ChatSession {
  id: number;
  title: string;
  lastMessage: string;
  timestamp: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  tags: string[];
  icon: ReactNode;
  color: string;
}

export interface ProjectCardProps {
  project: Project;
}

export interface ChatMessageProps {
  message: ChatMessage;
}

export interface ChatInputProps {
  messageInput: string;
  onMessageInputChange: (value: string) => void;
  onSendMessage: (e: React.FormEvent) => void;
  isLoading?: boolean;
} 