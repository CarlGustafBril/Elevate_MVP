import { useState } from 'react';
import { Plus, Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';
import WorkoutCard from './WorkoutCard';
import { motion } from 'motion/react';

interface FeedProps {
  onNavigate: (screen: 'log' | 'feed') => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const initialWorkouts = [
  {
    id: 1,
    userName: 'Sarah Chen',
    userAvatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Sarah%20Chen&backgroundColor=3B82F6&fontFamily=Inter&textColor=ffffff',
    timestamp: '2 hours ago',
    workoutName: 'Push Day',
    exercises: 8,
    volume: '12,450 lbs',
    likes: 24,
    comments: 5,
  },
  {
    id: 2,
    userName: 'Marcus Webb',
    userAvatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Marcus%20Webb&backgroundColor=3B82F6&fontFamily=Inter&textColor=ffffff',
    timestamp: '5 hours ago',
    workoutName: 'Leg Day',
    exercises: 6,
    volume: '18,200 lbs',
    likes: 42,
    comments: 8,
    isPR: true,
  },
  {
    id: 3,
    userName: 'Emma Rodriguez',
    userAvatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Emma%20Rodriguez&backgroundColor=3B82F6&fontFamily=Inter&textColor=ffffff',
    timestamp: '1 day ago',
    workoutName: 'Pull Day',
    exercises: 7,
    volume: '10,800 lbs',
    likes: 18,
    comments: 3,
  },
];

export default function Feed({ onNavigate, isDarkMode, toggleDarkMode }: FeedProps) {
  const [workouts, setWorkouts] = useState(initialWorkouts);

  // This would be called when a new workout is added
  const addNewWorkout = () => {
    const newWorkout = {
      id: workouts.length + 1,
      userName: 'You',
      userAvatar: 'https://api.dicebear.com/7.x/initials/svg?seed=You&backgroundColor=3B82F6&fontFamily=Inter&textColor=ffffff',
      timestamp: 'Just now',
      workoutName: 'Full Body Workout',
      exercises: 5,
      volume: '8,500 lbs',
      likes: 0,
      comments: 0,
    };
    setWorkouts([newWorkout, ...workouts]);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Top Navigation */}
      <div className={`sticky top-0 z-10 backdrop-blur-xl ${isDarkMode ? 'bg-[#0F172A]/90' : 'bg-white/90'} border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/elevate-logo.png" alt="Elevate" className="h-6" />
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="rounded-xl"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-gray-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </Button>
            <Button
              onClick={() => onNavigate('log')}
              size="icon"
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl shadow-lg shadow-blue-500/30"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="px-6 py-6 space-y-4">
        {workouts.map((workout, index) => (
          <motion.div
            key={workout.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <WorkoutCard workout={workout} isDarkMode={isDarkMode} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
