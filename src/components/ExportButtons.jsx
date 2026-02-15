import React, { useState } from 'react';

export const ExportButtons = ({ data, onValidationWarning, onToast }) => {
  const [copied, setCopied] = useState(false);

  const validateResume = () => {
    const warnings = [];
    if (!data.personal.name) warnings.push('Name is missing');
    if (data.experience.length === 0 && data.projects.length === 0) {
      warnings.push('At least one project or experience is recommended');
    }
    return warnings;
  };

  const handlePrint = () => {
    const warnings = validateResume();
    if (warnings.length > 0) {
      onValidationWarning('Your resume may look incomplete.');
    }
    if (onToast) {
      onToast('PDF export ready! Check your downloads.');
    }
    setTimeout(() => window.print(), 100);
  };

  const generatePlainText = () => {
    let text = '';
    
    // Name
    if (data.personal.name) {
      text += `${data.personal.name}\n`;
    }
    
    // Contact
    const contact = [data.personal.email, data.personal.phone, data.personal.location]
      .filter(Boolean).join(' | ');
    if (contact) {
      text += `${contact}\n`;
    }
    
    // Links
    const links = [data.links.github, data.links.linkedin].filter(Boolean).join(' | ');
    if (links) {
      text += `${links}\n`;
    }
    
    text += '\n';
    
    // Summary
    if (data.summary) {
      text += `SUMMARY\n${data.summary}\n\n`;
    }
    
    // Experience
    if (data.experience.length > 0) {
      text += `EXPERIENCE\n`;
      data.experience.forEach(exp => {
        text += `\n${exp.role || 'Role'} - ${exp.company || 'Company'}`;
        if (exp.duration) text += ` (${exp.duration})`;
        text += '\n';
        if (exp.description) text += `${exp.description}\n`;
      });
      text += '\n';
    }
    
    // Projects
    if (data.projects.length > 0) {
      text += `PROJECTS\n`;
      data.projects.forEach(proj => {
        text += `\n${proj.name || 'Project Name'}`;
        if (proj.tech) text += ` - ${proj.tech}`;
        text += '\n';
        if (proj.description) text += `${proj.description}\n`;
      });
      text += '\n';
    }
    
    // Education
    if (data.education.length > 0) {
      text += `EDUCATION\n`;
      data.education.forEach(edu => {
        text += `\n${edu.school || 'School'}`;
        if (edu.degree) text += ` - ${edu.degree}`;
        if (edu.year) text += ` (${edu.year})`;
        if (edu.gpa) text += ` - GPA: ${edu.gpa}`;
        text += '\n';
      });
      text += '\n';
    }
    
    // Skills
    if (data.skills) {
      text += `SKILLS\n${data.skills}\n`;
    }
    
    return text.trim();
  };

  const handleCopyText = () => {
    const warnings = validateResume();
    if (warnings.length > 0) {
      onValidationWarning('Your resume may look incomplete.');
    }
    
    const plainText = generatePlainText();
    navigator.clipboard.writeText(plainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      <button style={styles.button} onClick={handlePrint}>
        🖨️ Print / Save as PDF
      </button>
      <button style={{...styles.button, ...styles.buttonSecondary}} onClick={handleCopyText}>
        {copied ? '✓ Copied!' : '📋 Copy Resume as Text'}
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    gap: '12px',
    marginBottom: '20px'
  },
  button: {
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 20px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  },
  buttonSecondary: {
    backgroundColor: '#fff',
    color: '#000',
    border: '1px solid #ddd'
  }
};
