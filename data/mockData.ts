import { ChatSession, ChatMessage, Project } from '../types';
import { 
  Send, 
  MessageCircle, 
  User, 
  Folder, 
  Code, 
  Palette, 
  Database, 
  Globe, 
  Smartphone 
} from 'lucide-react';

export const mockChatSessions: ChatSession[] = [
  { 
    id: 1, 
    title: "Getting Started", 
    lastMessage: "Hello! How can I help you today?", 
    timestamp: "2 hours ago" 
  },
  { 
    id: 2, 
    title: "Project Ideas", 
    lastMessage: "Let me suggest some interesting projects...", 
    timestamp: "1 day ago" 
  },
  { 
    id: 3, 
    title: "Tech Stack Discussion", 
    lastMessage: "React with Next.js is a great choice!", 
    timestamp: "3 days ago" 
  },
];

export const mockProjects: Project[] = [
  {
    id: 1,
    name: "E-Commerce Platform",
    description: "Full-stack online store with payment integration",
    tags: ["React", "Node.js", "MongoDB"],
    icon: <Globe className="w-8 h-8" />,
    color: "bg-blue-500"
  },
  {
    id: 2,
    name: "Task Management App",
    description: "Collaborative project management tool",
    tags: ["Next.js", "TypeScript", "Prisma"],
    icon: <Folder className="w-8 h-8" />,
    color: "bg-green-500"
  },
  {
    id: 3,
    name: "AI Chat Interface",
    description: "Conversational AI with natural language processing",
    tags: ["Python", "TensorFlow", "FastAPI"],
    icon: <MessageCircle className="w-8 h-8" />,
    color: "bg-purple-500"
  },
  {
    id: 4,
    name: "Mobile Weather App",
    description: "Real-time weather tracking with location services",
    tags: ["React Native", "Expo", "Weather API"],
    icon: <Smartphone className="w-8 h-8" />,
    color: "bg-orange-500"
  },
  {
    id: 5,
    name: "Data Visualization Dashboard",
    description: "Interactive charts and analytics platform",
    tags: ["D3.js", "React", "PostgreSQL"],
    icon: <Database className="w-8 h-8" />,
    color: "bg-indigo-500"
  },
  {
    id: 6,
    name: "Design System Library",
    description: "Reusable UI components and design tokens",
    tags: ["Storybook", "CSS", "Figma"],
    icon: <Palette className="w-8 h-8" />,
    color: "bg-pink-500"
  },
  {
    id: 7,
    name: "Code Editor Extension",
    description: "VS Code plugin for enhanced productivity",
    tags: ["TypeScript", "VS Code API", "Node.js"],
    icon: <Code className="w-8 h-8" />,
    color: "bg-red-500"
  },
  {
    id: 8,
    name: "Blockchain Wallet",
    description: "Secure cryptocurrency wallet application",
    tags: ["Solidity", "Web3.js", "React"],
    icon: <Database className="w-8 h-8" />,
    color: "bg-yellow-500"
  }
];

export const initialChatMessages: ChatMessage[] = [
  { 
    id: 1, 
    text: "Hello! I'm your AI clone. How can I help you today?", 
    sender: "bot", 
    timestamp: "10:30 AM" 
  },
  { 
    id: 2, 
    text: "Hi! Can you tell me about your latest projects?", 
    sender: "user", 
    timestamp: "10:31 AM" 
  },
  { 
    id: 3, 
    text: "I'd be happy to! I've been working on several exciting projects lately. You can see them in the project grid to the right. Is there a particular type of project you're interested in?", 
    sender: "bot", 
    timestamp: "10:32 AM" 
  },
]; 