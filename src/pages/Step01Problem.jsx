import React from 'react';
import { StepPage } from '../components/StepPage';

export const Step01Problem = () => {
  return (
    <StepPage
      stepNumber={1}
      title="01 — Problem"
      description="Define the problem your AI Resume Builder will solve"
      nextRoute="/rb/02-market"
    />
  );
};
