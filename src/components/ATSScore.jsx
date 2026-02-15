import React from 'react';

export const ATSScore = ({ score, suggestions }) => {
  const getScoreColor = () => {
    if (score >= 80) return '#000';
    if (score >= 60) return '#666';
    return '#999';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.label}>ATS Readiness Score</span>
        <span style={{...styles.score, color: getScoreColor()}}>{score}</span>
      </div>
      
      <div style={styles.meterBg}>
        <div style={{...styles.meterFill, width: `${score}%`}} />
      </div>

      {suggestions.length > 0 && (
        <div style={styles.suggestions}>
          {suggestions.map((suggestion, i) => (
            <div key={i} style={styles.suggestion}>
              • {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#fafafa',
    borderRadius: '8px',
    border: '1px solid #e5e5e5',
    marginBottom: '24px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  score: {
    fontSize: '32px',
    fontWeight: '700'
  },
  meterBg: {
    height: '8px',
    backgroundColor: '#e5e5e5',
    borderRadius: '4px',
    overflow: 'hidden',
    marginBottom: '16px'
  },
  meterFill: {
    height: '100%',
    backgroundColor: '#000',
    transition: 'width 0.3s ease'
  },
  suggestions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  suggestion: {
    fontSize: '12px',
    color: '#666',
    lineHeight: '1.5'
  }
};
