import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus, Target } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import GoalCard from '@/components/GoalCard';
import AddGoalDialog from '@/components/AddGoalDialog';

const Goals = () => {
  const { goals } = useStudy();
  const [dialogOpen, setDialogOpen] = useState(false);

  const activeGoals = goals.filter(g => !g.completed).sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  const completedGoals = goals.filter(g => g.completed);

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
        <title>Goals - StudyTrack</title>
        <meta name="description" content="Set and track your study goals with deadlines and progress monitoring." />
      </Helmet>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item} className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Goals</h1>
            <p className="text-gray-600 mt-1">Set and track your study goals</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="shadow-lg">
            <Plus className="w-4 h-4 mr-2" />
            Add Goal
          </Button>
        </motion.div>

        {activeGoals.length > 0 && (
          <motion.div variants={item}>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Active Goals</h2>
            <div className="space-y-3">
              {activeGoals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
          </motion.div>
        )}

        {goals.length === 0 && (
          <motion.div variants={item}>
            <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No goals yet</h3>
              <p className="text-gray-600 mb-4">Create your first study goal to get started</p>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Goal
              </Button>
            </div>
          </motion.div>
        )}

        {activeGoals.length === 0 && goals.length > 0 && (
             <motion.div variants={item}>
                <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">All goals completed!</h3>
                    <p className="text-gray-600 mb-4">Great job! Check your History or add a new goal.</p>
                     <Button onClick={() => setDialogOpen(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Goal
                    </Button>
                </div>
            </motion.div>
        )}
      </motion.div>

      <AddGoalDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
};

export default Goals;