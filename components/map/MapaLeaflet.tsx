<<<<<<< HEAD
import React, { useEffect, useRef, useState } from 'react';
import { Filter, Loader2, Navigation, MapPin, Scan } from 'lucide-react';
=======
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
import { Site } from '../../types';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import { useI18n } from '../../i18n';
<<<<<<< HEAD
import { getTranslated, cn } from '../../lib/utils';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
=======
import { getTranslated } from '../../lib/utils';

// TypeScript declaration for the global Leaflet object
declare const L: any;
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

interface MapaLeafletProps {
  sites: Site[];
  onSelect: (site: Site) => void;
  allCategories: string[];
  selectedCategories: string[];
  onCategoryChange: (category: string, checked: boolean) => void;
  onClearCategories: () => void;
}

const getCategoryIcon = (category: string) => {
  const emojiMap: { [key: string]: string } = {
    "Museo": "🏛️",
    "Museum": "🏛️",
    "Teatro": "🎭",
    "Theater": "🎭",
    "Espacio público": "🌳",
    "Public Space": "🌳",
    "Espacio de Arte": "🎨",
    "Art Space": "🎨",
    "Monumento": "🗿",
    "Monument": "🗿",
    "Centro Cultural": "🏛️",
    "Cultural Center": "🏛️",
    "Centro Cultural Comunitario": "🏘️",
    "Community Cultural Center": "🏘️",
    "Música en Vivo": "🎵",
    "Live Music": "🎵",
    "Escultura": "🗿",
    "Sculpture": "🗿",
    "Gastronomía": "🍽️",
    "Gastronomy": "🍽️",
    "Biblioteca": "📚",
    "Library": "📚",
    "Artesanías": "🏺",
    "Crafts": "🏺",
    "Taller Artesanal": "🛠️",
    "Artisanal Workshop": "🛠️",
    "Muralismo": "🖌️",
    "Muralism": "🖌️",
    "Parque Natural": "🏞️",
    "Natural Park": "🏞️",
    "Parque Natural/Cultural": "🏞️",
    "Natural/Cultural Park": "🏞️",
    "Librería": "📖",
    "Bookstore": "📖",
    "Teatro Experimental": "🎭",
    "Experimental Theater": "🎭",
    "Teatro Comunitario": "🎭",
    "Community Theater": "🎭",
    "Parque Temático": "🎡",
    "Theme Park": "🎡",
    "Zona Gastronómica": "🍴",
    "Gastronomic Zone": "🍴",
    "Universidad": "🎓",
    "University": "🎓",
    "Estadio": "🏟️",
    "Stadium": "🏟️",
    "Iglesia": "⛪",
    "Church": "⛪",
    "Escuela de Salsa": "💃",
    "Salsa School": "💃",
    "Espectáculo de Salsa": "💃",
    "Salsa Show": "💃",
    "Danza": "🩰",
    "Dance": "🩰",
    "Casa Museo": "🏡",
    "House Museum": "🏡",
    "Jardín Botánico": "🌸",
    "Botanical Garden": "🌸",
    "Música": "🎶",
    "Music": "🎶",
    "Hacienda Histórica": "🏰",
    "Historic Estate": "🏰",
    "Museo de Arte": "🖼️",
    "Art Museum": "🖼️",
    "Museo de Ciencias": "🔬",
    "Science Museum": "🔬",
    "Café Cultural": "☕",
    "Cultural Café": "☕",
    "Archivo Cultural": "🎞️",
    "Cultural Archive": "🎞️",
  };
  return emojiMap[category] || "📍";
};

const MapaLeaflet: React.FC<MapaLeafletProps> = ({ sites, onSelect, allCategories, selectedCategories, onCategoryChange, onClearCategories }) => {
  const { t, language } = useI18n();
  const mapDivRef = useRef<HTMLDivElement>(null);
<<<<<<< HEAD
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const userLocMarkerRef = useRef<any>(null); // Keeping any for complex Leaflet layer types if needed
  const [locating, setLocating] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  useEffect(() => {
    if (mapRef.current || !mapDivRef.current) return;

    const map = L.map(mapDivRef.current, { center: [3.4516, -76.532], zoom: 13, scrollWheelZoom: true, zoomControl: false });
=======
  const mapRef = useRef<any>(null); // L.Map
  const markersRef = useRef<any>(null); // L.LayerGroup
  const [locating, setLocating] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [isLeafletReady, setIsLeafletReady] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof L !== 'undefined') {
        setIsLeafletReady(true);
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isLeafletReady || mapRef.current || !mapDivRef.current) return;

    const map = L.map(mapDivRef.current, { center: [3.4516, -76.532], zoom: 13, scrollWheelZoom: true });
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 20,
    }).addTo(map);

    map.createPane('appPopupPane');
    const appPopupPane = map.getPane('appPopupPane');
    if (appPopupPane) {
<<<<<<< HEAD
      appPopupPane.style.zIndex = '800';
    }

    L.control.zoom({ position: 'bottomleft' }).addTo(map);
    L.control.scale({ metric: true, imperial: false, position: 'bottomright' }).addTo(map);
