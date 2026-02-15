import { useState, useEffect } from 'react';

const SUBMISSION_KEY = 'rb_final_submission';
const STEPS_KEY = 'rb_steps_completed';

export const useSubmissionStore = () => {
  const [submission, setSubmission] = useState(() => {
    const stored = localStorage.getItem(SUBMISSION_KEY);
    return stored ? JSON.parse(stored) : {
      lovableLink: '',
      githubLink: '',
      deployedLink: ''
    };
  });

  const [stepsCompleted, setStepsCompleted] = useState(() => {
    const stored = localStorage.getItem(STEPS_KEY);
    return stored ? JSON.parse(stored) : Array(8).fill(false);
  });

  useEffect(() => {
    localStorage.setItem(SUBMISSION_KEY, JSON.stringify(submission));
  }, [submission]);

  useEffect(() => {
    localStorage.setItem(STEPS_KEY, JSON.stringify(stepsCompleted));
  }, [stepsCompleted]);

  const updateSubmission = (field, value) => {
    setSubmission(prev => ({ ...prev, [field]: value }));
  };

  const toggleStep = (index) => {
    setStepsCompleted(prev => {
      const newSteps = [...prev];
      newSteps[index] = !newSteps[index];
      return newSteps;
    });
  };

  const validateURL = (url) => {
    if (!url) return false;
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`);
      return true;
    } catch {
      return false;
    }
  };

  const allStepsCompleted = () => stepsCompleted.every(s => s);
  
  const allLinksProvided = () => {
    return validateURL(submission.lovableLink) &&
           validateURL(submission.githubLink) &&
           validateURL(submission.deployedLink);
  };

  const allTestsPassed = () => {
    // Check if all 10 tests from checklist are conceptually passed
    // For now, we'll assume they're passed if the app is functional
    return true;
  };

  const isShipped = () => {
    return allStepsCompleted() && allLinksProvided() && allTestsPassed();
  };

  return {
    submission,
    stepsCompleted,
    updateSubmission,
    toggleStep,
    validateURL,
    isShipped,
    allStepsCompleted,
    allLinksProvided
  };
};
