import React from 'react';

const colors = [
  { id: 'teal', name: 'Teal', value: 'hsl(168, 60%, 40%)' },
  { id: 'navy', name: 'Navy', value: 'hsl(220, 60%, 35%)' },
  { id: 'burgundy', name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
  { id: 'forest', name: 'Forest', value: 'hsl(150, 50%, 30%)' },
  { id: 'charcoal', name: 'Charcoal', value: 'hsl(0, 0%, 25%)' }
];

export const ColorPicker = ({ selected, onSelect }) => {
  return (
    <div style={styles.container}>
      <label style={styles.label}>Accent Color</label>
      <div style={styles.colors}>
        {colors.map(c => (
          <div
            key={c.id}
            style={{
              ...styles.colorCircle,
              backgroundColor: c.value,
              ...(selected === c.id && styles.colorActive)
            }}
            onClick={() => onSelect(c.id)}
            title={c.name}
          >
            {selected === c.id && <span style={styles.checkmark}>✓</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export const getColorValue = (colorId) => {
  const color = colors.find(c => c.id === colorId);
  return color ? color.value : colors[0].value;
};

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
  colors: {
    display: 'flex',
    gap: '12px'
  },
  colorCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    cursor: 'pointer',
    border: '3px solid transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s'
  },
  colorActive: {
    borderColor: '#2563eb',
    transform: 'scale(1.1)'
  },
  checkmark: {
    color: '#fff',
    fontSize: '18px',
    fontWeight: 'bold'
  }
};
