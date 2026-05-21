import { motion } from 'motion/react';
import { Utensils, Moon } from 'lucide-react';
import { Meal } from '../types';
import { getWeekDates, getWeekOfMonth, formatDateKey, getKoreanDayOfWeek, formatKoreanDate } from '../utils/dateUtils';

interface ScheduleTabProps {
  allMeals: Meal[];
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export default function ScheduleTab({ allMeals, selectedDate, onDateChange }: {
  allMeals: Meal[];
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}) {
  const weekDates = getWeekDates(selectedDate);
  const { month, week } = getWeekOfMonth(selectedDate);
  
  const activeKey = formatDateKey(selectedDate);
  const dayMeals = allMeals.filter(m => m.dateKey === activeKey);
  
  const lunch = dayMeals.find(m => m.mealType === '중식');
  const dinner = dayMeals.find(m => m.mealType === '석식');

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-6 pb-28 pt-4"
    >
      {/* Title Section */}
      <section className="space-y-1">
        <span className="text-[12px] font-bold text-secondary uppercase tracking-wider block">
          주간 식단
        </span>
        <h2 className="text-2xl font-bold text-on-surface">
          {month}월 {week}주차
        </h2>
      </section>

      {/* WeekDateSelector */}
      <section className="overflow-x-auto date-scroll py-1 -mx-2 px-2 no-scrollbar">
        <div className="flex gap-2.5 justify-between items-center min-w-[340px]">
          {weekDates.map((date) => {
            const dateKey = formatDateKey(date);
            const dayName = getKoreanDayOfWeek(date);
            const numDate = date.getDate();
            const isActive = dateKey === activeKey;

            return (
              <button
                key={dateKey}
                onClick={() => onDateChange(date)}
                className={`relative flex flex-col items-center justify-center flex-1 py-3.5 px-2 rounded-2xl transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-md scale-105 z-10 font-bold'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface text-medium border border-outline-variant/10'
                }`}
              >
                <span className={`text-[12px] mb-1 leading-none ${isActive ? 'opacity-90' : 'text-on-surface-variant'}`}>
                  {dayName}
                </span>
                <span className="text-[16px] font-extrabold leading-none">
                  {numDate}
                </span>
                {isActive && (
                  <div className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[#f7dfd5]" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Date indicator */}
      <div className="text-[12px] text-center text-on-surface-variant font-medium bg-surface-container-low rounded-xl py-2 px-4 shadow-sm border border-outline-variant/10">
        선택된 날짜: <span className="font-semibold text-primary">{formatKoreanDate(selectedDate)}</span>
      </div>

      {/* Meal Cards Stack */}
      <div className="flex flex-col gap-6">
        {/* Lunch Card */}
        <article className="bg-surface-container-lowest rounded-[24px] p-6 meal-card-shadow relative overflow-hidden border border-outline-variant/10">
          <div className="absolute top-0 left-0 w-2.5 h-full bg-secondary" />
          
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[18px] font-bold text-secondary">중식</span>
                <span className="bg-[#f7dfd5] text-tertiary text-[10px] px-2 py-0.5 rounded-full font-bold">
                  Today's Choice
                </span>
              </div>
              <p className="text-[12px] font-semibold text-on-surface-variant">{lunch?.totalCalories || 0} kcal</p>
            </div>
            <span className="material-symbols-outlined text-secondary opacity-30">
              <Utensils size={28} />
            </span>
          </div>

          <div className="space-y-2 mb-5">
            <p className="text-[15px] font-bold text-on-surface leading-relaxed">
              {lunch?.dishes || "등록된 중식 메뉴가 없습니다."}
            </p>
          </div>

          {lunch && lunch.allergens && lunch.allergens.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {lunch.allergens.map((alg) => (
                <span key={alg} className="bg-[#DDE8B2] text-primary px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                  {alg}
                </span>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-outline-variant/30">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[12px] font-semibold text-on-surface-variant">권장 단백질 대비 충족도</span>
              <span className="text-[12px] font-bold text-primary">85%</span>
            </div>
            <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: '85%' }} />
            </div>
          </div>
        </article>

        {/* Dinner Card */}
        <article className="bg-surface-container-lowest rounded-[24px] p-6 meal-card-shadow relative overflow-hidden border border-outline-variant/10">
          <div className="absolute top-0 left-0 w-2.5 h-full bg-outline-variant" />
          
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[18px] font-bold text-on-surface-variant">석식</span>
              </div>
              <p className="text-[12px] font-semibold text-on-surface-variant">{dinner?.totalCalories || 0} kcal</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant opacity-30">
              <Moon size={28} />
            </span>
          </div>

          <div className="space-y-2 mb-5">
            <p className="text-[15px] font-bold text-on-surface leading-relaxed">
              {dinner?.dishes || "등록된 석식 메뉴가 없습니다."}
            </p>
          </div>

          {dinner && dinner.allergens && dinner.allergens.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {dinner.allergens.map((alg) => (
                <span key={alg} className="bg-surface-container-high text-on-surface-variant px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                  {alg}
                </span>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-outline-variant/30">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[12px] font-semibold text-on-surface-variant">권장 단백질 대비 충족도</span>
              <span className="text-[12px] font-bold text-outline">60%</span>
            </div>
            <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
              <div className="bg-outline-variant h-full rounded-full transition-all duration-1000" style={{ width: '60%' }} />
            </div>
          </div>
        </article>
      </div>
    </motion.div>
  );
}
