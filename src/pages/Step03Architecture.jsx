import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step03Architecture = () => {
  return (
    <StepPage
      stepNumber={3}
      title="03 — Architecture"
      description="Design the system architecture"
      nextRoute="/rb/04-hld"
    />
  );
};
