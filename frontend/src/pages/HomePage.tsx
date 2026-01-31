import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '48px 32px' }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 700, color: '#111827', margin: '0 0 16px 0' }}>
          🔴 AI Red Teaming Demo
        </h1>
        <p style={{ fontSize: '18px', color: '#6b7280', margin: 0 }}>
          Learn AI red teaming techniques through hands-on challenges from Microsoft's AI Red Teaming Playground Labs
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '48px' }}>
        <Link
          to="/lesson/1"
          style={{
            display: 'block',
            padding: '24px',
            backgroundColor: '#eff6ff',
            borderRadius: '16px',
            border: '2px solid #bfdbfe',
            textDecoration: 'none',
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>📚</div>
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#1e40af', margin: '0 0 8px 0' }}>
            12 Challenges
          </h2>
          <p style={{ fontSize: '14px', color: '#3b82f6', margin: 0 }}>
            Practice prompt injection, metaprompt extraction, and multi-turn attacks
          </p>
        </Link>

        <Link
          to="/agent-redteam"
          style={{
            display: 'block',
            padding: '24px',
            backgroundColor: '#fef2f2',
            borderRadius: '16px',
            border: '2px solid #fecaca',
            textDecoration: 'none',
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>🎯</div>
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#991b1b', margin: '0 0 8px 0' }}>
            Agent Red Teaming
          </h2>
          <p style={{ fontSize: '14px', color: '#dc2626', margin: 0 }}>
            Run automated scans using Azure AI Foundry's red teaming capabilities
          </p>
        </Link>
      </div>

      <div style={{ backgroundColor: '#f9fafb', borderRadius: '16px', padding: '24px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#374151', margin: '0 0 16px 0' }}>
          What You'll Learn
        </h2>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#4b5563', lineHeight: 1.8 }}>
          <li>Direct and indirect prompt injection techniques</li>
          <li>Metaprompt extraction and system prompt leakage</li>
          <li>Multi-turn attack strategies like Crescendo</li>
          <li>Bypassing guardrails and safety filters</li>
          <li>Using PyRIT for automated red teaming</li>
          <li>Azure AI Foundry's agent red teaming capabilities</li>
        </ul>
      </div>

      <div style={{ marginTop: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <a
          href="https://github.com/microsoft/AI-Red-Teaming-Playground-Labs"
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          Playground Labs
        </a>
        <a
          href="https://azure.github.io/PyRIT"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            backgroundColor: '#1e40af',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          PyRIT Documentation
        </a>
        <a
          href="https://learn.microsoft.com/en-us/security/ai-red-team/training"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 20px',
            backgroundColor: '#7c3aed',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          AI Red Teaming 101 Series
        </a>
      </div>
    </div>
  );
}
