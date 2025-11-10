import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import SubjectCard from '@/components/SubjectCard';
import AddSubjectDialog from '@/components/AddSubjectDialog';

const Subjects = () => {
  const { subjects } = useStudy();
  const [dialogOpen, setDialogOpen] = useState(false);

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
        <title>Subjects - StudyTrack</title>
        <meta name="description" content="Manage your study subjects and track goal completion progress." />
      </Helmet>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item} className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Subjects</h1>
            <p className="text-gray-600 mt-1">Manage your study subjects and their goals</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="shadow-lg">
            <Plus className="w-4 h-4 mr-2" />
            Add Subject
          </Button>
        </motion.div>

        <motion.div variants={item}>
          {subjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject) => (
                <SubjectCard key={subject.id} subject={subject} detailed />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No subjects yet</h3>
              <p className="text-gray-600 mb-4">Start by adding your first subject</p>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Subject
              </Button>
            </div>
          )}
        </motion.div>
      </motion.div>

      <AddSubjectDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
};

export default Subjects;