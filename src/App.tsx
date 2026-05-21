/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getTodayKST, getDefaultSelectedDate } from './utils/dateUtils';
import { generateMockMealsForWeek } from './data/mockMeals';
import AppHeader from './components/AppHeader';
import BottomNavBar from './components/BottomNavBar';
import HomeTab from './components/HomeTab';
import ScheduleTab from './components/ScheduleTab';
import CalculatorTab from './components/CalculatorTab';
import ProfileTab from './components/ProfileTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'schedule' | 'calc' | 'profile'>('home');
  
  // Calculate today's date in KST (Asia/Seoul timezone) on load
  const todayKST = useMemo(() => getTodayKST(), []);
  
  // Choose default selected date: Today if weekday, or next Monday if weekend
  const defaultSelectedDate = useMemo(() => getDefaultSelectedDate(todayKST), [todayKST]);
  
  // Maintain selected schedule date
  const [selectedScheduleDate, setSelectedScheduleDate] = useState<Date>(defaultSelectedDate);
  
  // Generate mock meals dynamically for the focus week (Monday to Friday)
  const allMeals = useMemo(() => generateMockMealsForWeek(todayKST), [todayKST]);

  return (
    <div className="bg-background min-h-screen font-sans antialiased text-on-surface">
      {/* Sticky Header */}
      <AppHeader
        title="씨마스고등학교 급식"
        activeTab={activeTab}
        onNotificationClick={() => alert('새로운 급식 공지사항이 없습니다.')}
        onSettingsClick={() => setActiveTab('profile')}
      />

      {/* Main Content View with Slide transitions */}
      <main className="pt-20 pb-24 px-5 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div key="home" className="w-full">
              <HomeTab
                today={todayKST}
                allMeals={allMeals}
                setActiveTab={setActiveTab}
                setSelectedScheduleDate={setSelectedScheduleDate}
              />
            </motion.div>
          )}
          {activeTab === 'schedule' && (
            <motion.div key="schedule" className="w-full">
              <ScheduleTab
                allMeals={allMeals}
                selectedDate={selectedScheduleDate}
                onDateChange={setSelectedScheduleDate}
              />
            </motion.div>
          )}
          {activeTab === 'calc' && (
            <motion.div key="calc" className="w-full">
              <CalculatorTab
                today={todayKST}
                allMeals={allMeals}
              />
            </motion.div>
          )}
          {activeTab === 'profile' && (
            <motion.div key="profile" className="w-full">
              <ProfileTab />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Sticky Bottom Navigation */}
      <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
