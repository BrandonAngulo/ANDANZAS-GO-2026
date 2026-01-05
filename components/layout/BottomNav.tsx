import React from 'react';
import { Compass, TrendingUp, Route, Heart, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { ActivePanelType } from '../../types';
import { useI18n } from '../../i18n';

interface IconTabProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}

const IconTab: React.FC<IconTabProps> = ({ icon: Icon, label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
<<<<<<< HEAD
        "relative flex flex-col items-center justify-center w-14 h-14 rounded-full transition-all duration-300",
        active ? "text-primary -translate-y-2" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
      )}
    >
      <div className={cn(
          "p-2 rounded-2xl transition-all duration-300",
          active ? "bg-primary text-primary-foreground shadow-glow shadow-primary/40" : ""
      )}>
        <Icon className="h-5 w-5" />
      </div>
      {active && <span className="absolute -bottom-4 text-[10px] font-semibold animate-in fade-in slide-in-from-bottom-1">{label}</span>}
=======
        "px-3 py-1.5 rounded-xl flex flex-col items-center gap-1 text-xs w-16",
        active ? "bg-primary text-primary-foreground" : "hover:bg-accent"
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    </button>
  );
};


interface BottomNavProps {
    activePanel: ActivePanelType;
    setActivePanel: (panel: ActivePanelType) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activePanel, setActivePanel }) => {
    const { t } = useI18n();
    return (
<<<<<<< HEAD
        <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[45]">
            <div className="bg-background/80 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl rounded-full px-2 py-2 flex gap-1 items-center justify-between min-w-[300px]">
                <IconTab icon={Compass} label={t('bottomNav.map')} active={activePanel === "mapa"} onClick={() => setActivePanel("mapa")} />
                <IconTab icon={TrendingUp} label={t('bottomNav.explore')} active={activePanel === "explorar"} onClick={() => setActivePanel("explorar")} />
                <IconTab icon={Route} label={t('bottomNav.routes')} active={activePanel === "rutas"} onClick={() => setActivePanel("rutas")} />
                <IconTab icon={Heart} label={t('bottomNav.favs')} active={activePanel === "favoritos"} onClick={() => setActivePanel("favoritos")} />
                <IconTab icon={User} label={t('bottomNav.profile')} active={activePanel === "perfil"} onClick={() => setActivePanel("perfil")} />
            </div>
=======
        <nav className="md:hidden fixed bottom-2 left-1/2 -translate-x-1/2 z-[45] bg-background/90 backdrop-blur rounded-2xl border shadow px-2 py-1 flex gap-1">
            <IconTab icon={Compass} label={t('bottomNav.map')} active={activePanel === "mapa"} onClick={() => setActivePanel("mapa")} />
            <IconTab icon={TrendingUp} label={t('bottomNav.explore')} active={activePanel === "explorar"} onClick={() => setActivePanel("explorar")} />
            <IconTab icon={Route} label={t('bottomNav.routes')} active={activePanel === "rutas"} onClick={() => setActivePanel("rutas")} />
            <IconTab icon={Heart} label={t('bottomNav.favs')} active={activePanel === "favoritos"} onClick={() => setActivePanel("favoritos")} />
            <IconTab icon={User} label={t('bottomNav.profile')} active={activePanel === "perfil"} onClick={() => setActivePanel("perfil")} />
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
        </nav>
    )
}

export default BottomNav;