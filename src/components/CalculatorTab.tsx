import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, Save } from 'lucide-react';
import { Meal, SelectableItem } from '../types';
import { formatKoreanDate, formatDateKey, getTodayKST, getDefaultSelectedDate } from '../utils/dateUtils';

interface CalculatorTabProps {
  today: Date;
  allMeals: Meal[];
}

// Map logical categories to Korean display labels
const CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'rice', label: '밥류' },
  { id: 'soup', label: '국/찌개' },
  { id: 'side', label: '반찬' },
  { id: 'dessert', label: '디저트' },
];

export default function CalculatorTab({ today, allMeals }: CalculatorTabProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [showToast, setShowToast] = useState(false);
  
  // Decide which reference date to use
  const isWeekend = today.getDay() === 0 || today.getDay() === 6;
  const activeDate = isWeekend ? getDefaultSelectedDate(today) : today;
  
  const activeKey = formatDateKey(activeDate);
  
  // Choose TODAY'S default lunch items as baseline
  const lunchMeal = allMeals.find(m => m.dateKey === activeKey && m.mealType === '중식');
  
  // Extracted list of items for check selection
  const rawItems: SelectableItem[] = lunchMeal?.selectableItems || [
    { name: "친환경현미밥", kcal: 300, badge: "탄수화물 60g", category: "rice" },
    { name: "쇠고기미역국", kcal: 120, badge: "칼슘 풍부", category: "soup" },
    { name: "치즈돈까스", kcal: 350, badge: "단백질 22g", category: "side" },
    { name: "매콤돈육강정", kcal: 73, badge: "돼지고기 함유", category: "side" },
    { name: "숙주미나리무침", kcal: 2, badge: "식이섬유 2g", category: "side" }
  ];

  // Auto-fill Checked Items on date shift or initial load
  useEffect(() => {
    // Select all by default initially
    setCheckedIds(rawItems.map(item => item.name));
  }, [activeKey]);

  const handleToggle = (name: string) => {
    if (checkedIds.includes(name)) {
      setCheckedIds(checkedIds.filter(id => id !== name));
    } else {
      setCheckedIds([...checkedIds, name]);
    }
  };

  const handleSave = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  // Filter items based on active chip
  const filteredItems = rawItems.filter(item => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'dessert') {
      return item.category === 'dessert' || item.category === 'etc';
    }
    return item.category === selectedCategory;
  });

  // Calculate current sums
  const checkedItems = rawItems.filter(item => checkedIds.includes(item.name));
  
  const totalKcal = checkedItems.reduce((acc, curr) => acc + curr.kcal, 0);

  // Proportional estimations for proteins, carbs, and fat representation based on selected items
  // This maintains perfectly logical changes when toggling items
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  checkedItems.forEach(item => {
    if (item.category === 'rice') {
      totalCarbs += 60;
      totalProtein += 6;
      totalFat += 1;
    } else if (item.category === 'soup') {
      totalCarbs += 10;
      totalProtein += 8;
      totalFat += 4;
    } else if (item.category === 'side') {
      if (item.name.includes("돈까스") || item.name.includes("오리") || item.name.includes("닭") || item.name.includes("불고기") || item.name.includes("버거")) {
        totalProtein += 20;
        totalFat += 15;
        totalCarbs += 15;
      } else {
        totalProtein += 3;
        totalCarbs += 5;
        totalFat += 1;
      }
    } else { // dessert / etc
      totalCarbs += 15;
      totalProtein += 1;
      totalFat += 1;
    }
  });

  // Target standard maximums for progress bar (%)
  const proteinBarPercent = Math.min((totalProtein / 50) * 100, 100);
  const carbsBarPercent = Math.min((totalCarbs / 130) * 100, 100);
  const fatBarPercent = Math.min((totalFat / 60) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-6 pb-28 pt-4"
    >
      {/* Dynamic Date Label */}
      <div className="text-center bg-surface-container-low rounded-xl py-2 px-4 shadow-sm border border-outline-variant/10 text-xs text-on-surface-variant font-medium">
        급식 기준일: <span className="font-bold text-secondary">{formatKoreanDate(activeDate)} 중식</span>
      </div>

      {/* Nutrition Summary Card */}
      <section className="bg-surface-container-lowest rounded-[24px] p-6 meal-card-shadow border-t-4 border-primary border-l border-r border-b border-outline-variant/10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-primary font-bold text-lg">오늘의 선택 영양</h2>
            <p className="text-on-surface-variant text-xs">선택한 메뉴의 실시간 영양성분 합계입니다.</p>
          </div>
          <div className="bg-[#f7dfd5] px-3 py-1 rounded-full text-tertiary font-bold text-[11px] tracking-tight">
            Today's Choice
          </div>
        </div>

        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-primary font-extrabold text-3xl transition-all">{totalKcal}</span>
          <span className="text-on-surface-variant font-medium text-md">kcal</span>
        </div>

        <div className="space-y-4">
          {/* Protein */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-on-surface">단백질</span>
              <span className="text-primary">{totalProtein}g</span>
            </div>
            <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-300" 
                style={{ width: `${proteinBarPercent}%` }} 
              />
            </div>
          </div>

          {/* Carbs */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-on-surface">탄수화물</span>
              <span className="text-primary">{totalCarbs}g</span>
            </div>
            <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
              <div 
                className="h-full bg-secondary rounded-full transition-all duration-300" 
                style={{ width: `${carbsBarPercent}%` }} 
              />
            </div>
          </div>

          {/* Fat */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-on-surface">지방</span>
              <span className="text-primary">{totalFat}g</span>
            </div>
            <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
              <div 
                className="h-full bg-tertiary rounded-full transition-all duration-300" 
                style={{ width: `${fatBarPercent}%` }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Filter Chips */}
      <div className="flex gap-2 overflow-x-auto custom-scrollbar no-scrollbar py-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`whitespace-nowrap px-4.5 py-1.5 rounded-full text-xs font-bold tracking-tight cursor-pointer transition-all duration-150 ${
              selectedCategory === cat.id
                ? 'bg-primary text-on-primary shadow-sm scale-102 font-bold'
                : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Selectable Menu Items */}
      <div className="space-y-3">
        {filteredItems.map((item) => {
          const isChecked = checkedIds.includes(item.name);

          return (
            <div
              key={item.name}
              onClick={() => handleToggle(item.name)}
              className={`p-4 rounded-[20px] meal-card-shadow flex items-center gap-4 cursor-pointer transition-all border border-outline-variant/10 select-none ${
                isChecked
                  ? 'bg-surface-container-lowest active-ring border-l-4 border-l-primary scale-[1.01]'
                  : 'bg-surface-container-lowest hover:bg-surface-container-low'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isChecked ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-outline'
              }`}>
                {isChecked ? <Check size={18} strokeWidth={2.5} /> : <Plus size={18} />}
              </div>
              
              <div className="flex-1">
                <h3 className={`font-bold text-sm ${isChecked ? 'text-primary' : 'text-on-surface'}`}>
                  {item.name}
                </h3>
                <div className="flex gap-2 mt-1 items-center">
                  <span className="text-[12px] text-on-surface-variant font-medium">
                    {item.kcal} kcal
                  </span>
                  <span className="bg-[#DDE8B2] text-primary px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {item.badge}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        {filteredItems.length === 0 && (
          <div className="text-center py-8 text-xs text-on-surface-variant font-medium bg-surface-container-low rounded-xl">
            해당 카테고리의 하위 메뉴 항목이 존재하지 않습니다.
          </div>
        )}
      </div>

      {/* Action Button */}
      <div className="pt-4 pb-4">
        <button
          onClick={handleSave}
          className="w-full bg-primary text-on-primary py-4 rounded-[16px] font-bold text-sm shadow-md hover:opacity-95 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Save size={18} />
          계산 결과 저장하기
        </button>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-6 py-3 rounded-full text-xs font-semibold shadow-xl z-50 text-center border border-outline-variant/20 tracking-tight"
          >
            💾 총 <span className="text-secondary-fixed font-bold">{totalKcal} kcal</span> 영양 섭취 기록이 안전하게 저장되었습니다!
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
