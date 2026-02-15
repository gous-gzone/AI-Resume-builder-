import { useState, useEffect } from 'react';

const STORAGE_KEY = 'rb_artifacts';

const initialState = {
  rb_step_1_artifact: null,
  rb_step_2_artifact: null,
  rb_step_3_artifact: null,
  rb_step_4_artifact: null,
  rb_step_5_artifact: null,
  rb_step_6_artifact: null,
  rb_step_7_artifact: null,
  rb_step_8_artifact: null,
  lovable_link: '',
  github_link: '',
  deploy_link: ''
};

export const useArtifactStore = () => {
  const [artifacts, setArtifacts] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(artifacts));
  }, [artifacts]);

  const setArtifact = (step, data) => {
    setArtifacts(prev => ({ ...prev, [`rb_step_${step}_artifact`]: data }));
  };

  const setLink = (type, value) => {
    setArtifacts(prev => ({ ...prev, [`${type}_link`]: value }));
  };

  const isStepComplete = (step) => {
    return artifacts[`rb_step_${step}_artifact`] !== null;
  };

  const canAccessStep = (step) => {
    if (step === 1) return true;
    return isStepComplete(step - 1);
  };

  return { artifacts, setArtifact, setLink, isStepComplete, canAccessStep };
};
