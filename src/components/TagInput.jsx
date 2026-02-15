import React, { useState } from 'react';

export const TagInput = ({ tags = [], onAdd, onRemove, placeholder }) => {
  const [input, setInput] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      onAdd(input.trim());
      setInput('');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.tags}>
        {tags.map((tag, i) => (
          <div key={i} style={styles.tag}>
            <span style={styles.tagText}>{tag}</span>
            <button style={styles.tagRemove} onClick={() => onRemove(i)}>×</button>
          </div>
        ))}
        <input
          style={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : ''}
        />
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '8px',
    minHeight: '42px'
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    alignItems: 'center'
  },
  tag: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#f0f0f0',
    border: '1px solid #ddd',
    borderRadius: '4px',
    padding: '4px 8px',
    fontSize: '13px'
  },
  tagText: {
    color: '#333'
  },
  tagRemove: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#666',
    fontSize: '16px',
    cursor: 'pointer',
    padding: '0 2px',
    lineHeight: '1'
  },
  input: {
    border: 'none',
    outline: 'none',
    fontSize: '14px',
    flex: 1,
    minWidth: '120px',
    padding: '4px'
  }
};
