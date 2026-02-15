import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step06Build = () => {
  return (
    <StepPage
      stepNumber={6}
      title="06 — Build"
      description="Build the application"
      nextRoute="/rb/07-test"
    />
  );
};
