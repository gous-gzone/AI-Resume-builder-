import React, { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { ResumePreview } from '../components/ResumePreview';
import { TemplatePicker } from '../components/TemplatePicker';
import { ColorPicker } from '../components/ColorPicker';
import { CircularScore } from '../components/CircularScore';
import { ExportButtons } from '../components/ExportButtons';
import { ValidationWarning } from '../components/ValidationWarning';
import { Toast } from '../components/Toast';
import { useResumeStore } from '../store/resumeStore';
import { useTemplateStore } from '../store/templateStore';

export const PreviewPage = () => {
  const { data, calculateATSScore } = useResumeStore();
  const { template, setTemplate, color, setColor } = useTemplateStore();
  const [warning, setWarning] = useState('');
  const [toast, setToast] = useState('');
  const { score, suggestions } = calculateATSScore();

  return (
    <div style={styles.container}>
      <Navigation />
      <div style={styles.header} className="no-print">
        <TemplatePicker selected={template} onSelect={setTemplate} />
        <ColorPicker selected={color} onSelect={setColor} />
        <CircularScore score={score} suggestions={suggestions} />
        <ExportButtons data={data} onValidationWarning={setWarning} onToast={setToast} />
        <ValidationWarning message={warning} onClose={() => setWarning('')} />
      </div>
      <div style={styles.main}>
        <ResumePreview data={data} template={template} color={color} />
      </div>
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  header: {
    padding: '24px 40px',
    backgroundColor: '#f5f5f5'
  },
  main: {
    flex: 1
  }
};
