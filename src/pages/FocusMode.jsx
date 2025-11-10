import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Coffee, Brain, X } from 'lucide-react';
import { useStudy } from '@/context/StudyContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const FullScreenTimer = ({ timeLeft, isBreak, onExit }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-gray-900 z-[100] flex flex-col items-center justify-center text-white p-4"
    >
      <button onClick={onExit} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
        <X className="w-8 h-8" />
        <span className="sr-only">Exit full screen</span>
      </button>

      <div className="flex items-center space-x-4 mb-4">
        {isBreak ? <Coffee className="w-10 h-10" /> : <Brain className="w-10 h-10" />}
        <p className="text-3xl font-light">{isBreak ? 'Break Time' : 'Focus Time'}</p>
      </div>
      <h1 className="text-9xl md:text-[12rem] font-bold tracking-tighter">
        {formatTime(timeLeft)}
      </h1>
      <p className="mt-8 text-white/70 text-lg">Press <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg">Esc</kbd> to exit</p>
    </motion.div>
  );
};

const FocusMode = () => {
  const { addSession } = useStudy();
  const { toast } = useToast();
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [focusTime, setFocusTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isBreak, focusTime, breakTime]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    
    if (!isBreak) {
      addSession({
        duration: focusTime,
        type: 'focus',
      });
      
      toast({
        title: '🎉 Focus session complete!',
        description: `Great job! You focused for ${focusTime} minutes. Time for a break!`,
      });
      
      setIsBreak(true);
      setTimeLeft(breakTime * 60);
    } else {
      toast({
        title: '☕ Break time over!',
        description: 'Ready for another focus session?',
      });
      
      setIsBreak(false);
      setTimeLeft(focusTime * 60);
    }
    setIsFullScreen(false);
  };

  const handleStart = () => {
    setIsRunning(true);
    setIsFullScreen(true);
  };

  const handlePause = () => {
    setIsRunning(false);
    setIsFullScreen(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(focusTime * 60);
    setIsFullScreen(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = isBreak
    ? ((breakTime * 60 - timeLeft) / (breakTime * 60)) * 100
    : ((focusTime * 60 - timeLeft) / (focusTime * 60)) * 100;

  return (
    <>
      <Helmet>
        <title>Focus Mode - StudyTrack</title>
        <meta name="description" content="Use the Pomodoro timer to boost your productivity with focused study sessions and breaks." />
      </Helmet>

      <AnimatePresence>
        {isFullScreen && isRunning && (
          <FullScreenTimer
            timeLeft={timeLeft}
            isBreak={isBreak}
            onExit={() => setIsFullScreen(false)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Focus Mode</h1>
            <p className="text-gray-600 mt-1">Stay focused with the Pomodoro technique</p>
          </div>

          <div className="bg-white rounded-2xl p-12 shadow-xl border border-gray-200">
            <div className="flex justify-center mb-8">
              {isBreak ? (
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <Coffee className="w-10 h-10 text-green-600" />
                </div>
              ) : (
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                  <Brain className="w-10 h-10 text-blue-600" />
                </div>
              )}
            </div>

            <div className="mb-8">
              <p className="text-lg text-gray-600 mb-2">
                {isBreak ? 'Break Time' : 'Focus Time'}
              </p>
              <div className="text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {formatTime(timeLeft)}
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 mb-8 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${isBreak ? 'bg-green-500' : 'bg-blue-500'}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="flex justify-center space-x-4">
              {!isRunning ? (
                <Button
                  onClick={handleStart}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  {isBreak ? 'Start Break' : 'Start Focus'}
                </Button>
              ) : (
                <Button
                  onClick={handlePause}
                  size="lg"
                  variant="outline"
                  className="shadow-lg"
                >
                  <Pause className="w-5 h-5 mr-2" />
                  Pause
                </Button>
              )}
              <Button
                onClick={handleReset}
                size="lg"
                variant="outline"
                className="shadow-lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Focus Duration</p>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (focusTime > 5) {
                      setFocusTime(focusTime - 5);
                      if (!isRunning && !isBreak) setTimeLeft((focusTime - 5) * 60);
                    }
                  }}
                  disabled={isRunning}
                >
                  -
                </Button>
                <span className="text-2xl font-bold text-gray-800 w-16 text-center">
                  {focusTime}m
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (focusTime < 60) {
                      setFocusTime(focusTime + 5);
                      if (!isRunning && !isBreak) setTimeLeft((focusTime + 5) * 60);
                    }
                  }}
                  disabled={isRunning}
                >
                  +
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Break Duration</p>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (breakTime > 1) {
                      setBreakTime(breakTime - 1);
                      if (!isRunning && isBreak) setTimeLeft((breakTime - 1) * 60);
                    }
                  }}
                  disabled={isRunning}
                >
                  -
                </Button>
                <span className="text-2xl font-bold text-gray-800 w-16 text-center">
                  {breakTime}m
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (breakTime < 30) {
                      setBreakTime(breakTime + 1);
                      if (!isRunning && isBreak) setTimeLeft((breakTime + 1) * 60);
                    }
                  }}
                  disabled={isRunning}
                >
                  +
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default FocusMode;