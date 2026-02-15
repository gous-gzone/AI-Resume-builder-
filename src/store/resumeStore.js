import { useState, useEffect } from 'react';

const STORAGE_KEY = 'resumeBuilderData';

const initialData = {
  personal: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skillsCategories: { technical: [], soft: [], tools: [] },
  skills: '',
  links: { github: '', linkedin: '' }
};

const sampleData = {
  personal: { 
    name: 'Alex Johnson', 
    email: 'alex.johnson@email.com', 
    phone: '+1 (555) 123-4567', 
    location: 'San Francisco, CA' 
  },
  summary: 'Full-stack software engineer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud infrastructure.',
  education: [
    { school: 'Stanford University', degree: 'BS Computer Science', year: '2018', gpa: '3.8' }
  ],
  experience: [
    { 
      company: 'Tech Corp', 
      role: 'Senior Software Engineer', 
      duration: '2020 - Present',
      description: 'Led development of microservices architecture serving 10M+ users. Reduced API latency by 40%.'
    },
    { 
      company: 'StartupXYZ', 
      role: 'Software Engineer', 
      duration: '2018 - 2020',
      description: 'Built customer-facing dashboard using React and Node.js. Implemented CI/CD pipeline.'
    }
  ],
  projects: [
    { 
      title: 'E-commerce Platform',
      description: 'Built full-stack e-commerce platform with payment integration and real-time inventory.',
      techStack: ['React', 'Node.js', 'PostgreSQL'],
      liveUrl: '',
      githubUrl: '',
      name: 'E-commerce Platform', 
      tech: 'React, Node.js, PostgreSQL'
    }
  ],
  skillsCategories: {
    technical: ['JavaScript', 'React', 'Node.js', 'Python'],
    soft: ['Team Leadership', 'Problem Solving'],
    tools: ['Git', 'Docker', 'AWS']
  },
  skills: 'JavaScript, React, Node.js, Python, AWS, Docker, PostgreSQL, MongoDB',
  links: { 
    github: 'github.com/alexjohnson', 
    linkedin: 'linkedin.com/in/alexjohnson' 
  }
};

export const useResumeStore = () => {
  const [data, setData] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updatePersonal = (field, value) => {
    setData(prev => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
  };

  const updateSummary = (value) => {
    setData(prev => ({ ...prev, summary: value }));
  };

  const updateSkillsCategories = (value) => {
    setData(prev => ({ ...prev, skillsCategories: value }));
  };

  const updateSkills = (value) => {
    setData(prev => ({ ...prev, skills: value }));
  };

  const updateLinks = (field, value) => {
    setData(prev => ({ ...prev, links: { ...prev.links, [field]: value } }));
  };

  const addEducation = () => {
    setData(prev => ({ 
      ...prev, 
      education: [...prev.education, { school: '', degree: '', year: '', gpa: '' }] 
    }));
  };

  const updateEducation = (index, field, value) => {
    setData(prev => ({
      ...prev,
      education: prev.education.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const removeEducation = (index) => {
    setData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addExperience = () => {
    setData(prev => ({ 
      ...prev, 
      experience: [...prev.experience, { company: '', role: '', duration: '', description: '' }] 
    }));
  };

  const updateExperience = (index, field, value) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const removeExperience = (index) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const addProject = () => {
    setData(prev => ({ 
      ...prev, 
      projects: [...prev.projects, { title: '', description: '', techStack: [], liveUrl: '', githubUrl: '', name: '', tech: '' }] 
    }));
  };

  const updateProject = (index, field, value) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const removeProject = (index) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const loadSample = () => {
    setData(sampleData);
  };

  const calculateATSScore = () => {
    let score = 0;
    const suggestions = [];
    const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'created', 'managed', 'implemented', 'launched', 'achieved'];

    // Name (+10)
    if (data.personal.name) {
      score += 10;
    } else {
      suggestions.push('Add your name (+10 points)');
    }

    // Email (+10)
    if (data.personal.email) {
      score += 10;
    } else {
      suggestions.push('Add your email (+10 points)');
    }

    // Summary > 50 chars (+10)
    if (data.summary.length > 50) {
      score += 10;
    } else {
      suggestions.push('Add a professional summary (+10 points)');
    }

    // Summary contains action verbs (+10)
    const summaryLower = data.summary.toLowerCase();
    if (actionVerbs.some(verb => summaryLower.includes(verb))) {
      score += 10;
    } else if (data.summary.length > 50) {
      suggestions.push('Use action verbs in summary (+10 points)');
    }

    // Experience with bullets (+15)
    if (data.experience.length >= 1 && data.experience.some(exp => exp.description)) {
      score += 15;
    } else {
      suggestions.push('Add work experience with details (+15 points)');
    }

    // Education (+10)
    if (data.education.length >= 1) {
      score += 10;
    } else {
      suggestions.push('Add education (+10 points)');
    }

    // Skills count (+10)
    const totalSkills = (data.skillsCategories?.technical?.length || 0) +
                       (data.skillsCategories?.soft?.length || 0) +
                       (data.skillsCategories?.tools?.length || 0);
    if (totalSkills >= 5) {
      score += 10;
    } else {
      suggestions.push(`Add more skills (${totalSkills}/5) (+10 points)`);
    }

    // Projects (+10)
    if (data.projects.length >= 1) {
      score += 10;
    } else {
      suggestions.push('Add at least 1 project (+10 points)');
    }

    // Phone (+5)
    if (data.personal.phone) {
      score += 5;
    } else {
      suggestions.push('Add phone number (+5 points)');
    }

    // LinkedIn (+5)
    if (data.links.linkedin) {
      score += 5;
    } else {
      suggestions.push('Add LinkedIn profile (+5 points)');
    }

    // GitHub (+5)
    if (data.links.github) {
      score += 5;
    } else {
      suggestions.push('Add GitHub profile (+5 points)');
    }

    return { score: Math.min(score, 100), suggestions: suggestions.slice(0, 5) };
  };

  const getTopImprovements = () => {
    const improvements = [];

    // Check projects
    if (data.projects.length < 2) {
      improvements.push('Add more projects to showcase your work.');
    }

    // Check numbers
    const hasNumbers = [...data.experience, ...data.projects].some(item => {
      const text = item.description || '';
      return /\d+[%kKmM]?|\d+\.\d+|\d+x|\d+X/.test(text);
    });
    if (!hasNumbers) {
      improvements.push('Include measurable impact with numbers in your bullets.');
    }

    // Check summary
    const wordCount = data.summary.trim().split(/\s+/).filter(w => w.length > 0).length;
    if (wordCount < 40) {
      improvements.push('Expand your summary to 40-120 words.');
    }

    // Check skills
    const skillsCount = data.skills.split(',').filter(s => s.trim().length > 0).length;
    if (skillsCount < 8) {
      improvements.push('Add more skills to reach at least 8.');
    }

    // Check experience
    if (data.experience.length === 0) {
      improvements.push('Add internship or project work experience.');
    }

    return improvements.slice(0, 3);
  };

  return {
    data,
    updatePersonal,
    updateSummary,
    updateSkillsCategories,
    updateSkills,
    updateLinks,
    addEducation,
    updateEducation,
    removeEducation,
    addExperience,
    updateExperience,
    removeExperience,
    addProject,
    updateProject,
    removeProject,
    loadSample,
    calculateATSScore,
    getTopImprovements
  };
};
