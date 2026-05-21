import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ChevronRight, Utensils, Moon } from 'lucide-react';
import { Meal } from '../types';
import { formatKoreanDate, formatDateKey, getTodayKST, getDefaultSelectedDate } from '../utils/dateUtils';

interface HomeTabProps {
  today: Date;
  allMeals: Meal[];
  setActiveTab: (tab: 'home' | 'schedule' | 'calc' | 'profile') => void;
  setSelectedScheduleDate: (date: Date) => void;
}

export default function HomeTab({ today, allMeals, setActiveTab, setSelectedScheduleDate }: HomeTabProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const todayKey = formatDateKey(today);
  const isWeekend = today.getDay() === 0 || today.getDay() === 6;
  
  // Choose which meals to display on Home screen
  let displayDate = today;
  let isNextAvailableMeal = false;
  
  if (isWeekend) {
    displayDate = getDefaultSelectedDate(today);
    isNextAvailableMeal = true;
  }
  
  const displayKey = formatDateKey(displayDate);
  const dayMeals = allMeals.filter(m => m.dateKey === displayKey);
  
  const lunch = dayMeals.find(m => m.mealType === '중식');
  const dinner = dayMeals.find(m => m.mealType === '석식');
  
  // Recommended meal (usually Lunch)
  const recommendation = lunch || dinner;

  const handleHeroClick = () => {
    setSelectedScheduleDate(displayDate);
    setActiveTab('schedule');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-6 pb-28 pt-4"
    >
      {/* Weekend Banner Notice */}
      {isWeekend && (
        <div className="bg-surface-container-low border-l-4 border-primary p-4 rounded-r-2xl shadow-sm">
          <p className="text-[13px] font-bold text-primary">🗓️ 오늘은 즐거운 주말입니다!</p>
          <p className="text-xs text-on-surface-variant mt-1">
            가장 가까운 다음 급식일(<span className="font-semibold text-secondary">{formatKoreanDate(displayDate)}</span>)의 정보를 미리 보여 드릴게요.
          </p>
        </div>
      )}

      {/* HeroMealCard */}
      <section 
        onClick={handleHeroClick}
        className="relative bg-surface-container-lowest rounded-[24px] overflow-hidden custom-shadow group cursor-pointer border border-outline-variant/10 active:scale-[0.99] transition-transform"
      >
        <div className="relative aspect-[1.49] w-full overflow-hidden">
          <img
            alt="Recommended Meal"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbhwfooLvDpal7GzpKyWI78KdYbENmx8R70_uvQ1LCvy3qRYKs87l4-VvtiP73yyuPui1dfYL_bR-jxnQKVw6hL5HpGJBUCFU_jfL-izCWyzZpLWrbYu_5ciVgE--x2QkzP8i7yVm4zvcbqggP7G9M2Sr61r0izzVAM9uV-NuomlDtT-zoOIEUojiSR-vyBlgFKSLGrLUl3pj3Sv1l7z3dRttc3YFqpziJjRDcfOFWF5PCArKlj2kXp5aoBdaS7P9fQZmh6mXfj9Fy"
          />
          <div className="absolute top-4 left-4 bg-secondary-container/95 backdrop-blur-sm text-on-secondary-container px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-tight shadow-sm">
            오늘의 추천 급식
          </div>
          
          {isNextAvailableMeal && (
            <div className="absolute top-4 left-36 bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-tight shadow-sm flex items-center gap-1 animate-pulse">
              <span>●</span> 다음 급식일
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-error transition-all hover:bg-white active:scale-90"
            aria-label="관심 급식"
          >
            <Heart size={20} fill={isFavorite ? "#ba1a1a" : "none"} className="transition-colors" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-on-surface-variant text-[12px] font-medium">
                {formatKoreanDate(displayDate)}
              </p>
              <h2 className="text-xl font-bold text-primary mt-1">
                {recommendation ? recommendation.title : "새로운 식단 정보"}
              </h2>
            </div>
            {recommendation && (
              <div className="text-right">
                <span className="text-primary font-bold text-xl">{recommendation.totalCalories}</span>
                <span className="text-on-surface-variant text-[12px] ml-0.5">kcal</span>
              </div>
            )}
          </div>
          <p className="text-[13px] text-on-surface-variant leading-relaxed">
            {recommendation?.title === "치즈돈까스 정식" 
              ? "겉바속촉 수제 치즈돈까스와 신선한 샐러드" 
              : `${recommendation?.title}와 신선한 당일 가공 식자재 식단`}
          </p>
          <div className="h-1.5 w-full bg-secondary-container/30 rounded-full overflow-hidden">
            <div className="h-full bg-secondary w-3/4 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-bold text-on-surface">오늘의 급식</h3>
          <button 
            onClick={() => {
              setSelectedScheduleDate(displayDate);
              setActiveTab('schedule');
            }}
            className="text-[12px] font-bold text-primary flex items-center gap-0.5 cursor-pointer hover:opacity-85"
          >
            전체보기 <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Lunch Card (중식) */}
          <div className="bg-surface-container-lowest p-5 rounded-[24px] custom-shadow border-l-4 border-secondary border-t border-r border-b border-outline-variant/10">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">중식</span>
                <h4 className="text-[15px] font-bold mt-2 text-on-surface">{lunch?.title || "메뉴가 없습니다"}</h4>
              </div>
              {lunch && (
                <div className="text-right">
                  <p className="text-primary font-bold text-[14px]">{lunch.totalCalories} kcal</p>
                </div>
              )}
            </div>
            
            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              {lunch?.dishes || "급식 준비 중입니다."}
            </p>

            {lunch && lunch.allergens && lunch.allergens.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-outline-variant/30 pt-3">
                {lunch.allergens.map((alg) => (
                  <span key={alg} className="bg-[#DDE8B2] text-primary px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    {alg}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Dinner Card (석식) */}
          <div className="bg-surface-container-lowest p-5 rounded-[24px] custom-shadow border-l-4 border-tertiary border-t border-r border-b border-outline-variant/10">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="bg-surface-container-high text-tertiary px-3 py-1 rounded-full text-xs font-bold">석식</span>
                <h4 className="text-[15px] font-bold mt-2 text-on-surface">{dinner?.title || "메뉴가 없습니다"}</h4>
              </div>
              {dinner && (
                <div className="text-right">
                  <p className="text-tertiary font-bold text-[14px]">{dinner.totalCalories} kcal</p>
                </div>
              )}
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              {dinner?.dishes || "급식 준비 중입니다."}
            </p>

            {dinner && dinner.allergens && dinner.allergens.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-outline-variant/30 pt-3">
                {dinner.allergens.map((alg) => (
                  <span key={alg} className="bg-tertiary-fixed text-tertiary px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                    {alg}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Nutritional Info Banner */}
      <section className="bg-primary text-on-primary p-6 rounded-[24px] flex items-center justify-between shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-1">
          <p className="text-[11px] opacity-80 font-medium">영양사가 알려주는</p>
          <p className="text-md font-bold text-white">오늘의 영양 한마디!</p>
          <p className="text-xs mt-2 max-w-[240px] leading-relaxed opacity-90">
            성장기 학생들에게 단백질 보충은 필수입니다. 균형 잡힌 5대 영양과 신선한 샐러드를 함께 챙겨 드세요.
          </p>
        </div>
        <div className="absolute right-3 bottom-0 opacity-15">
          <Utensils size={110} strokeWidth={1} />
        </div>
      </section>
    </motion.div>
  );
}
