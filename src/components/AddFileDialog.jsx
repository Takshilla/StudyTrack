import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { useStudy } from '@/context/StudyContext';
import { supabase } from '@/lib/supabaseClient';
import { useState } from 'react';

const AddFileDialog = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  const { subjects, addFile } = useStudy();

  const [fileName, setFileName] = useState('');
  const [subjectId, setSubjectId] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fileName.trim() || !subjectId) {
      toast({
        title: 'Error',
        description: 'Please provide a file name and select a subject.',
        variant: 'destructive',
      });
      return;
    }

    // open file picker
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = async (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Upload file to Supabase storage
      const { error: uploadError } = await supabase.storage
        .from('files')
        .upload(`uploads/${file.name}`, file, { upsert: true });

      if (uploadError) {
        toast({
          title: 'Upload failed',
          description: uploadError.message,
          variant: 'destructive',
        });
        return;
      }

      // Get public URL
      const { data: publicData } = supabase.storage
        .from('files')
        .getPublicUrl(`uploads/${file.name}`);

      const publicUrl = publicData?.publicUrl;

      // Save metadata to Supabase table
      const { error: insertError } = await supabase.from('files').insert([
        { name: file.name, subjectId, url: publicUrl },
      ]);

      if (insertError) {
        toast({
          title: 'Database Error',
          description: insertError.message,
          variant: 'destructive',
        });
        return;
      }

      // Add to app context
      addFile({
        name: file.name,
        subjectId,
        type: 'FILE',
        url: publicUrl,
      });

      toast({
        title: 'File Imported! 📄',
        description: `${file.name} uploaded successfully.`,
      });

      // Reset and close
      setFileName('');
      setSubjectId('');
      onOpenChange(false);
    };

    input.click();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Import a File</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fileName">File Name</Label>
            <Input
              id="fileName"
              placeholder="Enter file name"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="subject">Select Subject</Label>
            <Select onValueChange={setSubjectId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((subject) => (
                  <SelectItem key={subject.id} value={subject.id}>
                    {subject.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="submit">Upload File</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddFileDialog;
