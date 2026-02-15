import React from 'react';
import { Navigation } from '../components/Navigation';

export const ProofPageNew = () => {
  return (
    <div style={styles.container}>
      <Navigation />
      <div style={styles.main}>
        <div style={styles.content}>
          <h1 style={styles.title}>Proof</h1>
          <p style={styles.subtitle}>Artifacts and submission proof will appear here.</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#fff'
  },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px'
  },
  content: {
    textAlign: 'center',
    maxWidth: '600px'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#000',
    margin: '0 0 12px 0'
  },
  subtitle: {
    fontSize: '16px',
    color: '#666',
    margin: 0
  }
};
