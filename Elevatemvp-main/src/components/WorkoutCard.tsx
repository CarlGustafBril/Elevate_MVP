import { useState } from 'react';
import { Heart, MessageCircle, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface WorkoutCardProps {
  workout: {
    id: number;
    userName: string;
    userAvatar: string;
    timestamp: string;
    workoutName: string;
    exercises: number;
    volume: string;
    likes: number;
    comments: number;
    isPR?: boolean;
  };
  isDarkMode: boolean;
}

export default function WorkoutCard({ workout, isDarkMode }: WorkoutCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(workout.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <Card className={`overflow-hidden rounded-3xl border-2 transition-all duration-200 ${
      isDarkMode
        ? 'bg-gray-900/50 border-gray-800 hover:border-gray-700'
        : 'bg-white border-gray-100 hover:border-gray-200'
    }`}>
      <div className="p-6">
        {/* User Info */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="w-12 h-12 border-2 border-[#3B82F6]">
            <AvatarImage src={workout.userAvatar} alt={workout.userName} />
            <AvatarFallback>{workout.userName[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>{workout.userName}</p>
            <p className="text-[#64748B]">{workout.timestamp}</p>
          </div>
          {workout.isPR && (
            <Badge className="bg-[#22C55E] text-white hover:bg-[#16A34A] rounded-xl gap-1">
              <TrendingUp className="w-3 h-3" />
              PR
            </Badge>
          )}
        </div>

        {/* Workout Info */}
        <div className={`mb-4 p-4 rounded-2xl ${isDarkMode ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
          <h3 className={`mb-2 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            {workout.workoutName}
          </h3>
          <div className="flex items-center gap-6">
            <div>
              <p className="text-[#64748B]">Exercises</p>
              <p className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>{workout.exercises}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Total Volume</p>
              <p className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>{workout.volume}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleLike}
            className="flex items-center gap-2 group"
          >
            <Heart
              className={`w-5 h-5 transition-all duration-200 ${
                isLiked
                  ? 'fill-red-500 text-red-500'
                  : isDarkMode
                  ? 'text-gray-400 group-hover:text-red-500'
                  : 'text-gray-500 group-hover:text-red-500'
              }`}
            />
            <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
              {likeCount}
            </span>
          </motion.button>
          <button className="flex items-center gap-2 group">
            <MessageCircle className={`w-5 h-5 transition-colors ${isDarkMode ? 'text-gray-400 group-hover:text-blue-500' : 'text-gray-500 group-hover:text-blue-500'}`} />
            <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
              {workout.comments}
            </span>
          </button>
        </div>
      </div>
    </Card>
  );
}
