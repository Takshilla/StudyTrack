import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useStudy } from '@/context/StudyContext';
import { CheckCircle2, History as HistoryIcon } from 'lucide-react';
import GoalCard from '@/components/GoalCard';

const History = () => {
  const { goals } = useStudy();
  
  const completedGoals = goals.filter(g => g.completed).sort((a,b) => new Date(b.deadline) - new Date(a.deadline));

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
        <title>Completion History - StudyTrack</title>
        <meta name="description" content="View all your completed goals and achievements." />
      </Helmet>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item}>
            <h1 className="text-3xl font-bold text-gray-800">Completion History</h1>
            <p className="text-gray-600 mt-1">Review all the goals you've accomplished.</p>
        </motion.div>
        
        <motion.div variants={item}>
          {completedGoals.length > 0 ? (
            <div className="space-y-3">
              {completedGoals.map(goal => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HistoryIcon className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No completed goals yet</h3>
              <p className="text-gray-600 mb-4">Once you complete a goal, it will show up here.</p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </>
  );
};

export default History;