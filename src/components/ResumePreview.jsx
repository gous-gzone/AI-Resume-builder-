import React from 'react';
import { getColorValue } from './ColorPicker';

const getTemplateStyles = (template, color) => {
  const accentColor = getColorValue(color);
  const base = {
    classic: {
      name: { fontSize: '28px', fontWeight: '700', margin: '0 0 8px 0', color: accentColor, letterSpacing: '-0.5px', fontFamily: 'Georgia, serif' },
      header: { marginBottom: '24px', paddingBottom: '16px', borderBottom: `2px solid ${accentColor}` },
      sectionTitle: { fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 12px 0', color: accentColor, fontFamily: 'Georgia, serif', borderBottom: `1px solid ${accentColor}`, paddingBottom: '4px' },
      paper: { backgroundColor: '#fff', padding: '48px', maxWidth: '800px', margin: '0 auto', minHeight: '1056px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }
    },
    modern: {
      name: { fontSize: '32px', fontWeight: '800', margin: '0 0 12px 0', color: '#fff', letterSpacing: '-1px' },
      header: { marginBottom: '0', paddingBottom: '0', borderBottom: 'none', backgroundColor: accentColor, padding: '32px', color: '#fff', marginLeft: '-48px', marginRight: '-48px', marginTop: '-48px' },
      sectionTitle: { fontSize: '16px', fontWeight: '700', textTransform: 'none', letterSpacing: '0', margin: '0 0 16px 0', color: accentColor, borderLeft: `4px solid ${accentColor}`, paddingLeft: '12px' },
      paper: { backgroundColor: '#fff', padding: '48px', maxWidth: '800px', margin: '0 auto', minHeight: '1056px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', position: 'relative' }
    },
    minimal: {
      name: { fontSize: '24px', fontWeight: '600', margin: '0 0 6px 0', color: accentColor, letterSpacing: '0' },
      header: { marginBottom: '32px', paddingBottom: '0', borderBottom: 'none' },
      sectionTitle: { fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 16px 0', color: accentColor },
      paper: { backgroundColor: '#fff', padding: '64px', maxWidth: '800px', margin: '0 auto', minHeight: '1056px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }
    }
  };
  return base[template] || base.classic;
};

export const ResumePreview = ({ data, template = 'classic', color = 'teal' }) => {
  const templateStyles = getTemplateStyles(template, color);
  const hasContent = data.personal.name || data.summary || 
    data.experience.length > 0 || data.projects.length > 0 || 
    data.education.length > 0 || data.skills;

  if (!hasContent) {
    return (
      <div style={styles.container}>
        <div style={styles.paper}>
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>Your resume preview will appear here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={{...styles.paper, ...templateStyles.paper}} className="resume-paper">
        {/* Header */}
        <div style={{...styles.header, ...templateStyles.header}}>
          <h1 style={{...styles.name, ...templateStyles.name}}>{data.personal.name || 'Your Name'}</h1>
          <div style={styles.contact}>
            {data.personal.email && <span>{data.personal.email}</span>}
            {data.personal.phone && <span>{data.personal.phone}</span>}
            {data.personal.location && <span>{data.personal.location}</span>}
          </div>
          {(data.links.github || data.links.linkedin) && (
            <div style={styles.contact}>
              {data.links.github && <span>{data.links.github}</span>}
              {data.links.linkedin && <span>{data.links.linkedin}</span>}
            </div>
          )}
        </div>

        {/* Summary */}
        {data.summary && (
          <div style={styles.section} className="resume-section">
            <h2 style={{...styles.sectionTitle, ...templateStyles.sectionTitle}}>Summary</h2>
            <p style={styles.text}>{data.summary}</p>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <div style={styles.section} className="resume-section">
            <h2 style={{...styles.sectionTitle, ...templateStyles.sectionTitle}}>Experience</h2>
            {data.experience.map((exp, i) => (
              <div key={i} style={styles.entry} className="resume-entry">
                <div style={styles.entryHeader}>
                  <strong style={styles.entryTitle}>{exp.role || 'Role'}</strong>
                  <span style={styles.entryDate}>{exp.duration}</span>
                </div>
                <div style={styles.entrySubtitle}>{exp.company}</div>
                <p style={styles.text}>{exp.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <div style={styles.section} className="resume-section">
            <h2 style={{...styles.sectionTitle, ...templateStyles.sectionTitle}}>Projects</h2>
            {data.projects.map((proj, i) => (
              <div key={i} style={styles.entry} className="resume-entry">
                <div style={styles.projectHeader}>
                  <strong style={styles.entryTitle}>{proj.title || proj.name || 'Project Name'}</strong>
                  <div style={styles.projectLinks}>
                    {proj.liveUrl && <span style={styles.linkIcon}>🔗</span>}
                    {proj.githubUrl && <span style={styles.linkIcon}>💻</span>}
                  </div>
                </div>
                {(proj.techStack && proj.techStack.length > 0) && (
                  <div style={styles.techStack}>
                    {proj.techStack.map((tech, idx) => (
                      <span key={idx} style={styles.techPill}>{tech}</span>
                    ))}
                  </div>
                )}
                {proj.tech && !proj.techStack && <div style={styles.entrySubtitle}>{proj.tech}</div>}
                <p style={styles.text}>{proj.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <div style={styles.section} className="resume-section">
            <h2 style={{...styles.sectionTitle, ...templateStyles.sectionTitle}}>Education</h2>
            {data.education.map((edu, i) => (
              <div key={i} style={styles.entry} className="resume-entry">
                <div style={styles.entryHeader}>
                  <strong style={styles.entryTitle}>{edu.school || 'School'}</strong>
                  <span style={styles.entryDate}>{edu.year}</span>
                </div>
                <div style={styles.entrySubtitle}>
                  {edu.degree}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {((data.skillsCategories && (data.skillsCategories.technical?.length > 0 || data.skillsCategories.soft?.length > 0 || data.skillsCategories.tools?.length > 0)) || data.skills) && (
          <div style={styles.section} className="resume-section">
            <h2 style={{...styles.sectionTitle, ...templateStyles.sectionTitle}}>Skills</h2>
            {data.skillsCategories && (
              <div style={styles.skillsContainer}>
                {data.skillsCategories.technical?.length > 0 && (
                  <div style={styles.skillCategory}>
                    <strong style={styles.skillCategoryLabel}>Technical:</strong>
                    <div style={styles.skillPills}>
                      {data.skillsCategories.technical.map((skill, idx) => (
                        <span key={idx} style={styles.skillPill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
                {data.skillsCategories.soft?.length > 0 && (
                  <div style={styles.skillCategory}>
                    <strong style={styles.skillCategoryLabel}>Soft Skills:</strong>
                    <div style={styles.skillPills}>
                      {data.skillsCategories.soft.map((skill, idx) => (
                        <span key={idx} style={styles.skillPill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
                {data.skillsCategories.tools?.length > 0 && (
                  <div style={styles.skillCategory}>
                    <strong style={styles.skillCategoryLabel}>Tools & Technologies:</strong>
                    <div style={styles.skillPills}>
                      {data.skillsCategories.tools.map((skill, idx) => (
                        <span key={idx} style={styles.skillPill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            {data.skills && <p style={styles.text}>{data.skills}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#f5f5f5',
    padding: '24px',
    height: '100%',
    overflowY: 'auto'
  },
  paper: {
    backgroundColor: '#fff',
    padding: '48px',
    maxWidth: '800px',
    margin: '0 auto',
    minHeight: '1056px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  header: {
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '2px solid #000'
  },
  name: {
    fontSize: '28px',
    fontWeight: '700',
    margin: '0 0 8px 0',
    color: '#000',
    letterSpacing: '-0.5px'
  },
  contact: {
    fontSize: '11px',
    color: '#666',
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginTop: '4px'
  },
  section: {
    marginBottom: '20px'
  },
  sectionTitle: {
    fontSize: '14px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    margin: '0 0 12px 0',
    color: '#000'
  },
  entry: {
    marginBottom: '16px'
  },
  entryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '2px'
  },
  entryTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#000'
  },
  entryDate: {
    fontSize: '11px',
    color: '#666'
  },
  entrySubtitle: {
    fontSize: '12px',
    color: '#666',
    marginBottom: '4px'
  },
  text: {
    fontSize: '11px',
    lineHeight: '1.6',
    color: '#333',
    margin: '4px 0 0 0'
  },
  emptyState: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px'
  },
  emptyText: {
    fontSize: '14px',
    color: '#999',
    margin: 0
  },
  projectHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '4px'
  },
  projectLinks: {
    display: 'flex',
    gap: '8px'
  },
  linkIcon: {
    fontSize: '14px'
  },
  techStack: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '6px'
  },
  techPill: {
    fontSize: '10px',
    padding: '2px 8px',
    backgroundColor: '#f0f0f0',
    border: '1px solid #ddd',
    borderRadius: '3px',
    color: '#333'
  },
  skillsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  skillCategory: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  skillCategoryLabel: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#000'
  },
  skillPills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  skillPill: {
    fontSize: '10px',
    padding: '2px 8px',
    backgroundColor: '#f0f0f0',
    border: '1px solid #ddd',
    borderRadius: '3px',
    color: '#333'
  }
};
