import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, User, Folder, Code, Palette, Database, Globe, Smartphone } from 'lucide-react';

// Mock data for chat sessions
const mockChatSessions = [
  { id: 1, title: "Getting Started", lastMessage: "Hello! How can I help you today?", timestamp: "2 hours ago" },
  { id: 2, title: "Project Ideas", lastMessage: "Let me suggest some interesting projects...", timestamp: "1 day ago" },
  { id: 3, title: "Tech Stack Discussion", lastMessage: "React with Next.js is a great choice!", timestamp: "3 days ago" },
];

// Mock data for projects
const mockProjects = [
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

// Mock messages for active chat
const mockMessages = [
  { id: 1, text: "Hello! I'm your AI clone. How can I help you today?", sender: "bot", timestamp: "10:30 AM" },
  { id: 2, text: "Hi! Can you tell me about your latest projects?", sender: "user", timestamp: "10:31 AM" },
  { id: 3, text: "I'd be happy to! I've been working on several exciting projects lately. You can see them in the project grid to the right. Is there a particular type of project you're interested in?", sender: "bot", timestamp: "10:32 AM" },
];

// Sidebar Component
const Sidebar = () => {
  const [messages, setMessages] = useState(mockMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [activeSession, setActiveSession] = useState(mockChatSessions[0]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: "Thanks for your message! I'm processing your request and will get back to you with helpful information.",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botResponse]);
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
          {mockChatSessions.map((session) => (
            <div
              key={session.id}
              onClick={() => setActiveSession(session)}
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                activeSession.id === session.id ? 'bg-blue-100 border border-blue-200' : 'bg-white hover:bg-gray-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <h5 className="text-sm font-medium text-gray-900 truncate">{session.title}</h5>
                <span className="text-xs text-gray-500">{session.timestamp}</span>
              </div>
              <p className="text-xs text-gray-600 mt-1 truncate">{session.lastMessage}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
              message.sender === 'user' 
                ? 'bg-blue-500 text-white' 
                : 'bg-white border border-gray-200 text-gray-900'
            }`}>
              <p className="text-sm">{message.text}</p>
              <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(e)}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSendMessage}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Project Card Component
const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center space-x-4 mb-4">
        <div className={`${project.color} rounded-lg p-3 text-white`}>
          {project.icon}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.name}</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

// Project Grid Component
const ProjectGrid = () => {
  return (
    <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Projects</h1>
          <p className="text-gray-600">A collection of projects I've been working on</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <ProjectGrid />
    </div>
  );
};

export default App;