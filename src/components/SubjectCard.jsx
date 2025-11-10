import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, MoreVertical, Trash2, Edit, Plus, Target } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

const SubjectCard = ({ subject, detailed = false }) => {
  const { goals, deleteSubject } = useStudy();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const subjectGoals = goals.filter(g => g.subjectId === subject.id);
  const totalGoals = subjectGoals.length;
  const completedGoals = subjectGoals.filter(g => g.completed).length;
  const progress = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

  const handleDelete = () => {
    deleteSubject(subject.id);
    toast({
      title: 'Subject deleted',
      description: `${subject.name} has been removed.`,
    });
  };

  const activeGoals = subjectGoals.filter(g => !g.completed);

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all flex flex-col"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${subject.color}20` }}
            >
              <BookOpen className="w-6 h-6" style={{ color: subject.color }} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-800">{subject.name}</h3>
              <p className="text-sm text-gray-600">
                {completedGoals}/{totalGoals} goals completed
              </p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => navigate('/goals')}>
                <Plus className="w-4 h-4 mr-2" />
                Add Goal
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDeleteDialogOpen(true)} className="text-red-600">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Progress</span>
            <span className="font-semibold text-gray-800">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {detailed && (
          <div className="flex-1 mt-2">
            <h4 className="text-sm font-semibold mb-2 text-gray-700">Active Goals</h4>
            {activeGoals.length > 0 ? (
              <div className="space-y-2">
                {activeGoals.slice(0, 3).map(goal => (
                   <div key={goal.id} className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 p-2 rounded-md">
                     <Target className="w-4 h-4 text-gray-500" />
                     <span>{goal.title}</span>
                   </div>
                ))}
                {activeGoals.length > 3 && (
                   <p className="text-xs text-center text-gray-500 mt-2">...and {activeGoals.length - 3} more</p>
                )}
              </div>
            ) : (
               <div className="text-center py-4 text-gray-500 text-sm">
                No active goals. You're all caught up!
              </div>
            )}
          </div>
        )}
      </motion.div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Subject</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {subject.name}? This will also delete all associated goals.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default SubjectCard;