import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step08Ship = () => {
  return (
    <StepPage
      stepNumber={8}
      title="08 — Ship"
      description="Deploy and ship the application"
      nextRoute="/rb/proof"
    />
  );
};
