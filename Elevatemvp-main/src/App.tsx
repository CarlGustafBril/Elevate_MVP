import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Welcome from './components/Welcome';
import Feed from './components/Feed';
import LogWorkout from './components/LogWorkout';
import Progress from './components/Progress';
import Profile from './components/Profile';
import BottomNav from './components/BottomNav';

type Screen = 'welcome' | 'feed' | 'log' | 'progress' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // If on welcome screen, don't show bottom nav
  const showBottomNav = currentScreen !== 'welcome';

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#0F172A] text-white' : 'bg-white text-[#0F172A]'} transition-colors duration-300`}>
      <div className="max-w-md mx-auto min-h-screen relative pb-20">
        <AnimatePresence mode="wait">
          {currentScreen === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Welcome onNavigate={handleNavigate} isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {currentScreen === 'feed' && (
            <motion.div
              key="feed"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Feed onNavigate={handleNavigate} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            </motion.div>
          )}
          {currentScreen === 'log' && (
            <motion.div
              key="log"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <LogWorkout onNavigate={handleNavigate} isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {currentScreen === 'progress' && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Progress isDarkMode={isDarkMode} />
            </motion.div>
          )}
          {currentScreen === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Profile isDarkMode={isDarkMode} />
            </motion.div>
          )}
        </AnimatePresence>

        {showBottomNav && (
          <BottomNav
            currentScreen={currentScreen}
            onNavigate={handleNavigate}
            isDarkMode={isDarkMode}
          />
        )}
      </div>
    </div>
  );
}
