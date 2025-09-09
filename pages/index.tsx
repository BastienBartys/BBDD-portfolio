import { Sidebar, ProjectGrid, Layout } from '../components';
import { mockChatSessions, mockProjects, initialChatMessages } from '../data/mockData';

export default function HomePage() {
  return (
    <Layout>
      <div className="relative z-0 flex flex-row h-screen bg-local-gradient">
        <Sidebar 
          chatSessions={mockChatSessions}
          initialMessages={initialChatMessages}
        />
        <ProjectGrid projects={mockProjects} />
      </div>
    </Layout>
  );
} 