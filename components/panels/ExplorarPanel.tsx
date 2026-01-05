import React, { useMemo } from 'react';
import { SITES, EVENTOS } from '../../constants';
import { Site, Evento } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import { useI18n } from '../../i18n';
import { getTranslated } from '../../lib/utils';

// --- Reusable Card Components for the Feed ---

const SiteCard: React.FC<{ site: Site; onOpenSite: (site: Site) => void }> = ({ site, onOpenSite }) => {
  const { t, language } = useI18n();
  return (
    <Card className="overflow-hidden flex flex-col">
      <img src={site.logoUrl} alt={getTranslated(site, 'nombre', language) as string} className="w-full h-32 object-cover bg-white" />
      <CardHeader className="py-2">
        <CardTitle className="text-sm leading-tight truncate">{getTranslated(site, 'nombre', language)}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow -mt-2 text-xs text-muted-foreground">{getTranslated(site, 'tipo', language)} · ⭐ {site.rating}</CardContent>
      <CardFooter className="pt-2">
        <Button size="sm" variant="outline" onClick={() => onOpenSite(site)}>{t('seeMore')}</Button>
      </CardFooter>
    </Card>
  );
};

const EventCard: React.FC<{ event: Evento; onOpenEvent: (event: Evento) => void }> = ({ event, onOpenEvent }) => {
  const { t, language } = useI18n();
  return (
    <Card className="overflow-hidden flex flex-col">
      <img src={event.img} alt={getTranslated(event, 'titulo', language) as string} className="w-full h-32 object-cover" />
      <CardHeader className="py-2">
        <CardTitle className="text-sm leading-tight truncate">{getTranslated(event, 'titulo', language)}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow -mt-2 text-xs text-muted-foreground">
        {new Date(event.fecha).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US')} · {getTranslated(event, 'lugar', language)}
      </CardContent>
      <CardFooter className="pt-2">
        <Button size="sm" onClick={() => onOpenEvent(event)}>{t('seeMore')}</Button>
      </CardFooter>
    </Card>
  );
};

interface ExplorarPanelProps {
  onOpenSite: (site: Site) => void;
  onOpenEvent: (event: Evento) => void;
}

const ExplorarPanel: React.FC<ExplorarPanelProps> = ({ onOpenSite, onOpenEvent }) => {
  
  // Combine sites and events into a single feed and shuffle it for variety
  const feedItems = useMemo(() => {
    const sitesWithType = SITES.map(s => ({ type: 'site' as const, data: s, id: s.id }));
    const eventsWithType = EVENTOS.map(e => ({ type: 'event' as const, data: e, id: e.id }));
    
    const combined = [...sitesWithType, ...eventsWithType];
    
    // Simple shuffle function (Fisher-Yates)
    for (let i = combined.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [combined[i], combined[j]] = [combined[j], combined[i]];
    }
      
    return combined;
  }, []);

  return (
    <ScrollArea className="h-[72vh]">
      <div className="p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {feedItems.map((item) => {
            if (item.type === 'site') {
                return <SiteCard key={`site-${item.id}`} site={item.data} onOpenSite={onOpenSite} />;
            }
            if (item.type === 'event') {
                return <EventCard key={`event-${item.id}`} event={item.data} onOpenEvent={onOpenEvent} />;
            }
            return null;
        })}
      </div>
    </ScrollArea>
  );
};

export default ExplorarPanel;