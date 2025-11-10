import React, { createContext, useContext, useState, useEffect } from 'react';

const StudyContext = createContext();

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudy must be used within StudyProvider');
  }
  return context;
};

const STORAGE_KEYS = {
  SUBJECTS: 'studytrack_subjects',
  GOALS: 'studytrack_goals',
  SESSIONS: 'studytrack_sessions',
  FILES: 'studytrack_files',
};

const seedData = {
  subjects: [
    { id: '1', name: 'Physics', color: '#3b82f6' },
    { id: '2', name: 'Mathematics', color: '#8b5cf6' },
    { id: '3', name: 'Chemistry', color: '#10b981' },
  ],
  goals: [
    {
      id: '1',
      title: 'Finish Physics Thermodynamics',
      subjectId: '1',
      deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      completed: false,
      note: null,
    },
    {
      id: '2',
      title: 'Complete Calculus Chapter',
      subjectId: '2',
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      completed: false,
      note: null,
    },
    {
      id: '3',
      title: 'Review Organic Chemistry Notes',
      subjectId: '3',
      deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      completed: true,
      note: 'Reviewed all key reactions and mechanisms. Feeling confident about the upcoming test.',
    },
     {
      id: '4',
      title: 'Start Electromagnetism problems',
      subjectId: '1',
      deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      completed: false,
      note: null,
    },
  ],
  sessions: [],
  files: [
      { id: 'file-1', name: 'Thermodynamics_Lecture.pdf', subjectId: '1', type: 'PDF' },
      { id: 'file-2', name: 'Calculus_Practice_Problems.docx', subjectId: '2', type: 'DOCX' },
  ],
};

export const StudyProvider = ({ children }) => {
  const [subjects, setSubjects] = useState([]);
  const [goals, setGoals] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const storedSubjects = localStorage.getItem(STORAGE_KEYS.SUBJECTS);
    const storedGoals = localStorage.getItem(STORAGE_KEYS.GOALS);
    const storedSessions = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    const storedFiles = localStorage.getItem(STORAGE_KEYS.FILES);

    if (storedSubjects && storedGoals) {
        setSubjects(JSON.parse(storedSubjects));
        setGoals(JSON.parse(storedGoals));
    } else {
        setSubjects(seedData.subjects);
        setGoals(seedData.goals);
        localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(seedData.subjects));
        localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(seedData.goals));
    }

    if (storedSessions) {
      setSessions(JSON.parse(storedSessions));
    } else {
      setSessions(seedData.sessions);
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(seedData.sessions));
    }

    if (storedFiles) {
        setFiles(JSON.parse(storedFiles));
    } else {
        setFiles(seedData.files);
        localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(seedData.files));
    }
  }, []);

  const saveSubjects = (newSubjects) => {
    setSubjects(newSubjects);
    localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(newSubjects));
  };

  const saveGoals = (newGoals) => {
    setGoals(newGoals);
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(newGoals));
  };

  const saveSessions = (newSessions) => {
    setSessions(newSessions);
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(newSessions));
  };

  const saveFiles = (newFiles) => {
    setFiles(newFiles);
    localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(newFiles));
  };

  const addSubject = (subject) => {
    const newSubject = {
      ...subject,
      id: `subj-${Date.now()}`,
    };
    saveSubjects([...subjects, newSubject]);
    return newSubject;
  };

  const updateSubject = (id, updates) => {
    saveSubjects(subjects.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteSubject = (id) => {
    saveSubjects(subjects.filter(s => s.id !== id));
    saveGoals(goals.filter(g => g.subjectId !== id));
    saveFiles(files.filter(f => f.subjectId !== id));
  };

  const addGoal = (goal) => {
    const newGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
      completed: false,
      note: null,
    };
    saveGoals([...goals, newGoal]);
  };

  const updateGoal = (id, updates) => {
    saveGoals(goals.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const deleteGoal = (id) => {
    saveGoals(goals.filter(g => g.id !== id));
  };

  const addSession = (session) => {
    const newSession = {
      ...session,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    saveSessions([...sessions, newSession]);
  };

  const addFile = (file) => {
    const newFile = {
        ...file,
        id: `file-${Date.now()}`,
    };
    saveFiles([...files, newFile]);
  };

  const deleteFile = (id) => {
    saveFiles(files.filter(f => f.id !== id));
  };

  const bulkAddGoals = ({ subjectName, goalList }) => {
    let currentSubjects = [...subjects];
    let currentGoals = [...goals];
    const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#84cc16'];

    // Find or create the subject
    let subject = currentSubjects.find(s => s.name.toLowerCase() === subjectName.toLowerCase());
    if (!subject) {
      const newSubject = {
        id: `subj-${Date.now()}-${Math.random()}`,
        name: subjectName,
        color: colors[currentSubjects.length % colors.length],
      };
      currentSubjects.push(newSubject);
      subject = newSubject;
    }
    
    // Add new goals if they don't already exist for that subject
    goalList.forEach(goalTitle => {
      const goalExists = currentGoals.some(g => g.title.toLowerCase() === goalTitle.toLowerCase() && g.subjectId === subject.id);
      if (!goalExists) {
        const newGoal = {
          id: `goal-${Date.now()}-${Math.random()}`,
          title: goalTitle,
          subjectId: subject.id,
          deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // Default 30 days deadline
          completed: false,
          note: null,
        };
        currentGoals.push(newGoal);
      }
    });

    saveSubjects(currentSubjects);
    saveGoals(currentGoals);
  };

  const value = {
    subjects,
    goals,
    sessions,
    files,
    addSubject,
    updateSubject,
    deleteSubject,
    addGoal,
    updateGoal,
    deleteGoal,
    addSession,
    addFile,
    deleteFile,
    bulkAddGoals,
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
};