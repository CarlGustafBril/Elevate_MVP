import { useState } from 'react';
import { X, Plus, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';

interface LogWorkoutProps {
  onNavigate: (screen: 'feed') => void;
  isDarkMode: boolean;
}

interface ExerciseSet {
  id: number;
  weight: string;
  reps: string;
}

interface LoggedExercise {
  id: number;
  name: string;
  sets: ExerciseSet[];
}

export default function LogWorkout({ onNavigate, isDarkMode }: LogWorkoutProps) {
  const [exercisesLog, setExercisesLog] = useState<LoggedExercise[]>([
    { id: 1, name: '', sets: [{ id: 1, weight: '', reps: '' }] },
  ]);
  const [showSuccess, setShowSuccess] = useState(false);

  const exercises = [
    'Bench Press',
    'Squat',
    'Deadlift',
    'Overhead Press',
    'Barbell Row',
    'Pull-ups',
    'Dips',
    'Leg Press',
  ];

  const addSet = (exerciseId: number) => {
    setExercisesLog(current =>
      current.map(ex =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: [...ex.sets, { id: ex.sets.length + 1, weight: '', reps: '' }],
            }
          : ex,
      ),
    );
  };

  const updateSet = (
    exerciseId: number,
    setId: number,
    field: 'weight' | 'reps',
    value: string,
  ) => {
    setExercisesLog(current =>
      current.map(ex =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: ex.sets.map(s => (s.id === setId ? { ...s, [field]: value } : s)),
            }
          : ex,
      ),
    );
  };

  const removeSet = (exerciseId: number, setId: number) => {
    setExercisesLog(current =>
      current.map(ex =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: ex.sets.length > 1 ? ex.sets.filter(s => s.id !== setId) : ex.sets,
            }
          : ex,
      ),
    );
  };

  const addExercise = () => {
    setExercisesLog(current => [
      ...current,
      { id: current.length + 1, name: '', sets: [{ id: 1, weight: '', reps: '' }] },
    ]);
  };

  const updateExerciseName = (exerciseId: number, name: string) => {
    setExercisesLog(current => current.map(ex => (ex.id === exerciseId ? { ...ex, name } : ex)));
  };

  const removeExercise = (exerciseId: number) => {
    setExercisesLog(current => (current.length > 1 ? current.filter(ex => ex.id !== exerciseId) : current));
  };

  const handleSave = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onNavigate('feed');
    }, 1500);
  };

  const totalVolume = exercisesLog.reduce((grandTotal, ex) => {
    const exerciseVolume = ex.sets.reduce((total, set) => {
      const weight = parseFloat(set.weight) || 0;
      const reps = parseInt(set.reps) || 0;
      return total + weight * reps;
    }, 0);
    return grandTotal + exerciseVolume;
  }, 0);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className={`sticky top-0 z-10 backdrop-blur-xl ${isDarkMode ? 'bg-[#0F172A]/90' : 'bg-white/90'} border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onNavigate('feed')}
            className="rounded-xl"
          >
            <X className="w-5 h-5" />
          </Button>
          <h2 className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Log Workout</h2>
          <div className="w-10" />
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Exercises */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {exercisesLog.map((exercise) => (
              <div key={exercise.id} className="space-y-4">
                {/* Exercise Selector */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <Label className={`mb-2 block ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Select Exercise</Label>
                    <Select value={exercise.name} onValueChange={(v) => updateExerciseName(exercise.id, v)}>
                      <SelectTrigger className={`h-14 rounded-2xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800 text-white' : 'bg-white border-gray-200'}`}>
                        <SelectValue placeholder="Choose an exercise" />
                      </SelectTrigger>
                      <SelectContent>
                        {exercises.map((name) => (
                          <SelectItem key={name} value={name}>
                            {name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {exercisesLog.length > 1 && (
                    <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => removeExercise(exercise.id)}>
                      <X className="w-5 h-5" />
                    </Button>
                  )}
                </div>

                {/* Sets for this exercise */}
                <div className="flex items-center justify-between">
                  <Label className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>Sets</Label>
                  <Badge variant="outline" className={`rounded-xl ${isDarkMode ? 'border-gray-700 text-gray-300' : ''}`}>
                    {exercise.sets.length} {exercise.sets.length === 1 ? 'set' : 'sets'}
                  </Badge>
                </div>

                <AnimatePresence>
                  {exercise.sets.map((set, index) => (
                    <motion.div
                      key={set.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card className={`p-4 rounded-2xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-200'}`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                            <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{index + 1}</span>
                          </div>
                          <div className="flex-1 grid grid-cols-2 gap-3">
                            <div>
                              <Label className={`text-xs mb-1 block ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Weight (lbs)</Label>
                              <Input
                                type="number"
                                value={set.weight}
                                onChange={(e) => updateSet(exercise.id, set.id, 'weight', e.target.value)}
                                placeholder="0"
                                className={`h-12 rounded-xl border-2 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-200'}`}
                              />
                            </div>
                            <div>
                              <Label className={`text-xs mb-1 block ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Reps</Label>
                              <Input
                                type="number"
                                value={set.reps}
                                onChange={(e) => updateSet(exercise.id, set.id, 'reps', e.target.value)}
                                placeholder="0"
                                className={`h-12 rounded-xl border-2 ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-200'}`}
                              />
                            </div>
                          </div>
                          {exercise.sets.length > 1 && (
                            <Button variant="ghost" size="icon" onClick={() => removeSet(exercise.id, set.id)} className="rounded-xl">
                              <X className="w-4 h-4 text-gray-400" />
                            </Button>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <Button
                  onClick={() => addSet(exercise.id)}
                  variant="outline"
                  className={`w-full h-12 rounded-2xl border-2 border-dashed transition-all duration-200 ${
                    isDarkMode
                      ? 'border-gray-700 text-gray-400 hover:border-[#3B82F6] hover:text-[#3B82F6] hover:bg-gray-900/50'
                      : 'border-gray-300 text-gray-500 hover:border[#3B82F6] hover:text-[#3B82F6]'
                  }`}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Set
                </Button>
              </div>
            ))}

            <Button
              onClick={addExercise}
              className="w-full h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              variant="secondary"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Exercise
            </Button>

            {/* Summary */}
            <Card className={`p-6 rounded-3xl border-2 ${isDarkMode ? 'bg-gradient-to-br from-[#3B82F6]/10 to-[#2563EB]/5 border-[#3B82F6]/20' : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100'}`}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[#64748B]">Total Volume</p>
                <Badge className="bg-[#3B82F6] text-white rounded-xl">All Exercises</Badge>
              </div>
              <p className={`text-3xl ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>{totalVolume.toLocaleString()} lbs</p>
            </Card>

            {/* Save Button */}
            <Button
              onClick={handleSave}
              disabled={exercisesLog.some(ex => !ex.name || ex.sets.some(s => !s.weight || !s.reps))}
              className="w-full h-14 rounded-2xl bg-[#3B82F6] hover:bg-[#2563EB] text-white shadow-lg shadow-blue-500/30 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Workout
            </Button>
          </motion.div>
      </div>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="bg-[#22C55E] p-8 rounded-full"
            >
              <Check className="w-16 h-16 text-white" strokeWidth={3} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
