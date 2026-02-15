import React from 'react';

export const ImprovementPanel = ({ improvements }) => {
  if (improvements.length === 0) {
    return (
      <div style={styles.container}>
        <h3 style={styles.title}>Top 3 Improvements</h3>
        <div style={styles.success}>
          ✓ Your resume looks great! Keep refining.
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Top 3 Improvements</h3>
      <div style={styles.list}>
        {improvements.map((improvement, i) => (
          <div key={i} style={styles.item}>
            <span style={styles.number}>{i + 1}</span>
            <span style={styles.text}>{improvement}</span>
          </div>
        ))}
      </div>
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
  title: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    margin: '0 0 12px 0'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  item: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start'
  },
  number: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: '#3b82f6',
    color: '#fff',
    fontSize: '11px',
    fontWeight: '600',
    flexShrink: 0
  },
  text: {
    fontSize: '12px',
    color: '#333',
    lineHeight: '1.5',
    flex: 1
  },
  success: {
    fontSize: '12px',
    color: '#10b981',
    fontWeight: '500'
  }
};
