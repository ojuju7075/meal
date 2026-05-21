import { Meal } from '../types';
import { getWeekDates, formatDateKey, getKoreanDayOfWeek } from '../utils/dateUtils';

// Template details for the lunches and dinners
interface MenuTemplate {
  title: string;
  dishes: string;
  totalCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  allergens: string[];
  selectableItems: { name: string; kcal: number; badge: string; category: string }[];
}

const lunchTemplates: MenuTemplate[] = [
  // Monday (index 0)
  {
    title: "훈제오리 구이 정식",
    dishes: "친환경현미밥, 꽃게된장국, 훈제오리구이, 무쌈/머스타드소스, 부추겉절이, 배추김치",
    totalCalories: 820,
    protein: 35,
    carbs: 105,
    fat: 22,
    allergens: ["대두", "밀", "아황산류", "게"],
    selectableItems: [
      { name: "친환경현미밥", kcal: 300, badge: "탄수화물 60g", category: "rice" },
      { name: "꽃게된장국", kcal: 120, badge: "갑각류 함유", category: "soup" },
      { name: "훈제오리구이", kcal: 280, badge: "단백질 20g", category: "side" },
      { name: "부추겉절이", kcal: 40, badge: "식이섬유 3g", category: "side" },
      { name: "배추김치", kcal: 80, badge: "유산균 함유", category: "etc" }
    ]
  },
  // Tuesday (index 1)
  {
    title: "안동치즈찜닭 정식",
    dishes: "발아현미밥, 들깨수제비국, 안동치즈찜닭, 감자조림, 배추김치, 요구르트",
    totalCalories: 840,
    protein: 38,
    carbs: 100,
    fat: 25,
    allergens: ["우유", "대두", "밀", "닭고기"],
    selectableItems: [
      { name: "발아현미밥", kcal: 300, badge: "탄수화물 60g", category: "rice" },
      { name: "들깨수제비국", kcal: 150, badge: "풍부한 들깨", category: "soup" },
      { name: "안동치즈찜닭", kcal: 320, badge: "단백질 25g", category: "side" },
      { name: "감자조림", kcal: 50, badge: "비타민B 함유", category: "side" },
      { name: "요구르트", kcal: 20, badge: "유산균 포함", category: "dessert" }
    ]
  },
  // Wednesday (index 2)
  {
    title: "소불고기 버섯전골",
    dishes: "수수밥, 소불고기당면볶음, 해물파전, 도토리묵무침, 배추김치, 방울토마토",
    totalCalories: 810,
    protein: 34,
    carbs: 108,
    fat: 20,
    allergens: ["대두", "밀", "쇠고기", "조개류"],
    selectableItems: [
      { name: "수수밥", kcal: 300, badge: "탄수화물 60g", category: "rice" },
      { name: "소불고기당면볶음", kcal: 280, badge: "단백질 18g", category: "side" },
      { name: "해물파전", kcal: 150, badge: "아연 풍부", category: "side" },
      { name: "도토리묵무침", kcal: 50, badge: "저열량 웰빙", category: "side" },
      { name: "방울토마토", kcal: 30, badge: "비타민C 가득", category: "dessert" }
    ]
  },
  // Thursday (index 3) - High visual priority match to screenshot Donkatsu Hero
  {
    title: "치즈돈까스 정식",
    dishes: "친환경현미밥, 쇠고기미역국, 매콤돈육강정, 숙주미나리무침, 배추김치",
    totalCalories: 845,
    protein: 32,
    carbs: 110,
    fat: 25,
    allergens: ["대두", "밀", "쇠고기", "돼지고기", "우유"],
    selectableItems: [
      { name: "친환경현미밥", kcal: 300, badge: "탄수화물 60g", category: "rice" },
      { name: "쇠고기미역국", kcal: 120, badge: "칼슘 풍부", category: "soup" },
      { name: "치즈돈까스", kcal: 350, badge: "단백질 22g", category: "side" },
      { name: "매콤돈육강정", kcal: 73, badge: "돼지고기 함유", category: "side" },
      { name: "숙주미나리무침", kcal: 2, badge: "식이섬유 2g", category: "side" }
    ]
  },
  // Friday (index 4)
  {
    title: "수제 비프버거 세트",
    dishes: "수제비프버거, 감자튀김, 코슬로우 샐러드, 배추김치, 초코에몽",
    totalCalories: 880,
    protein: 36,
    carbs: 104,
    fat: 32,
    allergens: ["난류", "우유", "대두", "밀", "쇠고기", "토마토"],
    selectableItems: [
      { name: "수제비프버거", kcal: 450, badge: "단백질 25g", category: "rice" }, // behaves as main plate
      { name: "감자튀김", kcal: 180, badge: "바삭바삭", category: "side" },
      { name: "코슬로우 샐러드", kcal: 90, badge: "식이섬유 가득", category: "side" },
      { name: "초코에몽", kcal: 140, badge: "달콤한 당 충전", category: "dessert" },
      { name: "배추김치", kcal: 20, badge: "유산균 함유", category: "etc" }
    ]
  }
];

