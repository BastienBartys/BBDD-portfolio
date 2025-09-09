import type { ChatSession, ChatMessage, Project } from "../types";

export const useMockData = () => {
  const mockChatSessions: ChatSession[] = [
    {
      id: 1,
      title: "Getting Started",
      lastMessage: "Hello! How can I help you today?",
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      title: "Project Ideas",
      lastMessage: "Let me suggest some interesting projects...",
      timestamp: "1 day ago",
    },
    {
      id: 3,
      title: "Tech Stack Discussion",
      lastMessage: "React with Next.js is a great choice!",
      timestamp: "3 days ago",
    },
  ];

  const mockProjects: Project[] = [
    {
      id: 1,
      name: "E-Commerce Platform",
      description: "Full-stack online store with payment integration",
      tags: ["React", "Node.js", "MongoDB"],
      iconKey: "Globe",
      color: "bg-blue-500",
    },
    {
      id: 2,
      name: "Task Management App",
      description: "Collaborative project management tool",
      tags: ["Next.js", "TypeScript", "Prisma"],
      iconKey: "Folder",
      color: "bg-green-500",
    },
    {
      id: 3,
      name: "AI Chat Interface",
      description: "Conversational AI with natural language processing",
      tags: ["Python", "TensorFlow", "FastAPI"],
      iconKey: "MessageCircle",
      color: "bg-purple-500",
    },
    {
      id: 4,
      name: "Mobile Weather App",
      description: "Real-time weather tracking with location services",
      tags: ["React Native", "Expo", "Weather API"],
      iconKey: "Smartphone",
      color: "bg-orange-500",
    },
    {
      id: 5,
      name: "Data Visualization Dashboard",
      description: "Interactive charts and analytics platform",
      tags: ["D3.js", "React", "PostgreSQL"],
      iconKey: "Database",
      color: "bg-indigo-500",
    },
    {
      id: 6,
      name: "Design System Library",
      description: "Reusable UI components and design tokens",
      tags: ["Storybook", "CSS", "Figma"],
      iconKey: "Palette",
      color: "bg-pink-500",
    },
    {
      id: 7,
      name: "Code Editor Extension",
      description: "VS Code plugin for enhanced productivity",
      tags: ["TypeScript", "VS Code API", "Node.js"],
      iconKey: "Code",
      color: "bg-red-500",
    },
    {
      id: 8,
      name: "Blockchain Wallet",
      description: "Secure cryptocurrency wallet application",
      tags: ["Solidity", "Web3.js", "React"],
      iconKey: "Database",
      color: "bg-yellow-500",
    },
  ];

  const initialChatMessages: ChatMessage[] = [
    {
      id: 1,
      text: `Hi, I'm Bastien, a freelance 360° designer.

I have a master in product design management (whatever that means) and certificates from one of the best business schools in the world.

I love learning new things, testing new tools, and lately, I've been getting into code.

When I'm not designing, you'll find me playing violin, sketching architecture concepts, or overthinking my next chess move.

I'm currently open to new opportunities in anything design related.`,

      sender: "bot",
      timestamp: "10:30 AM",
    },
  ];

  return {
    mockChatSessions,
    mockProjects,
    initialChatMessages,
  };
};
