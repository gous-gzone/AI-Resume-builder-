import React, { useState } from 'react';
import { TagInput } from './TagInput';

export const CollapsibleProject = ({ project, index, onUpdate, onRemove }) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleChange = (field, value) => {
    onUpdate(index, field, value);
  };

  const addTech = (tech) => {
    const current = project.techStack || [];
    handleChange('techStack', [...current, tech]);
  };

  const removeTech = (idx) => {
    const current = project.techStack || [];
    handleChange('techStack', current.filter((_, i) => i !== idx));
  };

  const remaining = 200 - (project.description?.length || 0);

  return (
    <div style={styles.container}>
      <div style={styles.header} onClick={() => setIsOpen(!isOpen)}>
        <span style={styles.title}>{project.title || 'Untitled Project'}</span>
        <span style={styles.toggle}>{isOpen ? '▼' : '▶'}</span>
      </div>
      {isOpen && (
        <div style={styles.content}>
          <input
            style={styles.input}
            placeholder="Project Title"
            value={project.title || ''}
            onChange={e => handleChange('title', e.target.value)}
          />
          <div>
            <textarea
              style={styles.textarea}
              placeholder="Description (max 200 chars)"
              value={project.description || ''}
              onChange={e => handleChange('description', e.target.value.slice(0, 200))}
              rows={3}
              maxLength={200}
            />
            <div style={styles.counter}>{remaining} characters remaining</div>
          </div>
          <div>
            <label style={styles.label}>Tech Stack</label>
            <TagInput
              tags={project.techStack || []}
              onAdd={addTech}
              onRemove={removeTech}
              placeholder="Type and press Enter"
            />
          </div>
          <input
            style={styles.input}
            placeholder="Live URL (optional)"
            value={project.liveUrl || ''}
            onChange={e => handleChange('liveUrl', e.target.value)}
          />
          <input
            style={styles.input}
            placeholder="GitHub URL (optional)"
            value={project.githubUrl || ''}
            onChange={e => handleChange('githubUrl', e.target.value)}
          />
          <button style={styles.removeBtn} onClick={() => onRemove(index)}>
            Delete Project
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#fff',
    border: '1px solid #e5e5e5',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  header: {
    padding: '12px 16px',
    backgroundColor: '#fafafa',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    userSelect: 'none'
  },
  title: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#000'
  },
  toggle: {
    fontSize: '12px',
    color: '#666'
  },
  content: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  input: {
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '10px 12px',
    fontSize: '14px',
    color: '#000'
  },
  textarea: {
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '10px 12px',
    fontSize: '14px',
    color: '#000',
    fontFamily: 'inherit',
    resize: 'vertical'
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#666',
    marginBottom: '6px',
    display: 'block'
  },
  counter: {
    fontSize: '11px',
    color: '#999',
    marginTop: '4px',
    textAlign: 'right'
  },
  removeBtn: {
    alignSelf: 'flex-start',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#ef4444',
    fontSize: '13px',
    cursor: 'pointer',
    padding: '4px 0',
    fontWeight: '500'
  }
};
