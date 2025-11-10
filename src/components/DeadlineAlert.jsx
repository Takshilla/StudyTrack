import React, { useState, useEffect } from 'react';
import { useStudy } from '@/context/StudyContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Bell, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DeadlineAlert = () => {
  const { goals } = useStudy();
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const checkDeadlines = () => {
      const now = new Date();
      const upcoming = goals.filter(goal => {
        if (goal.completed) return false;
        const deadline = new Date(goal.deadline);
        const timeLeft = deadline - now;
        const daysLeft = timeLeft / (1000 * 60 * 60 * 24);
        return daysLeft <= 2 && daysLeft >= -1; // Alert for goals due in 2 days or overdue by 1 day
      });

      if (upcoming.length > 0) {
        setAlerts(upcoming);
        setOpen(true);
      }
    };
    // Check on initial load
    checkDeadlines();
  }, [goals]);

  const handleClose = () => {
    setOpen(false);
  };
  
  const handleGoToGoals = () => {
    setOpen(false);
    navigate('/goals');
  }

  if (!open || alerts.length === 0) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <AlertTriangle className="text-orange-500" />
            <span>Upcoming Deadlines!</span>
          </DialogTitle>
          <DialogDescription>
            You have some goals that are approaching their deadline or are overdue.
          </DialogDescription>
        </DialogHeader>
        <div className="my-4 space-y-3 max-h-60 overflow-y-auto">
          {alerts.map(goal => {
             const deadline = new Date(goal.deadline);
             const now = new Date();
             const timeLeft = deadline - now;
             const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24));
             let text = '';
             if (daysLeft < 0) text = `Overdue by ${Math.abs(daysLeft)} day(s)`;
             else if (daysLeft === 0) text = 'Due today!';
             else text = `Due in ${daysLeft} day(s)`;

            return (
              <div key={goal.id} className="p-3 bg-gray-100 rounded-lg">
                <p className="font-semibold text-gray-800">{goal.title}</p>
                <p className="text-sm text-orange-600">{text}</p>
              </div>
            );
          })}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Dismiss
          </Button>
           <Button onClick={handleGoToGoals}>
            Go to Goals
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeadlineAlert;