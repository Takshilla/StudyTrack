import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Calendar, Trash2, MoreVertical, FileText } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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
import AddNoteDialog from '@/components/AddNoteDialog';

const GoalCard = ({ goal }) => {
  const { subjects, updateGoal, deleteGoal } = useStudy();
  const { toast } = useToast();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);

  const subject = subjects.find(s => s.id === goal.subjectId);
  const deadline = new Date(goal.deadline);
  const now = new Date();
  const timeLeft = deadline - now;
  const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24));

  const handleToggle = () => {
    if (!goal.completed) {
      setNoteDialogOpen(true);
    } else {
      // Re-opening a goal
      updateGoal(goal.id, { completed: false, note: null });
      toast({
        title: 'Goal reopened',
        description: 'Keep working on it!',
      });
    }
  };

  const handleSaveNote = (note) => {
    updateGoal(goal.id, { completed: true, note });
    toast({
      title: 'Goal completed! 🎉',
      description: 'Great job on completing your goal!',
    });
    setNoteDialogOpen(false);
  };

  const handleDelete = () => {
    deleteGoal(goal.id);
    toast({
      title: 'Goal deleted',
      description: 'The goal has been removed.',
    });
  };

  const getDeadlineColor = () => {
    if (goal.completed) return 'text-green-600';
    if (daysLeft < 0) return 'text-red-600';
    if (daysLeft <= 2) return 'text-orange-600';
    return 'text-blue-600';
  };

  const getDeadlineText = () => {
    if (goal.completed) return 'Completed';
    if (daysLeft < 0) return `Overdue by ${Math.abs(daysLeft)} days`;
    if (daysLeft === 0) return 'Due today';
    if (daysLeft === 1) return 'Due tomorrow';
    return `${daysLeft} days left`;
  };

  return (
    <>
      <motion.div
        whileHover={{ x: 4 }}
        className={`bg-white rounded-lg p-4 shadow-md border-l-4 ${
          goal.completed ? 'border-green-500' : 'border-blue-500'
        } hover:shadow-lg transition-all`}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <Checkbox
              checked={goal.completed}
              onCheckedChange={handleToggle}
              className="mt-1"
            />
            <div className="flex-1">
              <h3 className={`font-semibold text-gray-800 ${goal.completed ? 'line-through opacity-60' : ''}`}>
                {goal.title}
              </h3>
              {subject && (
                <div className="flex items-center space-x-2 mt-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                  <span className="text-sm text-gray-600">{subject.name}</span>
                </div>
              )}
              <div className="flex items-center space-x-2 mt-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className={`text-sm font-medium ${getDeadlineColor()}`}>
                  {getDeadlineText()}
                </span>
              </div>
              {goal.completed && goal.note && (
                <div className="mt-3 p-3 bg-gray-50 rounded-md border border-gray-200">
                    <p className="text-sm text-gray-700 italic">"{goal.note}"</p>
                </div>
              )}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setDeleteDialogOpen(true)} className="text-red-600">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </motion.div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Goal</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this goal? This action cannot be undone.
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

      <AddNoteDialog
        open={noteDialogOpen}
        onOpenChange={setNoteDialogOpen}
        onSave={handleSaveNote}
        goalTitle={goal.title}
      />
    </>
  );
};

export default GoalCard;