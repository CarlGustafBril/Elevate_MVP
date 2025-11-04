import { Home, BarChart3, User } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: 'feed' | 'progress' | 'profile') => void;
  isDarkMode: boolean;
}

export default function BottomNav({ currentScreen, onNavigate, isDarkMode }: BottomNavProps) {
  const navItems = [
    { id: 'feed', icon: Home, label: 'Feed' },
    { id: 'progress', icon: BarChart3, label: 'Progress' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-20 ${isDarkMode ? 'bg-[#0F172A]/95' : 'bg-white/95'} backdrop-blur-xl border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
      <div className="max-w-md mx-auto px-6 py-3">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as 'feed' | 'progress' | 'profile')}
                className="relative flex flex-col items-center gap-1 py-2 px-6 rounded-2xl transition-all duration-200"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#3B82F6]/10 rounded-2xl"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon
                  className={`w-6 h-6 relative z-10 transition-colors ${
                    isActive ? 'text-[#3B82F6]' : isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span
                  className={`text-xs relative z-10 transition-colors ${
                    isActive ? 'text-[#3B82F6]' : isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
