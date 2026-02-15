import React from 'react';

const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved', 
  'created', 'optimized', 'automated', 'managed', 'launched', 'delivered',
  'architected', 'established', 'increased', 'reduced', 'achieved', 'drove',
  'spearheaded', 'coordinated', 'executed', 'streamlined', 'enhanced'
];

export const BulletGuidance = ({ text }) => {
  const suggestions = [];
  
  if (text && text.trim()) {
    const firstWord = text.trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, '');
    const startsWithActionVerb = ACTION_VERBS.includes(firstWord);
    
    if (!startsWithActionVerb) {
      suggestions.push('Start with a strong action verb.');
    }
    
    const hasNumbers = /\d+[%kKmM]?|\d+\.\d+|\d+x|\d+X/.test(text);
    if (!hasNumbers) {
      suggestions.push('Add measurable impact (numbers).');
    }
  }

  if (suggestions.length === 0) return null;

  return (
    <div style={styles.container}>
      {suggestions.map((s, i) => (
        <div key={i} style={styles.suggestion}>
          💡 {s}
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginTop: '4px'
  },
  suggestion: {
    fontSize: '11px',
    color: '#f59e0b',
    fontStyle: 'italic'
  }
};
