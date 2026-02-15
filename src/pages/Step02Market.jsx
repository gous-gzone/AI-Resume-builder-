import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step02Market = () => {
  return (
    <StepPage
      stepNumber={2}
      title="02 — Market"
      description="Analyze the market and target audience"
      nextRoute="/rb/03-architecture"
    />
  );
};
