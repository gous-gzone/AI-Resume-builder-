import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step07Test = () => {
  return (
    <StepPage
      stepNumber={7}
      title="07 — Test"
      description="Test the application"
      nextRoute="/rb/08-ship"
    />
  );
};