=======
      appPopupPane.style.zIndex = 400;
    }

    L.control.scale({ metric: true, imperial: false }).addTo(map);
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    setTimeout(() => map.invalidateSize(), 0);
    const onResize = () => map.invalidateSize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
<<<<<<< HEAD
  }, []);

  useEffect(() => {
    if (!mapRef.current || !markersRef.current) return;
=======
  }, [isLeafletReady]);

  useEffect(() => {
    if (!isLeafletReady || !mapRef.current || !markersRef.current) return;
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    const group = markersRef.current;
    group.clearLayers();

    const bounds = L.latLngBounds([]);
    sites.forEach((s) => {
      const siteName = getTranslated(s, 'nombre', language) as string;
      const siteType = getTranslated(s, 'tipo', language) as string;
      const emoji = getCategoryIcon(siteType);
      
      const icon = L.divIcon({
          html: `<span class="emoji-marker">${emoji}</span>`,
<<<<<<< HEAD
          className: '',
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32]
=======
          className: '', // Leaflet adds its own default, so we clear it
          iconSize: [32, 32],
          iconAnchor: [16, 32], // Point of the icon which will correspond to marker's location
          popupAnchor: [0, -32] // Point from which the popup should open relative to the iconAnchor
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      });

      const marker = L.marker([s.lat, s.lng], { icon });
      marker.addTo(group);

      const html = `
        <div class="min-w-44 text-card-foreground">
          <div class="font-medium leading-tight">${siteName}</div>
          <div class="text-xs text-muted-foreground">${siteType}</div>
          <div class="mt-2 flex items-center gap-2">
<<<<<<< HEAD
            <button data-siteid="${s.id}" class="px-2 py-1 rounded-lg border text-sm hover:bg-muted/60 text-card-foreground bg-primary text-primary-foreground font-medium w-full">${t('seeMore')}</button>
=======
            <button data-siteid="${s.id}" class="px-2 py-1 rounded-lg border text-sm hover:bg-muted/60 text-card-foreground">${t('seeMore')}</button>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
          </div>
        </div>`;
      marker.bindPopup(html, { pane: 'appPopupPane' });

      marker.on("popupopen", (e: any) => {
        const btn = e.popup.getElement().querySelector("button[data-siteid]");
        if (btn) {
          btn.addEventListener("click", () => {
            const site = sites.find((x) => x.id === s.id);
            if (site) onSelect(site);
          }, { once: true });
        }
      });
      bounds.extend([s.lat, s.lng]);
    });

    if (sites.length > 0 && bounds.isValid()) {
<<<<<<< HEAD
       if (!locating) {
         mapRef.current.fitBounds(bounds, { padding: [40, 40] });
       }
=======
      mapRef.current.fitBounds(bounds, { padding: [40, 40] });
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    } else if (sites.length === 0) {
      mapRef.current.setView([3.4516, -76.532], 13);
    }

<<<<<<< HEAD
  }, [sites, onSelect, language, t, locating]);

  const onLocate = async () => {
    if (!navigator.geolocation) {
=======
  }, [sites, onSelect, isLeafletReady, language, t]);

  const onLocate = async () => {
    if (!isLeafletReady || !navigator.geolocation) {
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      alert("La geolocalización no está soportada por tu navegador.");
      return;
    }

    setLocating(true);

    const handleLocationError = (error: GeolocationPositionError) => {
      setLocating(false);
<<<<<<< HEAD
      let message = "No se pudo obtener tu ubicación.";
      switch (error.code) {
        case error.PERMISSION_DENIED:
          message = "Permiso de ubicación denegado. Habilita la ubicación en tu navegador.";
          break;
        case error.POSITION_UNAVAILABLE:
          message = "La señal GPS es débil o no está disponible.";
          break;
        case error.TIMEOUT:
          message = "Tiempo de espera agotado.";
=======
      let message = "No se pudo obtener tu ubicación por un error desconocido.";
      switch (error.code) {
        case error.PERMISSION_DENIED:
          message = "Permiso de ubicación denegado. Por favor, revisa la configuración de tu navegador y sistema operativo.";
          break;
        case error.POSITION_UNAVAILABLE:
          message = "La información de ubicación no está disponible en este momento. Inténtalo de nuevo.";
          break;
        case error.TIMEOUT:
          message = "La solicitud de ubicación tardó demasiado. Inténtalo en un lugar con mejor señal.";
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
          break;
      }
      alert(message);
    };

    const handleLocationSuccess = (pos: GeolocationPosition) => {
      const { latitude, longitude, accuracy } = pos.coords;
<<<<<<< HEAD
      
      if (!mapRef.current) return;

      if (userLocMarkerRef.current) {
        mapRef.current.removeLayer(userLocMarkerRef.current);
      }

      mapRef.current.flyTo([latitude, longitude], 16, { duration: 1.5 });
      
      userLocMarkerRef.current = L.layerGroup([
          L.circle([latitude, longitude], {
            radius: accuracy,
            color: '#2563EB',
            fillColor: '#3B82F6',
            fillOpacity: 0.2,
            weight: 1
          }),
          L.circleMarker([latitude, longitude], {
            radius: 6,
            color: '#fff',
            fillColor: '#2563EB',
            fillOpacity: 1,
            weight: 2
          })
      ]).addTo(mapRef.current);

=======
      mapRef.current?.flyTo([latitude, longitude], 16, { duration: 1.5 });
      L.circle([latitude, longitude], {
        radius: accuracy,
        color: 'hsl(var(--primary))',
        fillColor: 'hsl(var(--primary))',
        fillOpacity: 0.1,
        weight: 1
      }).addTo(mapRef.current);
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      setLocating(false);
    };
    
    const geolocationOptions = {
        enableHighAccuracy: true,
<<<<<<< HEAD
        timeout: 20000,
        maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(handleLocationSuccess, handleLocationError, geolocationOptions);
  };
  
  const adjustToResults = () => {
    if (!mapRef.current || !markersRef.current) return;
    const layers = markersRef.current.getLayers();
    if (layers.length === 0) return;
    // Leaflet types are tricky with getLayers returning generic Layer[], so casting to any for getLatLng
=======
        timeout: 15000,
        maximumAge: 0
    };

    if (navigator.permissions) {
      try {
        const permissionStatus = await navigator.permissions.query({ name: 'geolocation' });
        if (permissionStatus.state === 'granted' || permissionStatus.state === 'prompt') {
          navigator.geolocation.getCurrentPosition(handleLocationSuccess, handleLocationError, geolocationOptions);
        } else { // state is 'denied'
          handleLocationError({ code: 1, message: 'Permission denied by Permissions API' } as GeolocationPositionError);
        }
      } catch (e) {
         navigator.geolocation.getCurrentPosition(handleLocationSuccess, handleLocationError, geolocationOptions);
      }
    } else {
      navigator.geolocation.getCurrentPosition(handleLocationSuccess, handleLocationError, geolocationOptions);
    }
  };
  
  const adjustToResults = () => {
    if (!isLeafletReady || !mapRef.current || !markersRef.current) return;
    const layers = markersRef.current.getLayers();
    if (layers.length === 0) return;
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    const b = L.latLngBounds(layers.map((l: any) => l.getLatLng()));
    if (b.isValid()) mapRef.current.fitBounds(b, { padding: [40, 40] });
  };
  
  return (
<<<<<<< HEAD
    <div className="relative h-[66vh] md:h-[72vh] rounded-b-xl overflow-hidden group">
        <div ref={mapDivRef} className="h-full w-full z-[1]" />
        
        <div className="absolute inset-0 z-[400] pointer-events-none p-3">
            <div className="absolute top-3 left-3 pointer-events-auto">
                <Badge variant="secondary" className="shadow-md bg-background/90 backdrop-blur border-none px-3 py-1.5 text-sm font-medium flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    <span className="hidden xs:inline">{t('mappedSites', { count: sites.length })}</span>
                    <span className="xs:hidden font-bold">{sites.length}</span>
                </Badge>
            </div>

            <div className="absolute top-3 right-3 flex flex-col items-end gap-2 pointer-events-auto">
                
                <Button 
                    onClick={onLocate} 
                    size="sm"
                    className={cn(
                        "shadow-md transition-all",
                        locating ? "bg-primary animate-pulse" : "bg-background/90 text-foreground hover:bg-background",
                        "h-10 w-10 p-0 md:h-9 md:w-auto md:px-3 rounded-full md:rounded-md"
                    )}
                    variant={locating ? 'default' : 'outline'}
                    aria-label={t('myLocation')}
                >
                    {locating ? <Loader2 className="h-5 w-5 md:h-4 md:w-4 animate-spin md:mr-2" /> : <Navigation className="h-5 w-5 md:h-4 md:w-4 md:mr-2" />}
                    <span className="hidden md:inline">{locating ? t('locating') : t('myLocation')}</span>
                </Button>
                
                <Button 
                    onClick={adjustToResults} 
                    size="sm" 
                    variant="outline"
                    className="bg-background/90 backdrop-blur shadow-md h-10 w-10 p-0 md:h-9 md:w-auto md:px-3 rounded-full md:rounded-md"
                    aria-label={t('adjustToResults')}
                >
                    <Scan className="h-5 w-5 md:hidden" />
                    <span className="hidden md:inline">{t('adjustToResults')}</span>
                </Button>

                <div className="relative">
                    <Button 
                        variant={selectedCategories.length > 0 ? "default" : "outline"}
                        size="sm"
                        className={cn(
                            "bg-background/90 backdrop-blur shadow-md h-10 w-10 p-0 md:h-9 md:w-auto md:px-3 rounded-full md:rounded-md"
                        )}
                        onClick={() => setShowFilterPanel(s => !s)}
                        aria-label={t('filter')}
                    >
                        <Filter className="h-5 w-5 md:h-4 md:w-4 md:mr-2" />
                        <span className="hidden md:inline">{t('filter')}</span>
                        {selectedCategories.length > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground md:static md:ml-1 md:bg-transparent md:text-inherit md:h-auto md:w-auto md:p-0 ring-2 ring-background md:ring-0">
                                {selectedCategories.length}
                            </span>
                        )}
                    </Button>
                    {showFilterPanel && (
                        <Card className="absolute top-full right-0 mt-2 w-64 shadow-xl border-input z-[1000] animate-in fade-in zoom-in-95 origin-top-right">
                            <CardHeader className="p-3 border-b flex-row items-center justify-between">
                                <CardTitle className="text-sm font-medium">{t('categories')}</CardTitle>
                                <Button variant="ghost" size="sm" className="p-0 h-auto text-xs text-muted-foreground hover:text-primary" onClick={() => { onClearCategories(); setShowFilterPanel(false); }} disabled={selectedCategories.length === 0}>{t('clear')}</Button>
                            </CardHeader>
                            <CardContent className="p-0">
                                <ScrollArea className="h-64">
                                    <div className="p-3 space-y-2">
                                        {allCategories.map(category => (
                                            <div key={category} className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    id={`cat-${category}`}
                                                    checked={selectedCategories.includes(category)}
                                                    onChange={(e) => onCategoryChange(category, e.target.checked)}
                                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary"
                                                />
                                                <label htmlFor={`cat-${category}`} className="text-sm text-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                                                    {category}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>

        {sites.length === 0 && (
            <div className="absolute inset-0 z-[300] grid place-items-center bg-background/70 text-sm backdrop-blur-[1px]">
                <div className="bg-background p-4 rounded-lg shadow-lg text-center">
                    <p>{t('noPlacesFound')}</p>
                    <Button variant="link" onClick={onClearCategories} className="mt-2">{t('clear')}</Button>
                </div>
=======
    <div className="relative h-[66vh] md:h-[72vh] rounded-b-xl overflow-hidden">
        <div ref={mapDivRef} className="h-full w-full z-[1]" />
        
        {isLeafletReady && (
            <div className="absolute inset-0 z-[400] pointer-events-none">
                <div className="absolute top-3 right-3 flex flex-col items-end gap-2 pointer-events-auto">
                    <button onClick={onLocate} className="bg-background/90 backdrop-blur px-3 py-1.5 rounded-lg border shadow text-sm">{locating ? t('locating') : t('myLocation')}</button>
                    <button onClick={adjustToResults} className="bg-background/90 backdrop-blur px-3 py-1.5 rounded-lg border shadow text-sm">{t('adjustToResults')}</button>

                    <div className="relative">
                        <Button variant="outline" className="bg-background/90 backdrop-blur shadow" onClick={() => setShowFilterPanel(s => !s)}>
                            <Filter className="h-4 w-4 mr-2" />
                            {t('filter')} {selectedCategories.length > 0 && `(${selectedCategories.length})`}
                        </Button>
                        {showFilterPanel && (
                            <Card className="absolute top-full right-0 mt-2 w-64 shadow-lg">
                                <CardHeader className="p-3 border-b flex-row items-center justify-between">
                                    <CardTitle className="text-base">{t('categories')}</CardTitle>
                                    <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => { onClearCategories(); setShowFilterPanel(false); }} disabled={selectedCategories.length === 0}>{t('clear')}</Button>
                                </CardHeader>
                                <CardContent className="p-0">
                                    <ScrollArea className="h-64">
                                        <div className="p-3 space-y-2">
                                            {allCategories.map(category => (
                                                <div key={category} className="flex items-center space-x-2">
                                                    <input
                                                        type="checkbox"
                                                        id={`cat-${category}`}
                                                        checked={selectedCategories.includes(category)}
                                                        onChange={(e) => onCategoryChange(category, e.target.checked)}
                                                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                                    />
                                                    <label htmlFor={`cat-${category}`} className="text-sm font-medium text-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                        {category}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </ScrollArea>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        )}

        {sites.length === 0 && (
            <div className="absolute inset-0 z-[300] grid place-items-center bg-background/70 text-sm">
            {t('noPlacesFound')}
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
            </div>
        )}
    </div>
  );
};

export default MapaLeaflet;