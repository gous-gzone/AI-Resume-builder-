import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step05LLD = () => {
  return (
    <StepPage
      stepNumber={5}
      title="05 — LLD"
      description="Create low-level design"
      nextRoute="/rb/06-build"
    />
  );
};
