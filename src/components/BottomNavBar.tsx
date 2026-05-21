import { Home, Calendar, Calculator, User } from 'lucide-react';

interface BottomNavBarProps {
  activeTab: 'home' | 'schedule' | 'calc' | 'profile';
  setActiveTab: (tab: 'home' | 'schedule' | 'calc' | 'profile') => void;
}

export default function BottomNavBar({ activeTab, setActiveTab }: BottomNavBarProps) {
  const tabs = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'schedule', label: '식단표', icon: Calendar },
    { id: 'calc', label: '영양계산', icon: Calculator },
    { id: 'profile', label: '프로필', icon: User },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-3 bg-surface border-t border-outline-variant rounded-t-xl shadow-[0px_-4px_20px_rgba(79,111,0,0.06)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-155 active:scale-90 ${
              isActive
                ? 'bg-primary-container text-on-primary-container rounded-full px-5 py-1.5 shadow-sm scale-95'
                : 'text-on-surface-variant hover:bg-surface-container-highest rounded-full px-4 py-1'
            }`}
          >
            <Icon size={22} className={isActive ? 'stroke-[2.5px]' : 'stroke-2'} />
            <span className={`text-[11px] mt-0.5 tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
