import React, { useEffect } from 'react';

export const ValidationWarning = ({ message, onClose }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => onClose(), 4000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div style={styles.container}>
      <span style={styles.icon}>⚠️</span>
      <span style={styles.message}>{message}</span>
      <button style={styles.close} onClick={onClose}>×</button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    backgroundColor: '#fffbeb',
    border: '1px solid #fbbf24',
    borderRadius: '6px',
    marginBottom: '16px'
  },
  icon: {
    fontSize: '16px'
  },
  message: {
    flex: 1,
    fontSize: '13px',
    color: '#92400e',
    fontWeight: '500'
  },
  close: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#92400e',
    fontSize: '20px',
    cursor: 'pointer',
    padding: '0 4px',
    lineHeight: '1'
  }
};
