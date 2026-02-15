import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step04HLD = () => {
  return (
    <StepPage
      stepNumber={4}
      title="04 — HLD"
      description="Create high-level design"
      nextRoute="/rb/05-lld"
    />
  );
};
