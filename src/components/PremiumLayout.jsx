import React from 'react';

export const PremiumLayout = ({ 
  projectName, 
  stepNumber, 
  totalSteps, 
  status, 
  children, 
  buildPanel,
  showProofFooter = false 
}) => {
  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <div style={styles.topBarLeft}>{projectName}</div>
        <div style={styles.topBarCenter}>
          Project 3 — Step {stepNumber} of {totalSteps}
        </div>
        <div style={styles.topBarRight}>
          <span style={{...styles.badge, ...styles[`badge${status}`]}}>{status}</span>
        </div>
      </div>
      
      <div style={styles.mainContent}>
        <div style={styles.workspace}>
          {children}
        </div>
        <div style={styles.buildPanel}>
          {buildPanel}
        </div>
      </div>

      {showProofFooter && (
        <div style={styles.proofFooter}>
          Proof Footer
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: '#0a0a0a',
    color: '#fff',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    backgroundColor: '#1a1a1a',
    borderBottom: '1px solid #333'
  },
  topBarLeft: {
    fontSize: '18px',
    fontWeight: '600',
    flex: 1
  },
  topBarCenter: {
    fontSize: '14px',
    color: '#888',
    flex: 1,
    textAlign: 'center'
  },
  topBarRight: {
    flex: 1,
    textAlign: 'right'
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '500'
  },
  badgeActive: {
    backgroundColor: '#1a4d2e',
    color: '#4ade80'
  },
  badgePending: {
    backgroundColor: '#4a3a1a',
    color: '#fbbf24'
  },
  badgeComplete: {
    backgroundColor: '#1e3a8a',
    color: '#60a5fa'
  },
  mainContent: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden'
  },
  workspace: {
    flex: '0 0 70%',
    padding: '32px',
    overflowY: 'auto',
    backgroundColor: '#0a0a0a'
  },
  buildPanel: {
    flex: '0 0 30%',
    backgroundColor: '#1a1a1a',
    borderLeft: '1px solid #333',
    padding: '24px',
    overflowY: 'auto'
  },
  proofFooter: {
    padding: '16px 24px',
    backgroundColor: '#1a1a1a',
    borderTop: '1px solid #333',
    textAlign: 'center'
  }
};
