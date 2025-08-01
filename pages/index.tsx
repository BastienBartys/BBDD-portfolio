import { Sidebar, ProjectGrid, Layout } from '../components';
import { mockChatSessions, mockProjects, initialChatMessages } from '../data/mockData';

export default function HomePage() {
  return (
    <Layout>
      <div className="flex h-screen bg-gray-100">
        <Sidebar 
          chatSessions={mockChatSessions}
          initialMessages={initialChatMessages}
        />
        <ProjectGrid projects={mockProjects} />
      </div>
    </Layout>
  );
} 