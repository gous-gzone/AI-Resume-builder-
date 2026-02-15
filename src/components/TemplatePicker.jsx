import React from 'react';

const templates = [
  { id: 'classic', name: 'Classic', icon: '📄' },
  { id: 'modern', name: 'Modern', icon: '🎨' },
  { id: 'minimal', name: 'Minimal', icon: '✨' }
];

export const TemplatePicker = ({ selected, onSelect }) => {
  return (
    <div style={styles.container}>
      <label style={styles.label}>Template</label>
      <div style={styles.templates}>
        {templates.map(t => (
          <div
            key={t.id}
            style={{
              ...styles.template,
              ...(selected === t.id && styles.templateActive)
            }}
            onClick={() => onSelect(t.id)}
          >
            <div style={styles.thumbnail}>
              {t.id === 'classic' && <ClassicThumb />}
              {t.id === 'modern' && <ModernThumb />}
              {t.id === 'minimal' && <MinimalThumb />}
            </div>
            {selected === t.id && <div style={styles.checkmark}>✓</div>}
            <div style={styles.templateName}>{t.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ClassicThumb = () => (
  <svg width="100" height="120" viewBox="0 0 100 120">
    <rect width="100" height="120" fill="#fff" stroke="#ddd" />
    <line x1="10" y1="15" x2="90" y2="15" stroke="#000" strokeWidth="2" />
    <rect x="10" y="25" width="80" height="4" fill="#333" />
    <rect x="10" y="35" width="60" height="3" fill="#999" />
    <line x1="10" y1="50" x2="90" y2="50" stroke="#000" strokeWidth="1" />
    <rect x="10" y="60" width="80" height="3" fill="#333" />
    <rect x="10" y="68" width="70" height="2" fill="#999" />
    <rect x="10" y="73" width="75" height="2" fill="#999" />
  </svg>
);

const ModernThumb = () => (
  <svg width="100" height="120" viewBox="0 0 100 120">
    <rect width="100" height="120" fill="#fff" stroke="#ddd" />
    <rect x="0" y="0" width="30" height="120" fill="#e8f4f8" />
    <rect x="5" y="10" width="20" height="3" fill="#333" />
    <rect x="5" y="18" width="18" height="2" fill="#999" />
    <rect x="5" y="30" width="20" height="2" fill="#999" />
    <rect x="5" y="35" width="15" height="2" fill="#999" />
    <rect x="40" y="15" width="50" height="4" fill="#333" />
    <rect x="40" y="25" width="45" height="2" fill="#999" />
    <rect x="40" y="30" width="50" height="2" fill="#999" />
  </svg>
);

const MinimalThumb = () => (
  <svg width="100" height="120" viewBox="0 0 100 120">
    <rect width="100" height="120" fill="#fff" stroke="#ddd" />
    <rect x="20" y="20" width="60" height="4" fill="#333" />
    <rect x="20" y="35" width="50" height="2" fill="#999" />
    <rect x="20" y="55" width="60" height="3" fill="#333" />
    <rect x="20" y="65" width="55" height="2" fill="#999" />
    <rect x="20" y="70" width="50" height="2" fill="#999" />
    <rect x="20" y="85" width="60" height="3" fill="#333" />
  </svg>
);

const styles = {
  container: {
    marginBottom: '20px'
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#666',
    marginBottom: '12px',
    display: 'block'
  },
  templates: {
    display: 'flex',
    gap: '12px'
  },
  template: {
    width: '120px',
    cursor: 'pointer',
    border: '2px solid #ddd',
    borderRadius: '8px',
    padding: '8px',
    backgroundColor: '#fff',
    transition: 'all 0.2s',
    position: 'relative'
  },
  templateActive: {
    borderColor: '#2563eb',
    boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.1)'
  },
  thumbnail: {
    marginBottom: '8px',
    display: 'flex',
    justifyContent: 'center'
  },
  checkmark: {
    position: 'absolute',
    top: '4px',
    right: '4px',
    backgroundColor: '#2563eb',
    color: '#fff',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  templateName: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#333',
    textAlign: 'center'
  }
};
