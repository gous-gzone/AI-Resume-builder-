import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navigation = () => {
  const location = useLocation();

  const links = [
    { path: '/builder', label: 'Builder' },
    { path: '/preview', label: 'Preview' },
    { path: '/proof', label: 'Proof' }
  ];

  return (
    <nav style={styles.nav} className="no-print">
      <div style={styles.brand}>AI Resume Builder</div>
      <div style={styles.links}>
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              ...styles.link,
              ...(location.pathname === link.path && styles.linkActive)
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    backgroundColor: '#fff',
    borderBottom: '1px solid #e5e5e5'
  },
  brand: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#000'
  },
  links: {
    display: 'flex',
    gap: '32px'
  },
  link: {
    fontSize: '14px',
    color: '#666',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.2s'
  },
  linkActive: {
    color: '#000',
    fontWeight: '600'
  }
};
