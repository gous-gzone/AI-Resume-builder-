import React from 'react';
import { Navigation } from '../components/Navigation';
import { ResumePreview } from '../components/ResumePreview';
import { ATSScore } from '../components/ATSScore';
import { ImprovementPanel } from '../components/ImprovementPanel';
import { TemplatePicker } from '../components/TemplatePicker';
import { ColorPicker } from '../components/ColorPicker';
import { BulletGuidance } from '../components/BulletGuidance';
import { SkillsSection } from '../components/SkillsSection';
import { CollapsibleProject } from '../components/CollapsibleProject';
import { useResumeStore } from '../store/resumeStore';
import { useTemplateStore } from '../store/templateStore';

export const BuilderPage = () => {
  const store = useResumeStore();
  const { template, setTemplate, color, setColor } = useTemplateStore();
  const { score, suggestions } = store.calculateATSScore();
  const improvements = store.getTopImprovements();

  return (
    <div style={styles.container}>
      <Navigation />
      <div style={styles.main}>
        <div style={styles.formPanel}>
          <div style={styles.header}>
            <h1 style={styles.title}>Resume Builder</h1>
            <button style={styles.sampleBtn} onClick={store.loadSample}>
              Load Sample Data
            </button>
          </div>

          <ATSScore score={score} suggestions={suggestions} />
          <ImprovementPanel improvements={improvements} />

          <div style={styles.form}>
            {/* Personal Info */}
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Personal Info</h2>
              <input style={styles.input} placeholder="Full Name" value={store.data.personal.name} onChange={e => store.updatePersonal('name', e.target.value)} />
              <input style={styles.input} placeholder="Email" value={store.data.personal.email} onChange={e => store.updatePersonal('email', e.target.value)} />
              <input style={styles.input} placeholder="Phone" value={store.data.personal.phone} onChange={e => store.updatePersonal('phone', e.target.value)} />
              <input style={styles.input} placeholder="Location" value={store.data.personal.location} onChange={e => store.updatePersonal('location', e.target.value)} />
            </section>

            {/* Summary */}
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Summary</h2>
              <textarea style={styles.textarea} placeholder="Professional summary..." value={store.data.summary} onChange={e => store.updateSummary(e.target.value)} rows={4} />
            </section>

            {/* Experience */}
            <section style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Experience</h2>
                <button style={styles.addBtn} onClick={store.addExperience}>+ Add</button>
              </div>
              {store.data.experience.map((exp, i) => (
                <div key={i} style={styles.entry}>
                  <input style={styles.input} placeholder="Company" value={exp.company} onChange={e => store.updateExperience(i, 'company', e.target.value)} />
                  <input style={styles.input} placeholder="Role" value={exp.role} onChange={e => store.updateExperience(i, 'role', e.target.value)} />
                  <input style={styles.input} placeholder="Duration (e.g. 2020 - 2023)" value={exp.duration} onChange={e => store.updateExperience(i, 'duration', e.target.value)} />
                  <textarea style={styles.textarea} placeholder="Description" value={exp.description} onChange={e => store.updateExperience(i, 'description', e.target.value)} rows={3} />
                  <BulletGuidance text={exp.description} />
                  <button style={styles.removeBtn} onClick={() => store.removeExperience(i)}>Remove</button>
                </div>
              ))}
            </section>

            {/* Projects */}
            <section style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Projects</h2>
                <button style={styles.addBtn} onClick={store.addProject}>+ Add Project</button>
              </div>
              {store.data.projects.map((proj, i) => (
                <CollapsibleProject
                  key={i}
                  project={proj}
                  index={i}
                  onUpdate={store.updateProject}
                  onRemove={store.removeProject}
                />
              ))}
            </section>

            {/* Education */}
            <section style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Education</h2>
                <button style={styles.addBtn} onClick={store.addEducation}>+ Add</button>
              </div>
              {store.data.education.map((edu, i) => (
                <div key={i} style={styles.entry}>
                  <input style={styles.input} placeholder="School" value={edu.school} onChange={e => store.updateEducation(i, 'school', e.target.value)} />
                  <input style={styles.input} placeholder="Degree" value={edu.degree} onChange={e => store.updateEducation(i, 'degree', e.target.value)} />
                  <input style={styles.input} placeholder="Year" value={edu.year} onChange={e => store.updateEducation(i, 'year', e.target.value)} />
                  <input style={styles.input} placeholder="GPA (optional)" value={edu.gpa} onChange={e => store.updateEducation(i, 'gpa', e.target.value)} />
                  <button style={styles.removeBtn} onClick={() => store.removeEducation(i)}>Remove</button>
                </div>
              ))}
            </section>

            {/* Skills */}
            <section style={styles.section}>
              <SkillsSection
                skills={store.data.skillsCategories || { technical: [], soft: [], tools: [] }}
                onUpdate={store.updateSkillsCategories}
              />
            </section>

            {/* Links */}
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Links</h2>
              <input style={styles.input} placeholder="GitHub URL" value={store.data.links.github} onChange={e => store.updateLinks('github', e.target.value)} />
              <input style={styles.input} placeholder="LinkedIn URL" value={store.data.links.linkedin} onChange={e => store.updateLinks('linkedin', e.target.value)} />
            </section>
          </div>
        </div>

        <div style={styles.previewPanel}>
          <div style={styles.previewHeader}>
            <TemplatePicker selected={template} onSelect={setTemplate} />
            <ColorPicker selected={color} onSelect={setColor} />
          </div>
          <ResumePreview data={store.data} template={template} color={color} />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#fff' },
  main: { display: 'flex', flex: 1, overflow: 'hidden' },
  formPanel: { flex: '0 0 50%', overflowY: 'auto', padding: '40px', backgroundColor: '#fafafa' },
  previewPanel: { flex: '0 0 50%', overflowY: 'auto', backgroundColor: '#f5f5f5' },
  previewHeader: { padding: '24px 24px 0 24px', backgroundColor: '#f5f5f5' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' },
  title: { fontSize: '28px', fontWeight: '700', color: '#000', margin: 0 },
  sampleBtn: { backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '6px', padding: '10px 20px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' },
  form: { display: 'flex', flexDirection: 'column', gap: '32px' },
  section: { display: 'flex', flexDirection: 'column', gap: '12px' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: '16px', fontWeight: '600', color: '#000', margin: 0 },
  addBtn: { backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '6px', padding: '6px 12px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' },
  entry: { display: 'flex', flexDirection: 'column', gap: '8px', padding: '16px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e5e5' },
  input: { backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '6px', padding: '10px 12px', fontSize: '14px', color: '#000' },
  textarea: { backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '6px', padding: '10px 12px', fontSize: '14px', color: '#000', fontFamily: 'inherit', resize: 'vertical' },
  removeBtn: { alignSelf: 'flex-start', backgroundColor: 'transparent', border: 'none', color: '#999', fontSize: '12px', cursor: 'pointer', padding: '4px 0' }
};
