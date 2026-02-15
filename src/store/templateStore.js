import { useState, useEffect } from 'react';

const STORAGE_KEY = 'resumeTemplate';
const COLOR_KEY = 'resumeColor';

export const useTemplateStore = () => {
  const [template, setTemplate] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored || 'classic';
  });

  const [color, setColor] = useState(() => {
    const stored = localStorage.getItem(COLOR_KEY);
    return stored || 'teal';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, template);
  }, [template]);

  useEffect(() => {
    localStorage.setItem(COLOR_KEY, color);
  }, [color]);

  return { template, setTemplate, color, setColor };
};
