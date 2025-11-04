import { Edit2, Award, Trophy, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface ProfileProps {
  isDarkMode: boolean;
}

const achievements = [
  { id: 1, icon: Trophy, name: '100 Workouts', color: '#FFD700', unlocked: true },
  { id: 2, icon: Zap, name: '30 Day Streak', color: '#3B82F6', unlocked: true },
  { id: 3, icon: Award, name: 'PR Master', color: '#22C55E', unlocked: true },
  { id: 4, icon: Trophy, name: '1000 Sets', color: '#A855F7', unlocked: false },
];

const favoriteExercises = [
  { name: 'Bench Press', count: 48 },
  { name: 'Squat', count: 42 },
  { name: 'Deadlift', count: 36 },
];

export default function Profile({ isDarkMode }: ProfileProps) {
  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className={`sticky top-0 z-10 backdrop-blur-xl ${isDarkMode ? 'bg-[#0F172A]/90' : 'bg-white/90'} border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <h2 className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Profile</h2>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl"
          >
            <Edit2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* User Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center"
        >
          <Avatar className="w-24 h-24 border-4 border-[#3B82F6] mb-4">
            <AvatarImage src="https://api.dicebear.com/7.x/initials/svg?seed=Alex%20Johnson&backgroundColor=3B82F6&fontFamily=Inter&textColor=ffffff" alt="You" />
            <AvatarFallback>YU</AvatarFallback>
          </Avatar>
          <h2 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Alex Johnson
          </h2>
          <p className="text-[#64748B] mb-4 max-w-xs">
            Fitness enthusiast | Lifting heavy, living healthy :-)
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={`rounded-xl ${isDarkMode ? 'border-gray-700 text-gray-300' : ''}`}>
              Level 12
            </Badge>
            <Badge className="bg-[#3B82F6] text-white rounded-xl">
              Pro Member
            </Badge>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className={`p-6 rounded-3xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-100'}`}>
            <div className="grid grid-cols-3 divide-x divide-gray-200 dark:divide-gray-700">
              <div className="text-center">
                <p className={`text-2xl mb-1 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                  124
                </p>
                <p className="text-[#64748B]">Workouts</p>
              </div>
              <div className="text-center">
                <p className={`text-2xl mb-1 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                  45 :-)
                </p>
                <p className="text-[#64748B]">Day Streak</p>
              </div>
              <div className="text-center">
                <p className={`text-2xl mb-1 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                  18
                </p>
                <p className="text-[#64748B]">PRs</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className={`mb-4 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Achievements
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card
                  className={`flex-shrink-0 w-32 p-4 rounded-2xl border-2 text-center ${
                    achievement.unlocked
                      ? isDarkMode
                        ? 'bg-gray-900/50 border-gray-800'
                        : 'bg-white border-gray-100'
                      : isDarkMode
                      ? 'bg-gray-900/20 border-gray-800 opacity-50'
                      : 'bg-gray-50 border-gray-200 opacity-50'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                    style={{
                      backgroundColor: achievement.unlocked ? `${achievement.color}20` : '#E5E7EB',
                    }}
                  >
                    <achievement.icon
                      className="w-6 h-6"
                      style={{ color: achievement.unlocked ? achievement.color : '#9CA3AF' }}
                    />
                  </div>
                  <p className={`text-sm ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                    {achievement.name}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Favorite Exercises */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className={`mb-4 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Favorite Exercises
          </h3>
          <div className="space-y-3">
            {favoriteExercises.map((exercise, index) => (
              <Card
                key={index}
                className={`p-4 rounded-2xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-100'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                      <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        #{index + 1}
                      </span>
                    </div>
                    <p className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>
                      {exercise.name}
                    </p>
                  </div>
                  <Badge variant="outline" className={`rounded-xl ${isDarkMode ? 'border-gray-700 text-gray-300' : ''}`}>
                    {exercise.count} times
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
