import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Target, Timer, Upload } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import SubjectCard from '@/components/SubjectCard';
import GoalCard from '@/components/GoalCard';
import ImportDialog from '@/components/ImportDialog';

const Dashboard = () => {
  const navigate = useNavigate();
  const { subjects, goals } = useStudy();
  const [importDialogOpen, setImportDialogOpen] = useState(false);

  const upcomingGoals = goals
    .filter(g => !g.completed)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 3);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - StudyTrack</title>
        <meta name="description" content="View your study progress, upcoming deadlines, and quick actions on your StudyTrack dashboard." />
      </Helmet>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        <motion.div variants={item}>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome back! 👋
          </h1>
          <p className="text-gray-600 mt-2">Here's your study overview</p>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            onClick={() => navigate('/subjects')}
            className="h-24 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex flex-col items-center space-y-2">
              <BookOpen className="w-6 h-6" />
              <span className="font-semibold">Add Subject</span>
            </div>
          </Button>

          <Button
            onClick={() => navigate('/goals')}
            className="h-24 bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex flex-col items-center space-y-2">
              <Target className="w-6 h-6" />
              <span className="font-semibold">Add Goal</span>
            </div>
          </Button>

          <Button
            onClick={() => navigate('/focus')}
            className="h-24 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex flex-col items-center space-y-2">
              <Timer className="w-6 h-6" />
              <span className="font-semibold">Start Focus Mode</span>
            </div>
          </Button>
          
          <Button
            onClick={() => setImportDialogOpen(true)}
            className="h-24 bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <div className="flex flex-col items-center space-y-2">
              <Upload className="w-6 h-6" />
              <span className="font-semibold">Import Syllabus</span>
            </div>
          </Button>
        </motion.div>

        <motion.div variants={item}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Upcoming Deadlines</h2>
            <Button variant="ghost" onClick={() => navigate('/goals')}>
              View All
            </Button>
          </div>
          {upcomingGoals.length > 0 ? (
            <div className="space-y-3">
              {upcomingGoals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
              <Target className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No upcoming goals. Create one to get started!</p>
            </div>
          )}
        </motion.div>

        <motion.div variants={item}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Your Subjects</h2>
            <Button variant="ghost" onClick={() => navigate('/subjects')}>
              View All
            </Button>
          </div>
          {subjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.slice(0, 3).map((subject) => (
                <SubjectCard key={subject.id} subject={subject} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No subjects yet. Add your first subject!</p>
            </div>
          )}
        </motion.div>
      </motion.div>
      <ImportDialog open={importDialogOpen} onOpenChange={setImportDialogOpen} />
    </>
  );
};

export default Dashboard;