const dinnerTemplates: MenuTemplate[] = [
  // Monday (index 0)
  {
    title: "치킨 카레라이스",
    dishes: "치킨카레라이스, 팽이버섯맑은국, 해시브라운, 오이피클, 깍두기, 골드키위주스",
    totalCalories: 730,
    protein: 24,
    carbs: 115,
    fat: 18,
    allergens: ["대두", "밀", "토마토", "닭고기"],
    selectableItems: [
      { name: "치킨카레라이스", kcal: 450, badge: "탄수화물 80g", category: "rice" },
      { name: "팽이버섯맑은국", kcal: 80, badge: "깔끔한 맛", category: "soup" },
      { name: "해시브라운", kcal: 120, badge: "바삭감자", category: "side" },
      { name: "골드키위주스", kcal: 80, badge: "비타민C", category: "dessert" }
    ]
  },
  // Tuesday (index 1)
  {
    title: "스팸마요덮밥 세트",
    dishes: "스팸마요덮밥, 가쓰오장국, 매콤해물떡볶이, 단무지, 요구르트",
    totalCalories: 750,
    protein: 22,
    carbs: 110,
    fat: 24,
    allergens: ["난류", "우유", "대두", "밀", "돼지고기"],
    selectableItems: [
      { name: "스팸마요덮밥", kcal: 480, badge: "스팸&에그", category: "rice" },
      { name: "가쓰오장국", kcal: 70, badge: "가쓰오부시", category: "soup" },
      { name: "매콤해물떡볶이", kcal: 150, badge: "매콤쫄깃", category: "side" },
      { name: "요구르트", kcal: 50, badge: "달콤요플레", category: "dessert" }
    ]
  },
  // Wednesday (index 2)
  {
    title: "미트볼 오븐 파스타",
    dishes: "토마토미트볼파스타, 마늘바게트, 콘샐러드, 피클, 오렌지주스",
    totalCalories: 780,
    protein: 28,
    carbs: 112,
    fat: 22,
    allergens: ["난류", "우유", "대두", "밀", "토마토", "돼지고기"],
    selectableItems: [
      { name: "토마토미트볼파스타", kcal: 480, badge: "새콤달콤", category: "rice" },
      { name: "마늘바게트", kcal: 120, badge: "마늘향 가득", category: "side" },
      { name: "콘샐러드", kcal: 80, badge: "옥수수 톡톡", category: "side" },
      { name: "오렌지주스", kcal: 100, badge: "감귤 풍부", category: "dessert" }
    ]
  },
  // Thursday (index 3) - High visual priority match to screenshot Lunch/Dinner combination
  {
    title: "참치마요덮밥 세트",
    dishes: "참치마요덮밥, 유부장국, 매콤떡볶이, 깍두기, 요구르트",
    totalCalories: 720,
    protein: 20,
    carbs: 102,
    fat: 24,
    allergens: ["난류", "우유", "대두", "밀", "참치"],
    selectableItems: [
      { name: "참치마요덮밥", kcal: 450, badge: "고소한 마요", category: "rice" },
      { name: "유부장국", kcal: 80, badge: "촉촉한 유부", category: "soup" },
      { name: "매콤떡볶이", kcal: 140, badge: "매콤함 함유", category: "side" },
      { name: "요구르트", kcal: 50, badge: "유산균 생생", category: "dessert" }
    ]
  },
  // Friday (index 4)
  {
    title: "낙지볶음 덮밥",
    dishes: "낙지볶음덮밥, 계란파국, 군만두, 백김치, 식혜",
    totalCalories: 710,
    protein: 21,
    carbs: 112,
    fat: 18,
    allergens: ["난류", "대두", "밀", "조개류", "낙지"],
    selectableItems: [
      { name: "낙지볶음덮밥", kcal: 450, badge: "매콤쫄깃 낙지", category: "rice" },
      { name: "계란파국", kcal: 90, badge: "부드러운 계란", category: "soup" },
      { name: "군만두", kcal: 120, badge: "겉바속촉 만두", category: "side" },
      { name: "식혜", kcal: 50, badge: "전통음료", category: "dessert" }
    ]
  }
];

export function generateMockMealsForWeek(referenceDate: Date): Meal[] {
  const weekDates = getWeekDates(referenceDate); // Monday to Friday (5 elements)
  const meals: Meal[] = [];
  
  weekDates.forEach((date, index) => {
    const dKey = formatDateKey(date);
    const dayOfWeek = getKoreanDayOfWeek(date);
    
    const lunchTpl = lunchTemplates[index];
    const dinnerTpl = dinnerTemplates[index];
    
    // Create Lunch
    meals.push({
      id: `${dKey}-lunch`,
      schoolName: "씨마스고등학교",
      date: new Date(date),
      dateKey: dKey,
      dayOfWeek,
      mealType: '중식',
      title: lunchTpl.title,
      dishes: lunchTpl.dishes,
      totalCalories: lunchTpl.totalCalories,
      nutrition: {
        kcal: lunchTpl.totalCalories,
        protein: lunchTpl.protein,
        carbs: lunchTpl.carbs,
        fat: lunchTpl.fat
      },
      allergens: lunchTpl.allergens,
      selectableItems: lunchTpl.selectableItems
    });
    
    // Create Dinner
    meals.push({
      id: `${dKey}-dinner`,
      schoolName: "씨마스고등학교",
      date: new Date(date),
      dateKey: dKey,
      dayOfWeek,
      mealType: '석식',
      title: dinnerTpl.title,
      dishes: dinnerTpl.dishes,
      totalCalories: dinnerTpl.totalCalories,
      nutrition: {
        kcal: dinnerTpl.totalCalories,
        protein: dinnerTpl.protein,
        carbs: dinnerTpl.carbs,
        fat: dinnerTpl.fat
      },
      allergens: dinnerTpl.allergens,
      selectableItems: dinnerTpl.selectableItems
    });
  });
  
  return meals;
}
