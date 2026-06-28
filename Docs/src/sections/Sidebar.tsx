import { useState, useEffect } from 'react';
import { Clock, BookOpen, MessageSquare, Zap, Target, Brain, Gamepad2, Trophy, ChevronRight } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const menuItems = [
  { id: 'hero', label: 'MISIÓN', icon: Target, time: '10 min' },
  { id: 'vocabulary', label: 'VOCABULARIO', icon: BookOpen, time: '25 min' },
  { id: 'verbs', label: 'VERBOS', icon: Zap, time: '20 min' },
  { id: 'grammar', label: 'GRAMÁTICA', icon: Brain, time: '25 min' },
  { id: 'dialogues', label: 'DIÁLOGOS', icon: MessageSquare, time: '25 min' },
  { id: 'practice', label: 'PRÁCTICA', icon: Gamepad2, time: '30 min' },
  { id: 'quiz', label: 'EVALUACIÓN', icon: Trophy, time: '15 min' },
];

export function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const totalMinutes = 150;
  const elapsedMinutes = Math.floor(elapsed / 60);
  const progress = (elapsedMinutes / totalMinutes) * 100;

  return (
    <div className={`fixed left-0 top-0 h-full z-50 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-72'}`}
      style={{ backgroundColor: '#081017', borderRight: '1px solid rgba(255,70,85,0.15)' }}>
      
      {/* Header */}
      <div className="p-4 border-b border-[rgba(255,70,85,0.15)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FF4655] flex items-center justify-center clip-path-polygon"
            style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 70%, 80% 100%, 0 100%, 0 30%)' }}>
            <span className="font-teko text-xl font-bold text-white">V</span>
          </div>
          {!collapsed && (
            <div>
              <h1 className="font-teko text-2xl font-bold text-[#ECE8E1] tracking-wide leading-none">VALORANT</h1>
              <p className="text-xs text-[#768079] font-rajdhani tracking-wider">ESPAÑOL A1</p>
            </div>
          )}
        </div>
      </div>

      {/* Timer */}
      <div className="p-4 border-b border-[rgba(255,70,85,0.15)]">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-[#FF4655]" />
          {!collapsed && <span className="text-xs text-[#768079] font-rajdhani uppercase tracking-wider">Tiempo de Clase</span>}
        </div>
        {!collapsed && (
          <>
            <div className="timer-display leading-none">{formatTime(elapsed)}</div>
            <div className="mt-2 w-full h-2 bg-[#1A242D] rounded-full overflow-hidden">
              <div className="progress-valorant h-full rounded-full" style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-[#768079]">{elapsedMinutes} min</span>
              <span className="text-[10px] text-[#768079]">150 min</span>
            </div>
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 group
                ${isActive ? 'sidebar-active' : 'hover:bg-[rgba(255,70,85,0.05)]'}`}
            >
              <div className={`relative ${isActive ? 'text-[#FF4655]' : 'text-[#768079] group-hover:text-[#ECE8E1]'}`}>
                <Icon className="w-5 h-5" />
                {isActive && (
                  <div className="absolute -right-1 -top-1 w-2 h-2 bg-[#FF4655] rounded-full pulse-red" />
                )}
              </div>
              {!collapsed && (
                <div className="flex-1 text-left">
                  <div className={`font-teko text-lg tracking-wide leading-none
                    ${isActive ? 'text-[#FF4655]' : 'text-[#ECE8E1] group-hover:text-white'}`}>
                    {item.label}
                  </div>
                  <div className="text-[10px] text-[#768079] font-rajdhani mt-0.5">
                    {item.time}
                  </div>
                </div>
              )}
              {!collapsed && isActive && <ChevronRight className="w-4 h-4 text-[#FF4655]" />}
              <div className={`text-xs font-teko ${isActive ? 'text-[#FF4655]' : 'text-[#768079]'}`}>
                {String(index + 1).padStart(2, '0')}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[rgba(255,70,85,0.15)]">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 text-[#768079] hover:text-[#ECE8E1] transition-colors"
        >
          <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
        </button>
      </div>
    </div>
  );
}
