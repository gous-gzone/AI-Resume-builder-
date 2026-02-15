import React from 'react';

export const CircularScore = ({ score, suggestions }) => {
  const getScoreStatus = () => {
    if (score <= 40) return { color: '#ef4444', label: 'Needs Work', bg: '#fee2e2' };
    if (score <= 70) return { color: '#f59e0b', label: 'Getting There', bg: '#fef3c7' };
    return { color: '#10b981', label: 'Strong Resume', bg: '#d1fae5' };
  };

  const status = getScoreStatus();
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div style={styles.container}>
      <div style={styles.scoreSection}>
        <div style={styles.circleContainer}>
          <svg width="120" height="120" style={styles.svg}>
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="#e5e5e5"
              strokeWidth="8"
            />
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke={status.color}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dashoffset 0.5s ease' }}
            />
          </svg>
          <div style={styles.scoreText}>
            <div style={styles.scoreNumber}>{score}</div>
            <div style={styles.scoreMax}>/100</div>
          </div>
        </div>
        <div style={{...styles.statusBadge, backgroundColor: status.bg, color: status.color}}>
          {status.label}
        </div>
      </div>

      {suggestions.length > 0 && (
        <div style={styles.suggestions}>
          <h3 style={styles.suggestionsTitle}>Improve Your Score</h3>
          {suggestions.map((s, i) => (
            <div key={i} style={styles.suggestion}>
              <span style={styles.bullet}>•</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#fff',
    border: '1px solid #e5e5e5',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px'
  },
  scoreSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '20px'
  },
  circleContainer: {
    position: 'relative',
    marginBottom: '16px'
  },
  svg: {
    display: 'block'
  },
  scoreText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center'
  },
  scoreNumber: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#000',
    lineHeight: '1'
  },
  scoreMax: {
    fontSize: '14px',
    color: '#666',
    marginTop: '2px'
  },
  statusBadge: {
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600'
  },
  suggestions: {
    borderTop: '1px solid #e5e5e5',
    paddingTop: '20px'
  },
  suggestionsTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#000',
    margin: '0 0 12px 0'
  },
  suggestion: {
    display: 'flex',
    gap: '8px',
    fontSize: '13px',
    color: '#666',
    marginBottom: '8px',
    lineHeight: '1.5'
  },
  bullet: {
    color: '#999',
    flexShrink: 0
  }
};
