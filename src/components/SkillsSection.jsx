import React, { useState } from 'react';
import { TagInput } from './TagInput';

export const SkillsSection = ({ skills, onUpdate }) => {
  const [loading, setLoading] = useState(false);

  const addSkill = (category, skill) => {
    const current = skills[category] || [];
    onUpdate({ ...skills, [category]: [...current, skill] });
  };

  const removeSkill = (category, index) => {
    const current = skills[category] || [];
    onUpdate({ ...skills, [category]: current.filter((_, i) => i !== index) });
  };

  const handleSuggest = () => {
    setLoading(true);
    setTimeout(() => {
      onUpdate({
        technical: [...(skills.technical || []), 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
        soft: [...(skills.soft || []), 'Team Leadership', 'Problem Solving'],
        tools: [...(skills.tools || []), 'Git', 'Docker', 'AWS']
      });
      setLoading(false);
    }, 1000);
  };

  const categories = [
    { key: 'technical', label: 'Technical Skills' },
    { key: 'soft', label: 'Soft Skills' },
    { key: 'tools', label: 'Tools & Technologies' }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Skills</h2>
        <button style={styles.suggestBtn} onClick={handleSuggest} disabled={loading}>
          {loading ? '⏳ Loading...' : '✨ Suggest Skills'}
        </button>
      </div>
      {categories.map(cat => (
        <div key={cat.key} style={styles.category}>
          <label style={styles.label}>
            {cat.label} ({(skills[cat.key] || []).length})
          </label>
          <TagInput
            tags={skills[cat.key] || []}
            onAdd={(skill) => addSkill(cat.key, skill)}
            onRemove={(idx) => removeSkill(cat.key, idx)}
            placeholder="Type and press Enter"
          />
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#000',
    margin: 0
  },
  suggestBtn: {
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer'
  },
  category: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#666'
  }
};
