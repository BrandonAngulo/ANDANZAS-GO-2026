import React, { useState, useMemo } from 'react';
import { EVENTOS, SITES } from '../../constants';
import { Evento, Site } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useI18n } from '../../i18n';
import { getTranslated } from '../../lib/utils';

interface EventosPanelProps {
  onOpenEvent: (event: Evento) => void;
}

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

const EventosPanel: React.FC<EventosPanelProps> = ({ onOpenEvent }) => {
  const { t, language } = useI18n();
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const eventCategories = useMemo(() => {
    const categories = new Set<string>();
    EVENTOS.forEach(event => {
      const site = SITES.find(s => s.nombre === event.lugar || s.nombre_en === event.lugar_en);
      if (site) {
        categories.add(getTranslated(site, 'tipo', language) as string);
      }
    });
    return ['all', ...Array.from(categories).sort()];
  }, [language]);

  const filteredEvents = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    const startOfWeek = new Date(today);
    startOfWeek.setDate(startOfWeek.getDate() - today.getDay());

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + 6);

    return EVENTOS.filter(event => {
      const eventDate = new Date(event.fecha + 'T00:00:00'); // Ensure date is parsed correctly

      // Date filtering
      if (dateFilter === 'today') {
        if (eventDate.toDateString() !== today.toDateString()) return false;
      } else if (dateFilter === 'week') {
        if (eventDate < startOfWeek || eventDate > endOfWeek) return false;
      }

      // Category filtering
      if (categoryFilter !== 'all') {
        const site = SITES.find(s => s.nombre === event.lugar || s.nombre_en === event.lugar_en);
        if (!site || (getTranslated(site, 'tipo', language) as string) !== categoryFilter) return false;
      }

      return true;
    });
  }, [dateFilter, categoryFilter, language]);

  return (
    <ScrollArea className="h-[72vh]">
        <div className="p-3">
            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-2 mb-4 p-2 bg-muted rounded-lg">
                <div className="flex items-center gap-1">
                    <Button size="sm" variant={dateFilter === 'all' ? 'default' : 'ghost'} onClick={() => setDateFilter('all')}>{t('eventosFilters.all')}</Button>
                    <Button size="sm" variant={dateFilter === 'today' ? 'default' : 'ghost'} onClick={() => setDateFilter('today')}>{t('eventosFilters.today')}</Button>
                    <Button size="sm" variant={dateFilter === 'week' ? 'default' : 'ghost'} onClick={() => setDateFilter('week')}>{t('eventosFilters.week')}</Button>
                </div>
                <div className="flex-1 min-w-[150px]">
                     <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                        <SelectTrigger className="w-full h-9">
                            <SelectValue placeholder={t('eventosFilters.category')} />
                        </SelectTrigger>
                        <SelectContent>
                            {eventCategories.map(cat => (
                                <SelectItem key={cat} value={cat}>
                                    {cat === 'all' ? t('eventosFilters.allCategories') : cat}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Event Grid */}
            {filteredEvents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredEvents.map((event) => (
                        <EventCard key={event.id} event={event} onOpenEvent={onOpenEvent} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10">
                    <p className="text-muted-foreground">{t('eventosFilters.noEvents')}</p>
                </div>
            )}
        </div>
    </ScrollArea>
  );
};

export default EventosPanel;