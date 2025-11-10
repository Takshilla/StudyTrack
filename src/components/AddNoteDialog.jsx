import React, { useState } from 'react';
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
import { useToast } from '@/components/ui/use-toast';

const AddNoteDialog = ({ open, onOpenChange, onSave, goalTitle }) => {
  const [note, setNote] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.trim()) {
      toast({
        title: 'Note is empty',
        description: 'Please add a note or skip.',
        variant: 'destructive',
      });
      return;
    }
    onSave(note);
    setNote('');
  };

  const handleSkip = () => {
    onSave(''); // Save with an empty note
    setNote('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Goal Completed: {goalTitle}</DialogTitle>
          <DialogDescription>
            Awesome work! Add a short note to summarize what you've learned or accomplished.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="note">Completion Note</Label>
              <Textarea
                id="note"
                placeholder="e.g., Mastered the concept of thermodynamics..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleSkip}>
              Skip
            </Button>
            <Button type="submit">Save Note</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddNoteDialog;