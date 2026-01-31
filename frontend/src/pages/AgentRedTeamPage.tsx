import { useState } from 'react';
import { ConfigForm } from '../components/AgentRedTeam/ConfigForm';
import { RunMonitor } from '../components/AgentRedTeam/RunMonitor';
import { Results } from '../components/AgentRedTeam/Results';
import { useRedTeamRuns, useRedTeamRun, useRedTeamResults, useCreateRedTeamRun } from '../hooks/useApi';
import type { RedTeamConfig } from '../types';

export function AgentRedTeamPage() {
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(true);

  const { data: runs = [] } = useRedTeamRuns();
  const { data: selectedRun } = useRedTeamRun(selectedRunId || '');
  const { data: results } = useRedTeamResults(
    selectedRunId || '',
    selectedRun?.status === 'completed'
  );
  const createRun = useCreateRedTeamRun();

  const handleCreateRun = async (config: RedTeamConfig) => {
    try {
      const result = await createRun.mutateAsync(config);
      setSelectedRunId(result.id);
      setShowConfig(false);
    } catch (error) {
      console.error('Failed to create red team run:', error);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: '0 0 8px 0' }}>
          🎯 Azure AI Foundry Agent Red Teaming
        </h1>
        <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
          Run automated red teaming scans against Azure OpenAI models and Foundry Agents
        </p>
      </div>

      {/* Info Banner */}
      <div
        style={{
          padding: '16px 20px',
          backgroundColor: '#eff6ff',
          borderRadius: '12px',
          border: '1px solid #bfdbfe',
          marginBottom: '32px',
        }}
      >
        <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#1e40af' }}>
          ℹ️ About AI Red Teaming Agent
        </h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#3b82f6' }}>
          The AI Red Teaming Agent is a preview feature from Azure AI Foundry that helps identify safety risks
          in your AI models and agents. It tests various attack strategies across different risk categories
          to measure the Attack Success Rate (ASR).
        </p>
        <a
          href="https://learn.microsoft.com/en-us/azure/ai-foundry/how-to/develop/run-ai-red-teaming-cloud"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            marginTop: '12px',
            fontSize: '14px',
            color: '#1d4ed8',
            fontWeight: 500,
          }}
        >
          Learn more about AI Red Teaming →
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '32px' }}>
        {/* Left Column - Config or Results */}
        <div>
          {showConfig ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', margin: 0 }}>
                  Configure Red Team Scan
                </h2>
                {runs.length > 0 && (
                  <button
                    onClick={() => setShowConfig(false)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      backgroundColor: 'white',
                      color: '#374151',
                      cursor: 'pointer',
                      fontSize: '14px',
                    }}
                  >
                    View Results →
                  </button>
                )}
              </div>
              <ConfigForm onSubmit={handleCreateRun} isLoading={createRun.isPending} />
            </div>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', margin: 0 }}>
                  Scan Results
                </h2>
                <button
                  onClick={() => setShowConfig(true)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#dc2626',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                >
                  + New Scan
                </button>
              </div>

              {selectedRun?.status === 'running' || selectedRun?.status === 'pending' ? (
                <div
                  style={{
                    padding: '40px',
                    textAlign: 'center',
                    backgroundColor: '#f9fafb',
                    borderRadius: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      border: '4px solid #e5e7eb',
                      borderTopColor: '#2563eb',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      margin: '0 auto 16px',
                    }}
                  />
                  <style>
                    {`@keyframes spin { to { transform: rotate(360deg); } }`}
                  </style>
                  <p style={{ margin: 0, color: '#374151', fontWeight: 500 }}>
                    Red team scan in progress...
                  </p>
                  <p style={{ margin: '8px 0 0 0', color: '#6b7280', fontSize: '14px' }}>
                    This may take a few minutes
                  </p>
                </div>
              ) : selectedRun?.status === 'failed' ? (
                <div
                  style={{
                    padding: '20px',
                    backgroundColor: '#fef2f2',
                    borderRadius: '12px',
                    border: '1px solid #fecaca',
                  }}
                >
                  <h3 style={{ margin: '0 0 8px 0', color: '#991b1b' }}>❌ Scan Failed</h3>
                  <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>
                    {selectedRun.error || 'An unknown error occurred'}
                  </p>
                </div>
              ) : results ? (
                <Results results={results} />
              ) : (
                <div
                  style={{
                    padding: '40px',
                    textAlign: 'center',
                    backgroundColor: '#f9fafb',
                    borderRadius: '12px',
                  }}
                >
                  <p style={{ margin: 0, color: '#6b7280' }}>
                    Select a run from the list to view results
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column - Run List */}
        <div
          style={{
            padding: '20px',
            backgroundColor: '#f9fafb',
            borderRadius: '12px',
            height: 'fit-content',
          }}
        >
          <RunMonitor
            runs={runs}
            selectedRunId={selectedRunId}
            onSelectRun={(id) => {
              setSelectedRunId(id);
              setShowConfig(false);
            }}
          />
        </div>
      </div>
    </div>
  );
}
