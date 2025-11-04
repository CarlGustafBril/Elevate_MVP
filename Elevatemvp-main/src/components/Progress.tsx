import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

interface ProgressProps {
  isDarkMode: boolean;
}

const weekData = [
  { date: 'Mon', volume: 8500 },
  { date: 'Tue', volume: 0 },
  { date: 'Wed', volume: 12400 },
  { date: 'Thu', volume: 0 },
  { date: 'Fri', volume: 15200 },
  { date: 'Sat', volume: 18200 },
  { date: 'Sun', volume: 10800 },
];

const monthData = [
  { date: 'Week 1', volume: 45000 },
  { date: 'Week 2', volume: 52000 },
  { date: 'Week 3', volume: 48000 },
  { date: 'Week 4', volume: 65000 },
];

const allTimeData = [
  { date: 'Jan', volume: 180000 },
  { date: 'Feb', volume: 210000 },
  { date: 'Mar', volume: 195000 },
  { date: 'Apr', volume: 240000 },
  { date: 'May', volume: 260000 },
  { date: 'Jun', volume: 285000 },
];

const prRecords = [
  { exercise: 'Bench Press', weight: 225, date: '2 days ago' },
  { exercise: 'Squat', weight: 315, date: '1 week ago' },
  { exercise: 'Deadlift', weight: 405, date: '2 weeks ago' },
];

export default function Progress({ isDarkMode }: ProgressProps) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('week');

  const data = timeRange === 'week' ? weekData : timeRange === 'month' ? monthData : allTimeData;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className={`sticky top-0 z-10 backdrop-blur-xl ${isDarkMode ? 'bg-[#0F172A]/90' : 'bg-white/90'} border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
        <div className="px-6 py-4">
          <h2 className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>Progress</h2>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className={`p-4 rounded-2xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-100'}`}>
              <p className="text-[#64748B] mb-1">Workouts</p>
              <p className={`text-2xl ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>42</p>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className={`p-4 rounded-2xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-100'}`}>
              <p className="text-[#64748B] mb-1">Streak</p>
              <p className={`text-2xl ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>12 :-)</p>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className={`p-4 rounded-2xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-100'}`}>
              <p className="text-[#64748B] mb-1">PRs</p>
              <p className={`text-2xl ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>8</p>
            </Card>
          </motion.div>
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className={`p-6 rounded-3xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-100'}`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className={`mb-1 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                  Training Volume
                </h3>
                <p className="text-[#64748B]">Total weight lifted</p>
              </div>
              <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as 'week' | 'month' | 'all')}>
                <TabsList className={`rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                  <TabsTrigger value="week" className="rounded-lg data-[state=active]:bg-[#3B82F6] data-[state=active]:text-white">
                    Week
                  </TabsTrigger>
                  <TabsTrigger value="month" className="rounded-lg data-[state=active]:bg-[#3B82F6] data-[state=active]:text-white">
                    Month
                  </TabsTrigger>
                  <TabsTrigger value="all" className="rounded-lg data-[state=active]:bg-[#3B82F6] data-[state=active]:text-white">
                    All
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#E5E7EB'} />
                <XAxis
                  dataKey="date"
                  stroke={isDarkMode ? '#64748B' : '#94A3B8'}
                  style={{ fontSize: '12px' }}
                />
                <YAxis
                  stroke={isDarkMode ? '#64748B' : '#94A3B8'}
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                    border: `2px solid ${isDarkMode ? '#374151' : '#E5E7EB'}`,
                    borderRadius: '12px',
                    color: isDarkMode ? '#FFFFFF' : '#0F172A',
                  }}
                  formatter={(value: number) => [`${value.toLocaleString()} lbs`, 'Volume']}
                />
                <Line
                  type="monotone"
                  dataKey="volume"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Personal Records */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className={`mb-4 ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Recent PRs
          </h3>
          <div className="space-y-3">
            {prRecords.map((pr, index) => (
              <Card
                key={index}
                className={`p-4 rounded-2xl border-2 ${isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-gray-100'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#22C55E]/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-[#22C55E]" />
                    </div>
                    <div>
                      <p className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>
                        {pr.exercise}
                      </p>
                      <p className="text-[#64748B]">{pr.date}</p>
                    </div>
                  </div>
                  <Badge className="bg-[#22C55E] text-white hover:bg-[#16A34A] rounded-xl">
                    {pr.weight} lbs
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
