import AddFileDialog from '@/components/AddFileDialog';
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
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useStudy } from '@/context/StudyContext';
import { supabase } from '@/lib/supabaseClient'; // ✅ Add this for downloads
import { motion } from 'framer-motion';
import { Download, FileText, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Helmet } from 'react-helmet';

const Library = () => {
  const { files, subjects, deleteFile } = useStudy();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [fileToDelete, setFileToDelete] = useState(null);
  const { toast } = useToast();

  // ✅ Helper functions
  const getSubjectName = (subjectId) => {
    const subject = subjects.find((s) => s.id === subjectId);
    return subject ? subject.name : 'Uncategorized';
  };

  const getSubjectColor = (subjectId) => {
    const subject = subjects.find((s) => s.id === subjectId);
    return subject ? subject.color : '#9ca3af';
  };

  // ✅ Delete from Supabase storage as well (optional but recommended)
  const handleDelete = async () => {
    if (fileToDelete) {
      try {
        // Remove from Supabase storage (optional, requires correct bucket name)
        const { error } = await supabase.storage
          .from('files')
          .remove([`uploads/${fileToDelete.name}`]);

        if (error) {
          console.error('Supabase delete error:', error.message);
        }

        // Remove from app context
        deleteFile(fileToDelete.id);

        toast({
          title: 'File Deleted',
          description: `${fileToDelete.name} has been removed from your library.`,
        });
      } catch (err) {
        console.error(err);
        toast({
          title: 'Error',
          description: 'Failed to delete the file.',
          variant: 'destructive',
        });
      } finally {
        setFileToDelete(null);
      }
    }
  };

  // ✅ Handle Supabase file downloads
  const handleDownload = async (file) => {
    try {
      const { data } = await supabase.storage
        .from('files')
        .getPublicUrl(`uploads/${file.name}`);

      if (data?.publicUrl) {
        window.open(data.publicUrl, '_blank');
      } else {
        toast({
          title: 'Download failed',
          description: 'Could not fetch file URL.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Unable to download file.',
        variant: 'destructive',
      });
    }
  };

  // ✅ Animation settings
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <Helmet>
        <title>Library - StudyTrack</title>
        <meta name="description" content="Manage and access all your study files and documents." />
      </Helmet>

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
        <motion.div variants={item} className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Library</h1>
            <p className="text-gray-600 mt-1">Your central hub for study materials</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="shadow-lg">
            <Plus className="w-4 h-4 mr-2" />
            Import File
          </Button>
        </motion.div>

        <motion.div variants={item}>
          {files.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {files.map((file) => (
                <motion.div
                  key={file.id}
                  variants={item}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-lg p-5 shadow-lg border border-gray-200 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-8 h-8" style={{ color: getSubjectColor(file.subjectId) }} />
                        <div>
                          <h3 className="font-bold text-md text-gray-800 break-all">{file.name}</h3>
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${getSubjectColor(file.subjectId)}20`,
                              color: getSubjectColor(file.subjectId),
                            }}
                          >
                            {getSubjectName(file.subjectId)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end space-x-2 mt-4">
                    <Button variant="ghost" size="icon" onClick={() => handleDownload(file)}>
                      <Download className="w-4 h-4 text-gray-600" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => setFileToDelete(file)}>
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Your library is empty</h3>
              <p className="text-gray-600 mb-4">Import your first file to get started</p>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Import File
              </Button>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* File upload modal */}
      <AddFileDialog open={dialogOpen} onOpenChange={setDialogOpen} />

      {/* Delete confirmation modal */}
      <AlertDialog open={!!fileToDelete} onOpenChange={() => setFileToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete File</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{fileToDelete?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setFileToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default Library;
