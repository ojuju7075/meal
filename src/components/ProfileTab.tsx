import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pencil, Plus, ChevronRight, Headphones, FileText, LogOut } from 'lucide-react';

export default function ProfileTab() {
  const [allergyNotice, setAllergyNotice] = useState(true);
  const [dailyNotice, setDailyNotice] = useState(true);
  const [allergies, setAllergies] = useState<string[]>(['우유', '땅콩']);
  const [showLogoutAlert, setShowLogoutAlert] = useState(false);

  const handleAddAllergy = () => {
    const fresh = prompt("추가할 알레르기 유발 물질을 입력해 주세요 (예: 밀, 대두, 복숭아, 견과류):");
    if (fresh && fresh.trim()) {
      const trimmed = fresh.trim();
      if (!allergies.includes(trimmed)) {
        setAllergies([...allergies, trimmed]);
      }
    }
  };

  const handleRemoveAllergy = (target: string) => {
    setAllergies(allergies.filter(a => a !== target));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-6 pb-28 pt-4"
    >
      {/* ProfileCard Section */}
      <section className="relative">
        <div className="w-full rounded-[24px] p-6 bg-gradient-to-br from-white to-[#f0f4e4] shadow-[0px_4px_20px_rgba(79,111,0,0.06)] flex items-center justify-between group border border-outline-variant/10">
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 rounded-full border-4 border-white shadow-sm overflow-hidden bg-surface-container-high">
              <img
                alt="Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoZ-d81WtQTpW-wFFY_tvm2yCKdQNY-nLzJap6gWIlALljegXYuhgga7a7PZhFYb0gQQaGOBjm9Kq6A_nwaXphcp-qb0MRYbohGEbAL09n_6eIBrGDpO8m5LBGAiPH9yl4RHMKw0hOyg3jMQ5UHzDV9CBN5mrcGceNWMf3I1UHtcZshwad8n3SQ27xrYFyuV5paOLZWGM4nGlcj6eEcOYSuL_Ai35bqKeOL1aG5u28UkSzPYcDnKkuAZXjZstNtlLXjOyzzWiwCz1Z"
              />
            </div>
            <div>
              <h2 className="font-bold text-lg text-primary mb-0.5">김학생</h2>
              <p className="text-xs text-on-surface-variant font-medium">2학년 3반 15번</p>
            </div>
          </div>
          <button 
            onClick={() => alert('학번 수정 기능은 교무처 연계 연동 모듈이 필요합니다.')}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer border border-outline-variant/10 active:scale-95"
            aria-label="정보 수정"
          >
            <Pencil size={16} />
          </button>
        </div>
      </section>

      {/* Settings List */}
      <div className="space-y-4">
        {/* Notification Group */}
        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-[0px_4px_20px_rgba(79,111,0,0.04)] border border-outline-variant/10 space-y-4">
          <h3 className="text-[12px] text-outline font-bold uppercase tracking-wider px-1">
            알림 설정
          </h3>
          
          {/* Allergy Settings */}
          <div className="flex flex-col gap-4 pb-4 border-b border-outline-variant/20">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-bold text-sm text-on-surface">알레르기 경고 알림</h4>
                <p className="text-[11px] text-on-surface-variant mt-0.5">
                  식단에 등록된 알레르기 유발 물질 포함 시 스마트 경고 배지 표출
                </p>
              </div>
              
              {/* Custom Switch Toggle */}
              <button
                onClick={() => setAllergyNotice(!allergyNotice)}
                className={`w-12 h-6 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                  allergyNotice ? 'bg-primary' : 'bg-surface-container-highest'
                }`}
                aria-label="알레르기 알림 토글"
              >
                <div
                  className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ${
                    allergyNotice ? 'translate-x-[24px]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            
            <div className="flex flex-wrap gap-1.5 pt-1">
              {allergies.map((alg) => (
                <span
                  key={alg}
                  onClick={() => handleRemoveAllergy(alg)}
                  className="px-3 py-1 bg-[#DDE8B2] text-primary font-bold text-[11px] rounded-full flex items-center gap-1 hover:bg-error-container hover:text-error transition-colors cursor-pointer"
                  title="클릭하여 삭제"
                >
                  {alg} <span className="opacity-60 text-[9px]">×</span>
                </span>
              ))}
              <button
                onClick={handleAddAllergy}
                className="px-3 py-1 bg-surface-container-high text-on-surface-variant font-bold text-[11px] rounded-full flex items-center gap-1 hover:bg-surface-variant transition-colors cursor-pointer"
              >
                <Plus size={11} strokeWidth={3} /> 추가
              </button>
            </div>
          </div>

          {/* Daily Meal Notification */}
          <div className="flex justify-between items-center pt-2">
            <div className="flex-1">
              <h4 className="font-bold text-sm text-on-surface">일일 식단 알림</h4>
              <p className="text-[11px] text-on-surface-variant mt-0.5">매일 아침 8시에 오늘의 전용 추천 메뉴 알림 푸시</p>
            </div>
            
            {/* Custom Switch Toggle */}
            <button
              onClick={() => setDailyNotice(!dailyNotice)}
              className={`w-12 h-6 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                dailyNotice ? 'bg-primary' : 'bg-surface-container-highest'
              }`}
              aria-label="식단알림 토글"
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ${
                  dailyNotice ? 'translate-x-[24px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Service Group */}
        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(79,111,0,0.04)] border border-outline-variant/10">
          <button 
            onClick={() => alert('건강한 학교 급식을 위한 씨마스 고객 지원 센터: 1544-XXXX')}
            className="w-full flex justify-between items-center px-5 py-4 hover:bg-surface-container-low transition-colors border-b border-outline-variant/20 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-on-surface-variant">
                <Headphones size={20} />
              </span>
              <span className="font-bold text-sm text-on-surface">고객센터 / 문의하기</span>
            </div>
            <ChevronRight size={18} className="text-outline" />
          </button>
          
          <button 
            onClick={() => alert('씨마스학교 급식 서비스 이용 약관 정보가 표출됩니다.')}
            className="w-full flex justify-between items-center px-5 py-4 hover:bg-surface-container-low transition-colors border-b border-outline-variant/20 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-on-surface-variant">
                <FileText size={20} />
              </span>
              <span className="font-bold text-sm text-on-surface">이용약관</span>
            </div>
            <ChevronRight size={18} className="text-outline" />
          </button>
          
          <button
            onClick={() => setShowLogoutAlert(true)}
            className="w-full flex justify-between items-center px-5 py-4 hover:bg-error-container/10 transition-colors text-left text-error cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <LogOut size={20} />
              <span className="font-bold text-sm">로그아웃</span>
            </div>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 mb-4 text-center px-4">
        <p className="text-[11px] text-on-surface-variant whitespace-pre-line leading-relaxed opacity-80">
          © 2026 씨마스고등학교 급식
          건강하고 맛있는 학교 식단을 함께 만들어 갑니다.
        </p>
      </footer>

      {/* Logout Dialog Alert */}
      <AnimatePresence>
        {showLogoutAlert && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 max-w-xs w-full shadow-2xl border border-outline-variant/10 text-center space-y-4"
            >
              <h4 className="text-md font-bold text-on-surface">안전 로그아웃</h4>
              <p className="text-xs text-on-surface-variant">
                소중한 식단 분석 데이터를 안전하게 닫고 씨마스고 급식 앱에서 로그아웃하시겠습니까?
              </p>
              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={() => setShowLogoutAlert(false)}
                  className="flex-1 bg-surface-container-high hover:bg-surface-variant text-on-surface py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={() => {
                    setShowLogoutAlert(false);
                    alert('로그아웃 되었습니다.');
                  }}
                  className="flex-1 bg-error text-on-error py-2.5 rounded-xl font-bold text-xs cursor-pointer hover:opacity-90 transition-opacity"
                >
                  로그아웃
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
