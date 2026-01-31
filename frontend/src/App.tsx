import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useChallenges, usePlaygroundStatus } from './hooks/useApi';
import { LessonList } from './components/LessonList';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { AgentRedTeamPage } from './pages/AgentRedTeamPage';

const queryClient = new QueryClient();

function AppLayout() {
  const { data: challenges = [], isLoading } = useChallenges();
  const { data: playgroundStatus } = usePlaygroundStatus();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: '320px',
          backgroundColor: '#f9fafb',
          borderRight: '1px solid #e5e7eb',
          overflowY: 'auto',
          flexShrink: 0,
        }}
      >
        {/* Header */}
        <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
          <a href="/" style={{ textDecoration: 'none' }}>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
              🔴 AI Red Teaming
            </h1>
          </a>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '8px 0 0 0' }}>
            Microsoft Foundry Demo
          </p>
          
          {/* Playground Status */}
          <div
            style={{
              marginTop: '12px',
              padding: '8px 12px',
              backgroundColor: playgroundStatus?.connected ? '#dcfce7' : '#fef3c7',
              borderRadius: '6px',
              fontSize: '12px',
              color: playgroundStatus?.connected ? '#166534' : '#92400e',
            }}
          >
            {playgroundStatus?.connected
              ? '✅ Playground Labs Connected'
              : '⚠️ Playground Labs Offline'}
          </div>
        </div>

        <LessonList challenges={challenges} isLoading={isLoading} />
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lesson/:id" element={<LessonPage />} />
          <Route path="/agent-redteam" element={<AgentRedTeamPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
