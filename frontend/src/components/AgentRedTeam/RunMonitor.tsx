import type { RedTeamRun } from '../../types';

interface RunMonitorProps {
  runs: RedTeamRun[];
  selectedRunId: string | null;
  onSelectRun: (id: string) => void;
}

export function RunMonitor({ runs, selectedRunId, onSelectRun }: RunMonitorProps) {
  if (runs.length === 0) {
    return (
      <div
        style={{
          padding: '32px',
          textAlign: 'center',
          backgroundColor: '#f9fafb',
          borderRadius: '12px',
          color: '#6b7280',
        }}
      >
        <p>No red team runs yet. Create one to get started!</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return { bg: '#dcfce7', text: '#166534' };
      case 'running': return { bg: '#dbeafe', text: '#1e40af' };
      case 'pending': return { bg: '#fef3c7', text: '#92400e' };
      case 'failed': return { bg: '#fee2e2', text: '#991b1b' };
      default: return { bg: '#f3f4f6', text: '#374151' };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✅';
      case 'running': return '🔄';
      case 'pending': return '⏳';
      case 'failed': return '❌';
      default: return '❓';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
        Red Team Runs
      </h3>
      {runs.map((run) => {
        const colors = getStatusColor(run.status);
        const isSelected = run.id === selectedRunId;
        
        return (
          <button
            key={run.id}
            onClick={() => onSelectRun(run.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px',
              borderRadius: '8px',
              border: `2px solid ${isSelected ? '#2563eb' : '#e5e7eb'}`,
              backgroundColor: isSelected ? '#eff6ff' : 'white',
              cursor: 'pointer',
              textAlign: 'left',
              width: '100%',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, color: '#111827', marginBottom: '4px' }}>
                {run.displayName}
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                {new Date(run.createdAt).toLocaleString()}
              </div>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 500,
                backgroundColor: colors.bg,
                color: colors.text,
              }}
            >
              {getStatusIcon(run.status)} {run.status}
            </span>
          </button>
        );
      })}
    </div>
  );
}
