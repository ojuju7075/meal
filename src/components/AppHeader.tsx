import { Bell, Settings, Calendar } from 'lucide-react';

interface AppHeaderProps {
  title: string;
  activeTab: 'home' | 'schedule' | 'calc' | 'profile';
  onNotificationClick: () => void;
  onSettingsClick: () => void;
}

export default function AppHeader({
  title = "씨마스고등학교 급식",
  activeTab,
  onNotificationClick,
  onSettingsClick
}: AppHeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-surface shadow-sm border-b border-outline-variant/20">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden">
          <img
            alt="school logo"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOxEh6GXO2yyxey9MoCeqthFBjLNezTGay9IGdX_vLGrNLzUI5ttNPSV-yU0lj3nt8NxN6SxWZSaK1jIrHU5Jh09gkDjUR6OoWwmPDcv7WvKnHKvUQIBI5AdWi2QN05rDodf4S9Yz6-pfupmVyoernw_LMmUvxdwEHAis0i-I48m4bMMIneMjNNWxzFcU9pOihnbh0kwAJ0T_4IYC_j66OnAnOMuZ--Ahd-_l3yfSFweSVlC6NIYOl9fte4FhyoKIWAN_gqjT1JtEK"
          />
        </div>
        <h1 className="text-lg font-bold text-primary">{title}</h1>
      </div>
      
      <div className="flex items-center gap-2">
        {activeTab === 'home' && (
          <button
            onClick={onNotificationClick}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95 text-on-surface-variant"
            aria-label="알림"
          >
            <Bell size={20} />
          </button>
        )}
        
        {activeTab === 'schedule' && (
          <button
            onClick={onSettingsClick}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95 text-primary"
            aria-label="달력"
          >
            <Calendar size={20} />
          </button>
        )}

        {(activeTab === 'calc' || activeTab === 'profile') && (
          <button
            onClick={onSettingsClick}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95 text-on-surface-variant"
            aria-label="설정"
          >
            <Settings size={20} />
          </button>
        )}
        
        {activeTab === 'home' && (
          <button
            onClick={onSettingsClick}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-95 text-on-surface-variant"
            aria-label="설정"
          >
            <Settings size={20} />
          </button>
        )}
      </div>
    </header>
  );
}
