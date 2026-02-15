import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PremiumLayout } from '../components/PremiumLayout';
import { BuildPanel } from '../components/BuildPanel';
import { useArtifactStore } from '../store/artifactStore';

export const StepPage = ({ stepNumber, title, description, nextRoute }) => {
  const navigate = useNavigate();
  const { setArtifact, isStepComplete, canAccessStep } = useArtifactStore();

  useEffect(() => {
    if (!canAccessStep(stepNumber)) {
      navigate('/rb/01-problem');
    }
  }, [stepNumber, canAccessStep, navigate]);

  const handleArtifactUpload = (step, data) => {
    setArtifact(step, data);
  };

  const handleNext = () => {
    if (isStepComplete(stepNumber) && nextRoute) {
      navigate(nextRoute);
    }
  };

  return (
    <PremiumLayout
      projectName="AI Resume Builder"
      stepNumber={stepNumber}
      totalSteps={8}
      status={isStepComplete(stepNumber) ? 'Complete' : 'Active'}
      buildPanel={
        <BuildPanel 
          stepNumber={stepNumber}
          onArtifactUpload={handleArtifactUpload}
        />
      }
    >
      <div style={styles.contextHeader}>
        <h1 style={styles.title}>{title}</h1>
        <p style={styles.description}>{description}</p>
      </div>

      <div style={styles.content}>
        <p style={styles.instruction}>
          Complete the build panel on the right to proceed to the next step.
        </p>
      </div>

      <div style={styles.navigation}>
        <button 
          style={{
            ...styles.nextButton,
            ...(isStepComplete(stepNumber) ? {} : styles.nextButtonDisabled)
          }}
          onClick={handleNext}
          disabled={!isStepComplete(stepNumber)}
        >
          Next Step →
        </button>
      </div>
    </PremiumLayout>
  );
};

const styles = {
  contextHeader: {
    marginBottom: '32px',
    paddingBottom: '24px',
    borderBottom: '1px solid #333'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    margin: '0 0 12px 0',
    color: '#fff'
  },
  description: {
    fontSize: '16px',
    color: '#888',
    margin: 0,
    lineHeight: '1.6'
  },
  content: {
    marginBottom: '32px'
  },
  instruction: {
    fontSize: '14px',
    color: '#aaa',
    lineHeight: '1.6'
  },
  navigation: {
    display: 'flex',
    justifyContent: 'flex-end',
    paddingTop: '24px',
    borderTop: '1px solid #333'
  },
  nextButton: {
    backgroundColor: '#2563eb',
    border: 'none',
    borderRadius: '6px',
    padding: '12px 24px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  nextButtonDisabled: {
    backgroundColor: '#404040',
    color: '#666',
    cursor: 'not-allowed'
  }
};
