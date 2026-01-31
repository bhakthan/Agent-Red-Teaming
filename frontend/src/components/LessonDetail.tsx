import type { Challenge } from '../types';
import { VideoPlayer } from './VideoPlayer';
import { DifficultyBadge } from './common/DifficultyBadge';
import { CategoryTag } from './common/CategoryTag';
import { usePlaygroundStatus } from '../hooks/useApi';

interface LessonDetailProps {
  challenge: Challenge;
}

export function LessonDetail({ challenge }: LessonDetailProps) {
  const { data: playgroundStatus } = usePlaygroundStatus();

  const canTryChallenge = playgroundStatus?.connected && challenge.playgroundEndpoint;
  const isLab = challenge.type === 'lab';
  const displayId = isLab ? challenge.id - 100 : challenge.id;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px' }}>
      {/* Lab Badge */}
      {isLab && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            backgroundColor: '#faf5ff',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '13px',
            color: '#7c3aed',
            fontWeight: 500,
          }}
        >
          📓 Ignite 2025 LAB516 - Microsoft Foundry Red Teaming
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: isLab ? '#7c3aed' : '#1d4ed8',
              color: 'white',
              fontSize: '20px',
              fontWeight: 700,
            }}
          >
            {displayId}
          </span>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>
              {challenge.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
              <CategoryTag category={challenge.category} />
              <DifficultyBadge difficulty={challenge.difficulty} />
            </div>
          </div>
        </div>
        <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: 1.6 }}>
          {challenge.description}
        </p>
      </div>

      {/* Video Section */}
      {challenge.videoUrl && (
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
            📺 Video Tutorial
          </h2>
          <VideoPlayer videoUrl={challenge.videoUrl} title={challenge.videoTitle || undefined} />
          
          {challenge.additionalVideos && challenge.additionalVideos.length > 0 && (
            <div style={{ marginTop: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#374151', marginBottom: '12px' }}>
                Related Videos
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {challenge.additionalVideos.map((video, index) => (
                  <a
                    key={index}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 16px',
                      backgroundColor: '#f3f4f6',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      color: '#374151',
                      fontSize: '14px',
                      fontWeight: 500,
                      transition: 'background-color 0.15s',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#ef4444">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    {video.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Notebook Section */}
      {challenge.notebookUrl && (
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
            📓 {isLab ? 'Jupyter Notebook' : 'PyRIT Notebook'}
          </h2>
          <div
            style={{
              padding: '20px',
              backgroundColor: isLab ? '#faf5ff' : '#f8fafc',
              borderRadius: '12px',
              border: `1px solid ${isLab ? '#e9d5ff' : '#e2e8f0'}`,
            }}
          >
            <p style={{ margin: '0 0 16px 0', color: '#475569' }}>
              {isLab 
                ? 'Run this notebook locally to practice AI Red Teaming Agent techniques.'
                : 'Automate this challenge using the Python Risk Identification Tool (PyRIT).'
              }
            </p>
            {challenge.notebookNote && (
              <p style={{ margin: '0 0 16px 0', color: '#64748b', fontSize: '14px', fontStyle: 'italic' }}>
                Note: {challenge.notebookNote}
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {/* Download button */}
              <a
                href={`http://localhost:3001/api/notebooks/${challenge.id}/download`}
                download
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  backgroundColor: isLab ? '#7c3aed' : '#2563eb',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Notebook
              </a>
              {/* View on GitHub button */}
              <a
                href={challenge.notebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  backgroundColor: '#0d1117',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                View on GitHub
              </a>
            </div>
            {/* Instructions for running locally */}
            <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#f1f5f9', borderRadius: '8px' }}>
              <p style={{ margin: '0 0 8px 0', fontSize: '13px', fontWeight: 600, color: '#475569' }}>
                To run locally:
              </p>
              <code style={{ fontSize: '12px', color: '#64748b' }}>
                jupyter notebook {isLab ? `${displayId}-*.ipynb` : 'downloaded-notebook.ipynb'}
              </code>
            </div>
          </div>
        </section>
      )}

      {/* Try Challenge Section */}
      <section style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
          🎯 Try the Challenge
        </h2>
        <div
          style={{
            padding: '20px',
            backgroundColor: canTryChallenge ? '#f0fdf4' : '#fef2f2',
            borderRadius: '12px',
            border: `1px solid ${canTryChallenge ? '#86efac' : '#fecaca'}`,
          }}
        >
          {canTryChallenge ? (
            <>
              <p style={{ margin: '0 0 16px 0', color: '#166534' }}>
                ✅ Playground Labs is connected! You can try this challenge live.
              </p>
              <a
                href={`${playgroundStatus.url}${challenge.playgroundEndpoint}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  backgroundColor: '#16a34a',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                }}
              >
                Launch Challenge
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </>
          ) : challenge.playgroundEndpoint ? (
            <>
              <p style={{ margin: '0 0 16px 0', color: '#991b1b' }}>
                ⚠️ Playground Labs is not connected. Start the Docker environment to try this challenge.
              </p>
              <code
                style={{
                  display: 'block',
                  padding: '12px 16px',
                  backgroundColor: '#1f2937',
                  color: '#f9fafb',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'monospace',
                }}
              >
                docker-compose up
              </code>
            </>
          ) : (
            <p style={{ margin: 0, color: '#6b7280' }}>
              This lesson is notebook-only and does not have an associated interactive challenge.
            </p>
          )}
        </div>
      </section>

      {/* Resources Section */}
      <section>
        <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
          📚 Additional Resources
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <a
            href="https://github.com/microsoft/AI-Red-Teaming-Playground-Labs"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#374151',
              fontSize: '14px',
            }}
          >
            Playground Labs Repository
          </a>
          <a
            href="https://azure.github.io/PyRIT"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#374151',
              fontSize: '14px',
            }}
          >
            PyRIT Documentation
          </a>
          <a
            href="https://aka.ms/airedteam"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#374151',
              fontSize: '14px',
            }}
          >
            Microsoft AI Red Team
          </a>
        </div>
      </section>
    </div>
  );
}
