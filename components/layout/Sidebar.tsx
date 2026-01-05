import React from 'react';
<<<<<<< HEAD
import { Compass, TrendingUp, Calendar, Heart, Star, Route, User, Info, HelpCircle, LogOut, Wand2, X, ScrollText, Settings } from 'lucide-react';
=======
import { Compass, TrendingUp, Calendar, Heart, Star, Route, User, Info, HelpCircle, LogOut, Wand2, X, ScrollText } from 'lucide-react';
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { ActivePanelType } from '../../types';
import { ScrollArea } from '../ui/scroll-area';
import { useI18n } from '../../i18n';

interface SidebarProps {
  onNavigate: (id: ActivePanelType) => void;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, onClose }) => {
  const { t } = useI18n();

  const Item = ({ id, icon: Icon, label }: { id: ActivePanelType, icon: React.ElementType, label: string }) => (
    <button
      onClick={() => onNavigate(id)}
      className="w-full text-left px-3 py-2 rounded-xl hover:bg-muted/60 flex items-center gap-2"
    >
      <Icon className="h-4 w-4" /> {label}
    </button>
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b flex items-center justify-between flex-shrink-0">
        <h3 className="font-semibold">{t('menu')}</h3>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
            <X className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-2 p-2">
            <Card className="border-0 shadow-none">
                <CardContent className="grid gap-1 p-0">
                  <Item id="mapa" icon={Compass} label={t('panelTitles.mapa')} />
                  <Item id="explorar" icon={TrendingUp} label={t('panelTitles.explorar')} />
                  <Item id="noticias" icon={ScrollText} label={t('panelTitles.noticias')} />
                  <Item id="eventos" icon={Calendar} label={t('panelTitles.eventos')} />
                  <Item id="tendencias" icon={TrendingUp} label={t('panelTitles.tendencias')} />
                  <Item id="favoritos" icon={Heart} label={t('panelTitles.favoritos')} />
                  <Item id="reseñas" icon={Star} label={t('panelTitles.reseñas')} />
                  <Item id="rutas" icon={Route} label={t('panelTitles.rutas')} />
                  <Item id="perfil" icon={User} label={t('panelTitles.perfil')} />
                  <Item id="sobre" icon={Info} label={t('panelTitles.sobre')} />
<<<<<<< HEAD
                  <Item id="configuracion" icon={Settings} label={t('panelTitles.configuracion')} />
=======
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
                  <Item id="soporte" icon={HelpCircle} label={t('panelTitles.soporte')} />
                </CardContent>
            </Card>

            <Card className="border-dashed">
                <CardHeader><CardTitle className="text-base flex items-center gap-2"><Wand2 className="h-4 w-4" /> {t('arExperiences')}</CardTitle></CardHeader>
                <CardContent className="grid gap-2">
                  <Button size="sm" variant="secondary">{t('exploreArMural')}</Button>
                  <Button size="sm" variant="outline">{t('activateImmersiveGuide')}</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle className="text-base">{t('logOutTitle')}</CardTitle></CardHeader>
                <CardFooter><Button variant="outline" className="w-full"><LogOut className="h-4 w-4 mr-2" /> {t('logOutButton')}</Button></CardFooter>
            </Card>
        </div>
      </ScrollArea>
    </div>
  );
};

export default Sidebar;