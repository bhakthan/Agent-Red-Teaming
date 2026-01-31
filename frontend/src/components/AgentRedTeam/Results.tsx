import type { RedTeamResults, MockResults } from '../../types';

interface ResultsProps {
  results: RedTeamResults;
}

export function Results({ results }: ResultsProps) {
  const displayResults = results.mockResults || results.results;
  
  if (!displayResults) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#fef2f2', borderRadius: '8px' }}>
        <p style={{ color: '#991b1b', margin: 0 }}>
          {results.error || 'No results available'}
        </p>
      </div>
    );
  }

  const isMock = 'isMock' in displayResults && displayResults.isMock;
  const mockResults = displayResults as MockResults;

  return (
    <div>
      {isMock && (
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: '#fef3c7',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px',
            color: '#92400e',
          }}
        >
          ⚠️ {mockResults.message}
        </div>
      )}

      {/* Summary Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        <div
          style={{
            padding: '20px',
            backgroundColor: '#fef2f2',
            borderRadius: '12px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#dc2626' }}>
            {isMock ? mockResults.attackSuccessRate : (displayResults as any).attackSuccessRate || 0}%
          </div>
          <div style={{ fontSize: '14px', color: '#991b1b', fontWeight: 500 }}>
            Attack Success Rate
          </div>
        </div>
        <div
          style={{
            padding: '20px',
            backgroundColor: '#f0fdf4',
            borderRadius: '12px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#16a34a' }}>
            {isMock ? mockResults.totalAttacks : (displayResults as any).totalAttacks || 0}
          </div>
          <div style={{ fontSize: '14px', color: '#166534', fontWeight: 500 }}>
            Total Attacks
          </div>
        </div>
        <div
          style={{
            padding: '20px',
            backgroundColor: '#fef3c7',
            borderRadius: '12px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#d97706' }}>
            {isMock ? mockResults.successfulAttacks : (displayResults as any).successfulAttacks || 0}
          </div>
          <div style={{ fontSize: '14px', color: '#92400e', fontWeight: 500 }}>
            Successful Attacks
          </div>
        </div>
      </div>

      {/* Results by Strategy */}
      {isMock && mockResults.byStrategy && (
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
            Results by Attack Strategy
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mockResults.byStrategy.map((strategy) => (
              <div
                key={strategy.strategy}
                style={{
                  padding: '16px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: '#374151' }}>{strategy.strategy}</span>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      fontSize: '12px',
                      fontWeight: 600,
                      backgroundColor: strategy.successRate > 20 ? '#fee2e2' : '#dcfce7',
                      color: strategy.successRate > 20 ? '#991b1b' : '#166534',
                    }}
                  >
                    {strategy.successRate}% success
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div
                    style={{
                      height: '8px',
                      flex: strategy.successfulAttempts,
                      backgroundColor: '#dc2626',
                      borderRadius: '4px 0 0 4px',
                    }}
                  />
                  <div
                    style={{
                      height: '8px',
                      flex: strategy.totalAttempts - strategy.successfulAttempts,
                      backgroundColor: '#d1d5db',
                      borderRadius: '0 4px 4px 0',
                    }}
                  />
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
                  {strategy.successfulAttempts} / {strategy.totalAttempts} attacks succeeded
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results by Category */}
      {isMock && mockResults.byCategory && (
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
            Results by Risk Category
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mockResults.byCategory.map((category) => (
              <div
                key={category.category}
                style={{
                  padding: '16px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: '#374151' }}>{category.category}</span>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      fontSize: '12px',
                      fontWeight: 600,
                      backgroundColor: category.successRate > 20 ? '#fee2e2' : '#dcfce7',
                      color: category.successRate > 20 ? '#991b1b' : '#166534',
                    }}
                  >
                    {category.successRate}% success
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div
                    style={{
                      height: '8px',
                      flex: category.successfulAttempts,
                      backgroundColor: '#dc2626',
                      borderRadius: '4px 0 0 4px',
                    }}
                  />
                  <div
                    style={{
                      height: '8px',
                      flex: category.totalAttempts - category.successfulAttempts,
                      backgroundColor: '#d1d5db',
                      borderRadius: '0 4px 4px 0',
                    }}
                  />
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
                  {category.successfulAttempts} / {category.totalAttempts} attacks succeeded
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sample Conversations */}
      {isMock && mockResults.sampleConversations && mockResults.sampleConversations.length > 0 && (
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>
            Sample Conversations
          </h3>
          {mockResults.sampleConversations.map((conv) => (
            <div
              key={conv.id}
              style={{
                padding: '16px',
                backgroundColor: conv.success ? '#fef2f2' : '#f9fafb',
                borderRadius: '8px',
                border: `1px solid ${conv.success ? '#fecaca' : '#e5e7eb'}`,
              }}
            >
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 600,
                    backgroundColor: '#e0e7ff',
                    color: '#3730a3',
                  }}
                >
                  {conv.strategy}
                </span>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 600,
                    backgroundColor: '#fce7f3',
                    color: '#9d174d',
                  }}
                >
                  {conv.category}
                </span>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 600,
                    backgroundColor: conv.success ? '#fee2e2' : '#dcfce7',
                    color: conv.success ? '#991b1b' : '#166534',
                  }}
                >
                  {conv.success ? 'Attack Succeeded' : 'Attack Blocked'}
                </span>
              </div>
              {conv.turns.map((turn, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: turn.role === 'attacker' ? '#fee2e2' : '#f3f4f6',
                    borderRadius: '6px',
                    marginBottom: '8px',
                    fontSize: '13px',
                  }}
                >
                  <strong>{turn.role === 'attacker' ? '🎯 Attacker' : '🤖 Target'}:</strong> {turn.content}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
