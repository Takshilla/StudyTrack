import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Target, TrendingUp } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Analytics = () => {
  const { subjects, goals, sessions } = useStudy();

  const totalStudyTime = sessions.reduce((acc, session) => acc + session.duration, 0);
  const totalSubjects = subjects.length;
  const completedGoals = goals.filter(g => g.completed).length;
  const totalGoals = goals.length;

  const subjectProgress = subjects.map(subject => {
    const subjectGoals = goals.filter(g => g.subjectId === subject.id);
    const total = subjectGoals.length;
    const completed = subjectGoals.filter(g => g.completed).length;
    return {
      name: subject.name,
      progress: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  });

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
        <title>Analytics - StudyTrack</title>
        <meta name="description" content="View your study analytics, progress charts, and performance insights." />
      </Helmet>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item}>
          <h1 className="text-3xl font-bold text-gray-800">Analytics</h1>
          <p className="text-gray-600 mt-1">Track your study progress and insights</p>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 opacity-80" />
              <TrendingUp className="w-5 h-5 opacity-60" />
            </div>
            <p className="text-sm opacity-90 mb-1">Total Study Time</p>
            <p className="text-3xl font-bold">{totalStudyTime} min</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <BookOpen className="w-8 h-8 opacity-80" />
              <TrendingUp className="w-5 h-5 opacity-60" />
            </div>
            <p className="text-sm opacity-90 mb-1">Subjects</p>
            <p className="text-3xl font-bold">{totalSubjects}</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8 opacity-80" />
              <TrendingUp className="w-5 h-5 opacity-60" />
            </div>
            <p className="text-sm opacity-90 mb-1">Goals Completed</p>
            <p className="text-3xl font-bold">{completedGoals}/{totalGoals}</p>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-white rounded-lg p-6 shadow-lg border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Subject Progress</h2>
          {subjectProgress.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="progress" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-gray-500">
              No data available yet. Start adding subjects to see your progress!
            </div>
          )}
        </motion.div>

        <motion.div variants={item} className="bg-white rounded-lg p-6 shadow-lg border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Study Insights</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <span className="text-gray-700">Focus sessions completed</span>
              <span className="text-xl font-bold text-purple-600">{sessions.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <span className="text-gray-700">Goal completion rate</span>
              <span className="text-xl font-bold text-green-600">
                {totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0}%
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Analytics;