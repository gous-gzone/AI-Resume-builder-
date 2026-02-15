import React, { useState } from 'react';

export const BuildPanel = ({ stepNumber, onArtifactUpload }) => {
  const [status, setStatus] = useState('pending');
  const [screenshot, setScreenshot] = useState(null);

  const handleCopy = () => {
    navigator.clipboard.writeText('// Lovable code will go here');
    alert('Copied to clipboard!');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScreenshot(file);
      onArtifactUpload(stepNumber, { file: file.name, timestamp: Date.now() });
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Build Panel</h3>
      
      <div style={styles.section}>
        <label style={styles.label}>Copy This Into Lovable</label>
        <textarea 
          style={styles.textarea}
          readOnly
          value="// Lovable code will go here"
        />
        <button style={styles.button} onClick={handleCopy}>
          📋 Copy
        </button>
      </div>

      <div style={styles.section}>
        <button style={{...styles.button, ...styles.buttonPrimary}}>
          🚀 Build in Lovable
        </button>
      </div>

      <div style={styles.section}>
        <label style={styles.label}>Status</label>
        <div style={styles.statusButtons}>
          <button 
            style={{...styles.statusBtn, ...(status === 'worked' && styles.statusBtnActive)}}
            onClick={() => setStatus('worked')}
          >
            ✓ It Worked
          </button>
          <button 
            style={{...styles.statusBtn, ...(status === 'error' && styles.statusBtnActive)}}
            onClick={() => setStatus('error')}
          >
            ✗ Error
          </button>
        </div>
      </div>

      <div style={styles.section}>
        <label style={styles.label}>Add Screenshot</label>
        <input 
          type="file" 
          accept="image/*"
          onChange={handleFileUpload}
          style={styles.fileInput}
        />
        {screenshot && (
          <div style={styles.uploadedFile}>
            ✓ {screenshot.name}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  title: {
    fontSize: '18px',
    fontWeight: '600',
    margin: 0,
    color: '#fff'
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#888'
  },
  textarea: {
    backgroundColor: '#0a0a0a',
    border: '1px solid #333',
    borderRadius: '6px',
    padding: '12px',
    color: '#fff',
    fontSize: '13px',
    fontFamily: 'monospace',
    minHeight: '100px',
    resize: 'vertical'
  },
  button: {
    backgroundColor: '#262626',
    border: '1px solid #404040',
    borderRadius: '6px',
    padding: '10px 16px',
    color: '#fff',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  buttonPrimary: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb'
  },
  statusButtons: {
    display: 'flex',
    gap: '8px'
  },
  statusBtn: {
    flex: 1,
    backgroundColor: '#262626',
    border: '1px solid #404040',
    borderRadius: '6px',
    padding: '8px',
    color: '#888',
    fontSize: '13px',
    cursor: 'pointer'
  },
  statusBtnActive: {
    backgroundColor: '#1a4d2e',
    borderColor: '#4ade80',
    color: '#4ade80'
  },
  fileInput: {
    fontSize: '13px',
    color: '#888'
  },
  uploadedFile: {
    fontSize: '13px',
    color: '#4ade80',
    padding: '8px',
    backgroundColor: '#0a2818',
    borderRadius: '4px'
  }
};
