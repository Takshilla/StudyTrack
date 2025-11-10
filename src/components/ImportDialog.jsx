import React, { useState } from 'react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from 'lucide-react';

const ImportDialog = ({ open, onOpenChange }) => {
  const { bulkAddGoals } = useStudy();
  const { toast } = useToast();
  const [subjectName, setSubjectName] = useState('');
  const [goalListData, setGoalListData] = useState('');

  const handleImport = () => {
    if (!subjectName.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a subject name.',
        variant: 'destructive',
      });
      return;
    }
    if (!goalListData.trim()) {
      toast({
        title: 'Error',
        description: 'Please paste your list of goals.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const goalList = goalListData.trim().split('\n').filter(line => line.trim() !== '');

      if (goalList.length === 0) {
        throw new Error('Goal list is empty.');
      }

      bulkAddGoals({ subjectName: subjectName.trim(), goalList });

      toast({
        title: 'Import Successful! 🚀',
        description: `${goalList.length} goals have been added to "${subjectName.trim()}".`,
      });
      setSubjectName('');
      setGoalListData('');
      onOpenChange(false);
    } catch (error) {
      toast({
        title: 'Import Failed',
        description: error.message || 'Please check your input and try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Bulk Add Goals</DialogTitle>
          <DialogDescription>
            Quickly add multiple goals to a new or existing subject.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Instructions</AlertTitle>
            <AlertDescription>
              1. Enter a subject name. If it exists, goals will be added to it. If not, a new subject will be created.
              <br/>
              2. Paste your list of goals or chapters below, with each one on a new line.
            </AlertDescription>
          </Alert>

          <div className="space-y-2">
            <Label htmlFor="subject-name">Subject Name</Label>
            <Input
              id="subject-name"
              placeholder="e.g., Physics"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="goal-list">Paste List of Goals</Label>
            <Textarea
              id="goal-list"
              placeholder={`Motion in One Dimension\nThermodynamics\nChemical Bonding`}
              value={goalListData}
              onChange={(e) => setGoalListData(e.target.value)}
              rows={8}
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={handleImport}>Import Goals</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ImportDialog;