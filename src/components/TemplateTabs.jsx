import React from 'react';

export const TemplateTabs = ({ selected, onSelect }) => {
  const templates = ['classic', 'modern', 'minimal'];

  return (
    <div style={styles.container}>
      <span style={styles.label}>Template:</span>
      <div style={styles.tabs}>
        {templates.map(t => (
          <button
            key={t}
            style={{
              ...styles.tab,
              ...(selected === t && styles.tabActive)
            }}
            onClick={() => onSelect(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '20px',
    paddingBottom: '16px',
    borderBottom: '1px solid #e5e5e5'
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#666'
  },
  tabs: {
    display: 'flex',
    gap: '8px'
  },
  tab: {
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '6px 16px',
    fontSize: '13px',
    fontWeight: '500',
    color: '#666',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  tabActive: {
    backgroundColor: '#000',
    borderColor: '#000',
    color: '#fff'
  }
};
