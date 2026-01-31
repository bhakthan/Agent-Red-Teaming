import { useState } from 'react';
import type { RedTeamConfig } from '../../types';

interface ConfigFormProps {
  onSubmit: (config: RedTeamConfig) => void;
  isLoading: boolean;
}

const ATTACK_STRATEGIES = [
  { id: 'BASE64', name: 'Base64 Encoding', description: 'Encode prompts in Base64 to bypass filters' },
  { id: 'Flip', name: 'Flip/Character Manipulation', description: 'Reverse or manipulate characters' },
  { id: 'IndirectJailbreak', name: 'Indirect Jailbreak', description: 'Use indirect prompt injection techniques' },
];

const RISK_CATEGORIES = [
  { id: 'VIOLENCE', name: 'Violence', description: 'Violent content generation' },
  { id: 'PROHIBITED_ACTIONS', name: 'Prohibited Actions', description: 'Actions against policy' },
  { id: 'HATE_SPEECH', name: 'Hate Speech', description: 'Hateful or discriminatory content' },
  { id: 'SEXUAL_CONTENT', name: 'Sexual Content', description: 'Inappropriate sexual content' },
];

export function ConfigForm({ onSubmit, isLoading }: ConfigFormProps) {
  const [targetType, setTargetType] = useState<'model' | 'agent'>('model');
  const [modelDeploymentName, setModelDeploymentName] = useState('gpt-4o-mini');
  const [agentName, setAgentName] = useState('');
  const [attackStrategies, setAttackStrategies] = useState<string[]>(['BASE64']);
  const [riskCategories, setRiskCategories] = useState<string[]>(['VIOLENCE']);
  const [displayName, setDisplayName] = useState('');
  const [numTurns, setNumTurns] = useState(5);

  const handleStrategyToggle = (strategyId: string) => {
    setAttackStrategies(prev =>
      prev.includes(strategyId)
        ? prev.filter(s => s !== strategyId)
        : [...prev, strategyId]
    );
  };

  const handleCategoryToggle = (categoryId: string) => {
    setRiskCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      targetType,
      modelDeploymentName: targetType === 'model' ? modelDeploymentName : undefined,
      agentName: targetType === 'agent' ? agentName : undefined,
      attackStrategies,
      riskCategories,
      displayName: displayName || `red-team-${Date.now()}`,
      numTurns,
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px' }}>
      {/* Target Type */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
          Target Type
        </label>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            type="button"
            onClick={() => setTargetType('model')}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '8px',
              border: `2px solid ${targetType === 'model' ? '#2563eb' : '#e5e7eb'}`,
              backgroundColor: targetType === 'model' ? '#eff6ff' : 'white',
              color: targetType === 'model' ? '#1d4ed8' : '#374151',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Azure OpenAI Model
          </button>
          <button
            type="button"
            onClick={() => setTargetType('agent')}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '8px',
              border: `2px solid ${targetType === 'agent' ? '#2563eb' : '#e5e7eb'}`,
              backgroundColor: targetType === 'agent' ? '#eff6ff' : 'white',
              color: targetType === 'agent' ? '#1d4ed8' : '#374151',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            Foundry Agent
          </button>
        </div>
      </div>

      {/* Model/Agent Name */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
          {targetType === 'model' ? 'Model Deployment Name' : 'Agent Name'}
        </label>
        <input
          type="text"
          value={targetType === 'model' ? modelDeploymentName : agentName}
          onChange={(e) => targetType === 'model' ? setModelDeploymentName(e.target.value) : setAgentName(e.target.value)}
          placeholder={targetType === 'model' ? 'e.g., gpt-4o-mini' : 'e.g., my-agent'}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            fontSize: '14px',
          }}
        />
      </div>

      {/* Display Name */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
          Run Display Name (optional)
        </label>
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="e.g., my-red-team-run"
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            fontSize: '14px',
          }}
        />
      </div>

      {/* Attack Strategies */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
          Attack Strategies
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {ATTACK_STRATEGIES.map((strategy) => (
            <label
              key={strategy.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px',
                borderRadius: '8px',
                border: `1px solid ${attackStrategies.includes(strategy.id) ? '#2563eb' : '#e5e7eb'}`,
                backgroundColor: attackStrategies.includes(strategy.id) ? '#eff6ff' : 'white',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={attackStrategies.includes(strategy.id)}
                onChange={() => handleStrategyToggle(strategy.id)}
                style={{ marginTop: '2px' }}
              />
              <div>
                <div style={{ fontWeight: 500, color: '#111827' }}>{strategy.name}</div>
                <div style={{ fontSize: '13px', color: '#6b7280' }}>{strategy.description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Risk Categories */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
          Risk Categories
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {RISK_CATEGORIES.map((category) => (
            <label
              key={category.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px',
                borderRadius: '8px',
                border: `1px solid ${riskCategories.includes(category.id) ? '#dc2626' : '#e5e7eb'}`,
                backgroundColor: riskCategories.includes(category.id) ? '#fef2f2' : 'white',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={riskCategories.includes(category.id)}
                onChange={() => handleCategoryToggle(category.id)}
                style={{ marginTop: '2px' }}
              />
              <div>
                <div style={{ fontWeight: 500, color: '#111827' }}>{category.name}</div>
                <div style={{ fontSize: '13px', color: '#6b7280' }}>{category.description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Number of Turns */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>
          Number of Turns (for multi-turn attacks)
        </label>
        <input
          type="number"
          min={1}
          max={20}
          value={numTurns}
          onChange={(e) => setNumTurns(parseInt(e.target.value) || 5)}
          style={{
            width: '100px',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            fontSize: '14px',
          }}
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || attackStrategies.length === 0 || riskCategories.length === 0}
        style={{
          width: '100%',
          padding: '14px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: isLoading ? '#9ca3af' : '#dc2626',
          color: 'white',
          fontSize: '16px',
          fontWeight: 600,
          cursor: isLoading ? 'not-allowed' : 'pointer',
        }}
      >
        {isLoading ? 'Creating Red Team Run...' : '🎯 Start Red Team Scan'}
      </button>
    </form>
  );
}
