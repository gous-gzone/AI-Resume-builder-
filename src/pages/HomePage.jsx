import React from 'react';
import { useNavigate } from 'react-router-dom';

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.headline}>Build a Resume That Gets Read.</h1>
        <button style={styles.cta} onClick={() => navigate('/builder')}>
          Start Building
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#fff'
  },
  content: {
    textAlign: 'center',
    maxWidth: '600px',
    padding: '40px'
  },
  headline: {
    fontSize: '56px',
    fontWeight: '700',
    color: '#000',
    margin: '0 0 40px 0',
    lineHeight: '1.1',
    letterSpacing: '-1px'
  },
  cta: {
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '16px 40px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s'
  }
};
