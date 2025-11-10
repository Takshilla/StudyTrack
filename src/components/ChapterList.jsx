import React from 'react';
import { CheckCircle2, Circle, Clock, Trash2 } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';

const ChapterList = ({ subject }) => {
  const { updateChapter, deleteChapter } = useStudy();
  const { toast } = useToast();

  const handleStatusChange = (chapterId, newStatus) => {
    updateChapter(subject.id, chapterId, { status: newStatus });
    toast({
      title: 'Chapter updated',
      description: `Status changed to ${newStatus.replace('-', ' ')}`,
    });
  };

  const handleDelete = (chapterId, chapterName) => {
    deleteChapter(subject.id, chapterId);
    toast({
      title: 'Chapter deleted',
      description: `${chapterName} has been removed.`,
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-orange-600" />;
      default:
        return <Circle className="w-4 h-4 text-gray-400" />;
    }
  };

  if (subject.chapters.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500 text-sm">
        No chapters yet. Add your first chapter!
      </div>
    );
  }

  return (
    <div className="space-y-2 mt-4">
      {subject.chapters.map((chapter) => (
        <div
          key={chapter.id}
          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center space-x-3 flex-1">
            {getStatusIcon(chapter.status)}
            <span className="text-sm text-gray-700">{chapter.name}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Select
              value={chapter.status}
              onValueChange={(value) => handleStatusChange(chapter.id, value)}
            >
              <SelectTrigger className="w-32 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="not-started">Not Started</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleDelete(chapter.id, chapter.name)}
            >
              <Trash2 className="w-3 h-3 text-red-600" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChapterList;