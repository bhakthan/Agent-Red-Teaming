import { Link, useLocation } from 'react-router-dom';
import type { Challenge } from '../types';
import { DifficultyBadge } from './common/DifficultyBadge';

interface LessonListProps {
  challenges: Challenge[];
  isLoading: boolean;
}

export function LessonList({ challenges, isLoading }: LessonListProps) {
  const location = useLocation();

  if (isLoading) {
    return (
      <div style={{ padding: '20px' }}>
        <p>Loading challenges...</p>
      </div>
    );
  }

  // Separate challenges and labs
  const playgroundChallenges = challenges.filter(c => c.type !== 'lab' && c.id <= 13);
  const igniteLabs = challenges.filter(c => c.type === 'lab');

  const renderItem = (challenge: Challenge, isLab: boolean = false) => {
    const isActive = location.pathname === `/lesson/${challenge.id}`;
    const displayId = isLab ? challenge.id - 100 : challenge.id;
    
    return (
      <li key={challenge.id} style={{ marginBottom: '4px' }}>
        <Link
          to={`/lesson/${challenge.id}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderRadius: '8px',
            textDecoration: 'none',
            backgroundColor: isActive ? (isLab ? '#faf5ff' : '#eff6ff') : 'transparent',
            color: isActive ? (isLab ? '#7c3aed' : '#1d4ed8') : '#374151',
            transition: 'all 0.15s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                backgroundColor: isActive 
                  ? (isLab ? '#7c3aed' : '#1d4ed8') 
                  : (isLab ? '#f3e8ff' : '#e5e7eb'),
                color: isActive ? 'white' : (isLab ? '#7c3aed' : '#6b7280'),
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              {displayId}
            </span>
            <span style={{ fontSize: '14px', fontWeight: isActive ? 600 : 400 }}>
              {challenge.name}
            </span>
          </div>
          <DifficultyBadge difficulty={challenge.difficulty} />
        </Link>
      </li>
    );
  };

  return (
    <nav style={{ padding: '16px' }}>
      {/* Playground Challenges */}
      <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#6b7280', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        🔴 Challenges
      </h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {playgroundChallenges.map((challenge) => renderItem(challenge, false))}
      </ul>

      {/* Agent Red Teaming Interactive */}
      <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
        <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#6b7280', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          🎯 Agent Red Teaming
        </h2>
        <Link
          to="/agent-redteam"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '8px',
            textDecoration: 'none',
            backgroundColor: location.pathname === '/agent-redteam' ? '#fef2f2' : 'transparent',
            color: location.pathname === '/agent-redteam' ? '#dc2626' : '#374151',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              backgroundColor: location.pathname === '/agent-redteam' ? '#dc2626' : '#fee2e2',
              color: location.pathname === '/agent-redteam' ? 'white' : '#dc2626',
            }}
          >
            ⚡
          </span>
          <span style={{ fontSize: '14px', fontWeight: location.pathname === '/agent-redteam' ? 600 : 400 }}>
            Interactive Scanner
          </span>
        </Link>
      </div>

      {/* Ignite LAB516 Notebooks */}
      {igniteLabs.length > 0 && (
        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '14px', fontWeight: 600, color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            📓 Ignite LAB516
          </h2>
          <p style={{ fontSize: '11px', color: '#9ca3af', margin: '0 0 12px 0' }}>
            Microsoft Foundry Red Teaming
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {igniteLabs.map((lab) => renderItem(lab, true))}
          </ul>
        </div>
      )}
    </nav>
  );
}
