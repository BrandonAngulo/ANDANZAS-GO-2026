<<<<<<< HEAD
import React, { useState } from 'react';
=======
import React from 'react';
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../ui/card';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
<<<<<<< HEAD
import { Heart, MessageSquare, Route as RouteIcon, Flag, Trophy, Award, LogIn, UserCircle } from 'lucide-react';
import { useI18n } from '../../i18n';
import { useAuth } from '../../contexts/AuthContext';
=======
import { Heart, MessageSquare, Route as RouteIcon, Flag, Trophy, Award } from 'lucide-react';
import { useI18n } from '../../i18n';
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

interface PerfilPanelProps {
  favCount: number;
  reviewsCount: number;
  rutasCount: number;
  insigniasCount: number;
  onOpenInsigniasModal: () => void;
  routesInProgressCount: number;
  routesCompletedCount: number;
}

const StatItem = ({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: number | string }) => (
    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
        <Icon className="h-6 w-6 text-primary flex-shrink-0" />
        <div>
            <div className="text-lg font-bold">{value}</div>
            <div className="text-xs text-muted-foreground">{label}</div>
        </div>
    </div>
);

const PerfilPanel: React.FC<PerfilPanelProps> = ({ favCount, reviewsCount, rutasCount, insigniasCount, onOpenInsigniasModal, routesInProgressCount, routesCompletedCount }) => {
  const { t } = useI18n();
<<<<<<< HEAD
  const { user, login, logout, isAuthenticated } = useAuth();
  const [loginName, setLoginName] = useState('');
  const [loginEmail, setLoginEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(loginName && loginEmail) {
        login(loginName, loginEmail);
    }
  };

  if (!isAuthenticated) {
      return (
          <ScrollArea className="h-[72vh]">
            <div className="p-6 grid place-items-center h-full">
                <Card className="w-full max-w-md">
                    <CardHeader className="text-center">
                        <UserCircle className="w-16 h-16 mx-auto text-primary mb-4" />
                        <CardTitle className="text-2xl">¡Bienvenido a Andanzas GO!</CardTitle>
                        <p className="text-muted-foreground mt-2">Inicia sesión para guardar tus rutas, favoritos y ganar insignias.</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Nombre de usuario</label>
                                <Input 
                                    placeholder="Ej. Explorador Caleño" 
                                    value={loginName}
                                    onChange={(e) => setLoginName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Correo electrónico</label>
                                <Input 
                                    type="email" 
                                    placeholder="nombre@ejemplo.com" 
                                    value={loginEmail}
                                    onChange={(e) => setLoginEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full">
                                <LogIn className="mr-2 h-4 w-4" /> Iniciar Sesión / Registrarse
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="justify-center text-xs text-muted-foreground text-center">
                        Tus datos se guardan localmente en este dispositivo.
                    </CardFooter>
                </Card>
            </div>
          </ScrollArea>
      );
  }
=======
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

  return (
    <ScrollArea className="h-[72vh]">
      <div className="p-3 space-y-6">
        
        {/* Main Header Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start justify-between">
            <div className="space-y-1">
<<<<<<< HEAD
                <h2 className="text-2xl font-bold">{user?.name}</h2>
                <p className="text-muted-foreground">{t('profile.level')}: {t('profile.noviceExplorer')}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
=======
                <h2 className="text-2xl font-bold">Andariego Anónimo</h2>
                <p className="text-muted-foreground">{t('profile.level')}: {t('profile.noviceExplorer')}</p>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
            </div>
            <Card className="w-full sm:w-auto sm:min-w-[200px] shadow-sm">
                <CardHeader className="p-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">{t('profile.culturePoints')}</CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0">
<<<<<<< HEAD
                <p className="text-3xl font-bold text-primary">{(favCount * 10) + (reviewsCount * 50) + (rutasCount * 100) + (routesCompletedCount * 200)}</p>
=======
                <p className="text-3xl font-bold text-primary">1,240</p>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
                </CardContent>
            </Card>
        </div>

        {/* Statistics Card */}
        <Card>
            <CardHeader>
                <CardTitle className="text-base">{t('profile.myStats')}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <StatItem icon={Heart} label={t('profile.favorites')} value={favCount} />
                <StatItem icon={MessageSquare} label={t('profile.reviews')} value={reviewsCount} />
                <StatItem icon={RouteIcon} label={t('profile.routesCreated')} value={rutasCount} />
                <StatItem icon={Flag} label={t('profile.routesInProgress')} value={routesInProgressCount} />
                <StatItem icon={Trophy} label={t('profile.routesCompleted')} value={routesCompletedCount} />
                <StatItem icon={Award} label={t('profile.badges')} value={insigniasCount} />
            </CardContent>
            <CardFooter>
                <Button onClick={onOpenInsigniasModal} variant="outline" className="w-full">
                    <Award className="h-4 w-4 mr-2" />
                    {t('profile.viewBadgeCollection')}
                </Button>
            </CardFooter>
        </Card>

        {/* Settings Card */}
        <Card>
            <CardHeader>
                <CardTitle className="text-base">{t('profile.accountSettings')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
<<<<<<< HEAD
=======
                <div className="grid gap-2">
                    <label className="text-sm font-medium">{t('profile.username')}</label>
                    <Input defaultValue="Andariego Anónimo" />
                </div>
                <div className="grid gap-2">
                    <label className="text-sm font-medium">{t('profile.email')}</label>
                    <Input value={t('profile.notSpecified')} readOnly disabled className="cursor-not-allowed"/>
                </div>
                <div className="grid gap-2">
                    <label className="text-sm font-medium">{t('profile.culturalInterests')}</label>
                    <Input placeholder={t('profile.interestsPlaceholder')} />
                </div>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <label htmlFor="notifications-switch" className="text-sm font-medium">{t('profile.enableNotifications')}</label>
                    <Switch defaultChecked id="notifications-switch" />
                </div>
            </CardContent>
            <CardFooter>
<<<<<<< HEAD
                <Button variant="destructive" onClick={logout} className="w-full">{t('logOutButton')}</Button>
=======
                <Button>{t('profile.saveChanges')}</Button>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
            </CardFooter>
        </Card>

      </div>
    </ScrollArea>
  );
};

export default PerfilPanel;