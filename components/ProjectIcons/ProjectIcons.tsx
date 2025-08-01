import React from 'react';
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

export const ProjectIcons = {
  Globe: () => <Globe className="w-8 h-8" />,
  Folder: () => <Folder className="w-8 h-8" />,
  MessageCircle: () => <MessageCircle className="w-8 h-8" />,
  Smartphone: () => <Smartphone className="w-8 h-8" />,
  Database: () => <Database className="w-8 h-8" />,
  Palette: () => <Palette className="w-8 h-8" />,
  Code: () => <Code className="w-8 h-8" />,
  User: () => <User className="w-8 h-8" />,
  Send: () => <Send className="w-8 h-8" />,
}; 