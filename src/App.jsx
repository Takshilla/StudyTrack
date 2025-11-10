import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { StudyProvider } from '@/context/StudyContext';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Subjects from '@/pages/Subjects';
import Goals from '@/pages/Goals';
import FocusMode from '@/pages/FocusMode';
import Analytics from '@/pages/Analytics';
import History from '@/pages/History';
import Library from '@/pages/Library';
import DeadlineAlert from '@/components/DeadlineAlert';

function App() {
  return (
    <StudyProvider>
      <Router>
        <Helmet>
          <title>StudyTrack - Manage Your Studies Efficiently</title>
          <meta name="description" content="Track assignments, manage study portions, set goals, and boost productivity with StudyTrack's focus mode timer." />
        </Helmet>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/focus" element={<FocusMode />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/history" element={<History />} />
            <Route path="/library" element={<Library />} />
          </Routes>
        </Layout>
        <DeadlineAlert />
        <Toaster />
      </Router>
    </StudyProvider>
  );
}

export default App;