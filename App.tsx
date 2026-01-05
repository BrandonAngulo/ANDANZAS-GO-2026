import React, { useMemo, useState, useEffect, useRef } from "react";
<<<<<<< HEAD
import { Menu, Search, Route, User, Bell, Sparkles, Shield, AlertTriangle, Maximize2, Minimize2, Share2, Star, Phone } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./components/ui/dialog";
import { Sheet, SheetContent } from "./components/ui/sheet";
import { SITES, EVENTOS, RUTAS_TEMATICAS, NOTIFICACIONES, INSIGNIAS, NOTICIAS_FEED } from './constants';
import { Site, Evento, Ruta, Review, ActivePanelType, Notificacion, FeedItem } from './types';
=======
import { Menu, Search, MapPin, Star, Heart, Route, User, TrendingUp, Calendar, Info, HelpCircle, LogOut, Bell, Sparkles, Shield, AlertTriangle, Compass, Share2, MessageCircle, Plus, Wand2, X, Maximize2, Minimize2, Landmark, Award, ScrollText, Lightbulb, Filter, CheckCircle, Flag } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./components/ui/dialog";
import { Sheet, SheetContent } from "./components/ui/sheet";
import { SITES, EVENTOS, RUTAS_TEMATICAS, NOTIFICACIONES, INSIGNIAS, NOTICIAS_FEED } from './constants';
import { Site, Evento, Ruta, Review, ActivePanelType, Notificacion, Insignia, FeedItem } from './types';
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
import { cn, getTranslated } from './lib/utils';
import Sidebar from "./components/layout/Sidebar";
import MapaLeaflet from "./components/map/MapaLeaflet";
import ExplorarPanel from "./components/panels/ExplorarPanel";
import EventosPanel from "./components/panels/EventosPanel";
import TendenciasPanel from "./components/panels/TendenciasPanel";
import FavoritosPanel from "./components/panels/FavoritosPanel";
import ResenasPanel from "./components/panels/ResenasPanel";
import RutasPanel from "./components/panels/RutasPanel";
import PerfilPanel from "./components/panels/PerfilPanel";
import SobrePanel from "./components/panels/SobrePanel";
import SoportePanel from "./components/panels/SoportePanel";
import RightRail from "./components/layout/RightRail";
import FullView from "./components/views/FullView";
import BottomNav from "./components/layout/BottomNav";
import NotificationsPanel from "./components/layout/NotificationsPanel";
import InsigniasModal from "./components/panels/InsigniasModal";
import GuidedRouteModal from "./components/views/GuidedRouteModal";
import Logo from "./components/layout/Logo";
import AccessibilityMenu from "./components/layout/AccessibilityMenu";
import { useI18n } from "./i18n";
import NoticiasPanel from "./components/panels/NoticiasPanel";
<<<<<<< HEAD
import ConfiguracionPanel from "./components/panels/ConfiguracionPanel";
import { storage } from './lib/storage';
import { useAuth } from './contexts/AuthContext';

// Funciones de ayuda para enrutamiento simple (Hash Routing)
=======


// Helper functions for hash-based routing
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
const parseHash = () => {
  const h = (window.location.hash || "").replace(/^#/, "");
  const parts = h.split("/").filter(Boolean);
  if (parts.length === 2) {
    const [type, id] = parts;
    if (["site", "event", "route"].includes(type)) return { type, id };
  }
  return { type: null, id: null };
};

const pushHash = (route: { type: string; id: string } | null) => {
  if (!route || !route.type || !route.id) return;
  const next = `#/${route.type}/${route.id}`;
  if (window.location.hash !== next) {
    window.location.hash = next;
  }
};

const clearHash = () => {
  if (window.location.hash) {
    history.back();
    setTimeout(() => {
      if (window.location.hash) window.location.hash = "";
    }, 50);
  }
};

const defaultAccessibilitySettings = {
    fontSize: 1,
    lineHeight: 1,
    highContrast: false,
    grayscale: false,
};

<<<<<<< HEAD
=======
// Moved helper functions outside the component to prevent recreation on every render
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
const getSiteById = (id: string): Site | undefined => SITES.find((s) => s.id === id);
const getEventById = (id: string): Evento | undefined => EVENTOS.find((e) => e.id === id);

export default function App() {
  const { language, t } = useI18n();
<<<<<<< HEAD
  const { isAuthenticated } = useAuth();
=======
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  
  const [openMenu, setOpenMenu] = useState(false);
  const [activePanel, setActivePanel] = useState<ActivePanelType>("mapa");
  const [query, setQuery] = useState("");
<<<<<<< HEAD
  
  // Estado de Datos (Persistencia)
  const [favIds, setFavIds] = useState<string[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rutas, setRutas] = useState<Ruta[]>([]);
  const [earnedInsignias, setEarnedInsignias] = useState<string[]>([]);
  const [routesInProgress, setRoutesInProgress] = useState<string[]>([]);
  const [routesCompleted, setRoutesCompleted] = useState<string[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(storage.getTheme());

  // Cargar datos al inicio
  useEffect(() => {
    setFavIds(storage.getFavorites());
    setReviews(storage.getReviews());
    setRutas(storage.getRoutes());
    setEarnedInsignias(storage.getInsignias());
    setRoutesInProgress(storage.getRoutesProgress());
    setRoutesCompleted(storage.getRoutesCompleted());
  }, []);

  // Guardar datos al cambiar
  useEffect(() => { storage.setFavorites(favIds); }, [favIds]);
  useEffect(() => { storage.setReviews(reviews); }, [reviews]);
  useEffect(() => { storage.setRoutes(rutas); }, [rutas]);
  useEffect(() => { storage.setInsignias(earnedInsignias); }, [earnedInsignias]);
  useEffect(() => { storage.setRoutesProgress(routesInProgress); }, [routesInProgress]);
  useEffect(() => { storage.setRoutesCompleted(routesCompleted); }, [routesCompleted]);
  
  // Aplicar Tema
  useEffect(() => {
      const root = window.document.documentElement;
      const applyTheme = (t: 'light' | 'dark') => {
          if (t === 'dark') {
              root.classList.add('dark');
          } else {
              root.classList.remove('dark');
          }
      };

      if (theme === 'system') {
          const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          applyTheme(systemTheme);
      } else {
          applyTheme(theme);
      }
      storage.setTheme(theme);
  }, [theme]);

  const [newRoutePoints, setNewRoutePoints] = useState<Site[]>([]);
  const [showSOS, setShowSOS] = useState(false);
=======
  const [favIds, setFavIds] = useState(["s1", "s9"]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rutas, setRutas] = useState<Ruta[]>([]); // User-created routes
  const [newRoutePoints, setNewRoutePoints] = useState<Site[]>([]);
  const [showSOS, setShowSOS] = useState(false);
  
  // Accessibility State
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  const [accessibilitySettings, setAccessibilitySettings] = useState(defaultAccessibilitySettings);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const accessibilityMenuRef = useRef<HTMLDivElement>(null);

<<<<<<< HEAD
  const [aiTips, setAiTips] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
=======
  const [aiTips] = useState(true);
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  const [focusMode, setFocusMode] = useState(true);
  const [aiSheetOpen, setAiSheetOpen] = useState(false);
  const [fullView, setFullView] = useState<{ type: string; data: any } | null>(null);
  const [showPrivacyBanner, setShowPrivacyBanner] = useState(true);
  
<<<<<<< HEAD
  const [notifications, setNotifications] = useState<Notificacion[]>(NOTIFICACIONES);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const [showInsigniasModal, setShowInsigniasModal] = useState(false);
  const [activeGuidedRoute, setActiveGuidedRoute] = useState<Ruta | null>(null);
  const [currentRouteStep, setCurrentRouteStep] = useState(0);
=======
  // Notifications state
  const [notifications, setNotifications] = useState<Notificacion[]>(NOTIFICACIONES);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  
  // Gamification State
  const [earnedInsignias, setEarnedInsignias] = useState<string[]>([]);
  const [showInsigniasModal, setShowInsigniasModal] = useState(false);
  const [routesInProgress, setRoutesInProgress] = useState<string[]>([]);
  const [routesCompleted, setRoutesCompleted] = useState<string[]>([]);
  
  // Guided Route State
  const [activeGuidedRoute, setActiveGuidedRoute] = useState<Ruta | null>(null);
  const [currentRouteStep, setCurrentRouteStep] = useState(0);

  // Category filtering state
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const allCategories = useMemo(() => {
    const categories = new Set(SITES.map(s => getTranslated(s, 'tipo', language) as string));
    return Array.from(categories).sort();
  }, [language]);

  const addNotification = (notif: Omit<Notificacion, 'id' | 'fecha'>) => {
    setNotifications(prev => [{ ...notif, id: `n_${Date.now()}`, fecha: new Date().toISOString() }, ...prev]);
  };

<<<<<<< HEAD
  // Lógica de Gamificación (Insignias)
=======
  // Gamification Logic
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  useEffect(() => {
    const newInsignias = new Set(earnedInsignias);
    let insigniaEarned = false;

    const checkAndAddInsignia = (id: string) => {
      if (!newInsignias.has(id)) {
        newInsignias.add(id);
        const insigniaData = INSIGNIAS.find(i => i.id === id);
        if(insigniaData) {
            addNotification({
                titulo: getTranslated(insigniaData, 'nombre', 'es') as string,
                titulo_en: getTranslated(insigniaData, 'nombre', 'en') as string,
<<<<<<< HEAD
                descripcion: `Has ganado la insignia: "${getTranslated(insigniaData, 'nombre', 'es')}"`,
                descripcion_en: `You've earned the badge: "${getTranslated(insigniaData, 'nombre', 'en')}"`,
                leida: false,
                icono: Star as any,
=======
                descripcion: `Has ganado la insignia: "${getTranslated(insigniaData, 'nombre', 'es')}". ¡Felicitaciones!`,
                descripcion_en: `You've earned the badge: "${getTranslated(insigniaData, 'nombre', 'en')}". Congratulations!`,
                leida: false,
                icono: Star,
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
            });
        }
        insigniaEarned = true;
      }
    };
    
<<<<<<< HEAD
    if (favIds.length >= 1) checkAndAddInsignia('insignia-fav-1');
    if (reviews.length >= 1) checkAndAddInsignia('insignia-review-1');
    if (rutas.length >= 1) checkAndAddInsignia('insignia-route-1');
=======
    // Check favorite-based insignias
    if (favIds.length >= 1) checkAndAddInsignia('insignia-fav-1');
    if (favIds.length >= 5) checkAndAddInsignia('insignia-fav-2');
    if (favIds.length >= 10) checkAndAddInsignia('insignia-fav-3');

    // Check review-based insignias
    if (reviews.length >= 1) checkAndAddInsignia('insignia-review-1');
    if (reviews.length >= 3) checkAndAddInsignia('insignia-review-2');

    // Check route-based insignias
    if (rutas.length >= 1) checkAndAddInsignia('insignia-route-1');
    if (rutas.length >= 3) checkAndAddInsignia('insignia-route-2');
    
    // Check route progress insignias
    if(routesInProgress.length > 0 || routesCompleted.length > 0) checkAndAddInsignia('insignia-route-start');
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    if(routesCompleted.length > 0) checkAndAddInsignia('insignia-route-complete');

    if (insigniaEarned) {
      setEarnedInsignias(Array.from(newInsignias));
    }
<<<<<<< HEAD
  }, [favIds.length, reviews.length, rutas.length, routesCompleted.length, earnedInsignias, language]);
=======
  }, [favIds.length, reviews.length, rutas.length, routesInProgress.length, routesCompleted.length, earnedInsignias, language]);

>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories(prev => {
      const newSet = new Set(prev);
<<<<<<< HEAD
      if (checked) newSet.add(category); else newSet.delete(category);
=======
      if (checked) {
        newSet.add(category);
      } else {
        newSet.delete(category);
      }
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      return Array.from(newSet);
    });
  };

<<<<<<< HEAD
  const clearCategories = () => setSelectedCategories([]);
  const unreadCount = notifications.filter(n => !n.leida).length;
  const markAsRead = (id: string) => setNotifications(notifications.map(n => n.id === id ? { ...n, leida: true } : n));
  const markAllAsRead = () => setNotifications(notifications.map(n => ({...n, leida: true })));

  // Cerrar menús al hacer click fuera
=======
  const clearCategories = () => {
    setSelectedCategories([]);
  };

  const unreadCount = notifications.filter(n => !n.leida).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, leida: true } : n));
  };
  
  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({...n, leida: true })));
  };

  // Close popovers when clicking outside
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        const bellButton = document.getElementById('notifications-bell');
<<<<<<< HEAD
        if (bellButton && !bellButton.contains(event.target as Node)) setShowNotifications(false);
      }
      if (accessibilityMenuRef.current && !accessibilityMenuRef.current.contains(event.target as Node)) {
        const accessibilityButton = document.getElementById('accessibility-button');
        if (accessibilityButton && !accessibilityButton.contains(event.target as Node)) setShowAccessibilityMenu(false);
=======
        if (bellButton && !bellButton.contains(event.target as Node)) {
           setShowNotifications(false);
        }
      }
      if (accessibilityMenuRef.current && !accessibilityMenuRef.current.contains(event.target as Node)) {
        const accessibilityButton = document.getElementById('accessibility-button');
        if (accessibilityButton && !accessibilityButton.contains(event.target as Node)) {
          setShowAccessibilityMenu(false);
        }
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

<<<<<<< HEAD
  const handleShowSOS = (open: boolean) => {
    if (open) { setAiSheetOpen(false); setShowNotifications(false); setShowAccessibilityMenu(false); }
    setShowSOS(open);
  };

  const generateAiRecommendations = async () => {
    alert("La función de IA estará disponible próximamente.");
  };

  const handleShowAiSheet = (open: boolean) => {
   if(open) alert("Asistente IA: Próximamente");
  };
  
  const handleShowNotifications = (open: boolean) => {
    if (open) { setShowSOS(false); setAiSheetOpen(false); setShowAccessibilityMenu(false); }
=======
  // Close popovers when full view opens
  useEffect(() => {
    if (fullView) {
      setShowNotifications(false);
      setShowAccessibilityMenu(false);
    }
  }, [fullView]);

  // Ensure only one modal is open at a time
  const handleShowSOS = (open: boolean) => {
    if (open) {
      setAiSheetOpen(false);
      setShowNotifications(false);
      setShowAccessibilityMenu(false);
    }
    setShowSOS(open);
  };

  const handleShowAiSheet = (open: boolean) => {
    if (open) {
      setShowSOS(false);
      setShowNotifications(false);
      setShowAccessibilityMenu(false);
    }
    setAiSheetOpen(open);
  };
  
  const handleShowNotifications = (open: boolean) => {
    if (open) {
        setShowSOS(false);
        setAiSheetOpen(false);
        setShowAccessibilityMenu(false);
    }
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    setShowNotifications(open);
  }

  const handleShowAccessibilityMenu = (open: boolean) => {
<<<<<<< HEAD
      if (open) { setShowSOS(false); setAiSheetOpen(false); setShowNotifications(false); }
=======
      if (open) {
          setShowSOS(false);
          setAiSheetOpen(false);
          setShowNotifications(false);
      }
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      setShowAccessibilityMenu(open);
  }
  
  const handleShare = async () => {
    if (navigator.share) {
<<<<<<< HEAD
        try { await navigator.share({ title: 'Andanzas GO', text: t('shareText'), url: window.location.origin }); } 
        catch (error) { console.error('Error sharing:', error); }
    } else { alert(t('shareNotSupported')); }
  };

=======
        try {
            await navigator.share({
                title: 'Andanzas GO',
                text: t('shareText'),
                url: window.location.origin,
            });
        } catch (error) {
            console.error('Error sharing:', error);
        }
    } else {
        alert(t('shareNotSupported'));
    }
  };


>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  const allRutas = useMemo(() => [...RUTAS_TEMATICAS, ...rutas], [rutas]);

  const results = useMemo(() => {
    const queryFiltered = !query
      ? SITES
<<<<<<< HEAD
      : SITES.filter((s) => `${getTranslated(s, 'nombre', language)} ${getTranslated(s, 'tipo', language)}`.toLowerCase().includes(query.trim().toLowerCase()));
    
    if (selectedCategories.length === 0) return queryFiltered;
    return queryFiltered.filter(s => selectedCategories.includes(getTranslated(s, 'tipo', language) as string));
  }, [query, selectedCategories, language]);

  const tendencias = useMemo(() => [...SITES].sort((a, b) => b.visitas + b.rating * 100 - (a.visitas + a.rating * 100)).slice(0, 10), []);

  const newsFeed = useMemo(() => {
    const staticNews: FeedItem[] = NOTICIAS_FEED;
    const reviewNews: FeedItem[] = reviews.map(r => ({ id: r.id, type: 'reseña_usuario' as const, fecha: r.createdAt, review: r }));
    return [...staticNews, ...reviewNews].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  }, [reviews]);

  const isFav = (id: string) => favIds.includes(id);
  const toggleFav = (id: string) => setFavIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const addReview = (siteId: string, text: string, rating: number, fotos: File[]) => {
    const r: Review = { id: `rev_${Date.now()}`, siteId, text: text?.slice(0, 600), rating, fotos: (fotos || []).slice(0, 3), createdAt: new Date().toISOString() };
=======
      : SITES.filter((s) =>
          `${getTranslated(s, 'nombre', language)} ${getTranslated(s, 'tipo', language)}`.toLowerCase().includes(query.trim().toLowerCase())
        );
    
    if (selectedCategories.length === 0) {
        return queryFiltered;
    }

    return queryFiltered.filter(s => selectedCategories.includes(getTranslated(s, 'tipo', language) as string));
  }, [query, selectedCategories, language]);

  const tendencias = useMemo(() => {
    return [...SITES]
      .sort((a, b) => b.visitas + b.rating * 100 - (a.visitas + a.rating * 100))
      .slice(0, 10);
  }, []);

  const newsFeed = useMemo(() => {
    const staticNews: FeedItem[] = NOTICIAS_FEED;
    const reviewNews: FeedItem[] = reviews.map(r => ({
      id: r.id,
      type: 'reseña_usuario' as const,
      fecha: r.createdAt,
      review: r,
    }));
    return [...staticNews, ...reviewNews].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  }, [reviews]);


  const isFav = (id: string) => favIds.includes(id);
  const toggleFav = (id: string) =>
    setFavIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const addReview = (siteId: string, text: string, rating: number, fotos: File[]) => {
    const r: Review = {
      id: `rev_${Date.now()}`,
      siteId,
      text: text?.slice(0, 600),
      rating,
      fotos: (fotos || []).slice(0, 3),
      createdAt: new Date().toISOString(),
    };
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    setReviews((prev) => [r, ...prev]);
  };

  const startNewRoute = () => {
<<<<<<< HEAD
    if (!isAuthenticated) { alert("Debes iniciar sesión para crear rutas."); setActivePanel("perfil"); return; }
    setNewRoutePoints([]); setActivePanel("rutas");
  };

  const saveNewRoute = (name: string, description: string) => {
    if (!isAuthenticated || !name || newRoutePoints.length === 0) return;
=======
    setNewRoutePoints([]);
    setActivePanel("rutas");
  };

  const saveNewRoute = (name: string, description: string) => {
    if (!name || newRoutePoints.length === 0) return;
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    const ruta: Ruta = {
      id: `r_${Date.now()}`,
      nombre: name,
      puntos: newRoutePoints.map((p) => p.id),
      duracionMin: newRoutePoints.length * 20,
<<<<<<< HEAD
      descripcion: description || `Ruta personalizada con ${newRoutePoints.length} puntos.`,
      justificaciones: newRoutePoints.map(p => `Punto añadido: ${p.nombre}.`),
=======
      descripcion: description || `Una ruta personalizada con ${newRoutePoints.length} punto(s) de interés.`,
      justificaciones: newRoutePoints.map(p => `Punto de interés añadido: ${p.nombre}.`),
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      publico: false,
    };
    setRutas((r) => [ruta, ...r]);
    setNewRoutePoints([]);
  };

  const updateRouteDetails = (id: string, newName: string, newDescription: string) => {
<<<<<<< HEAD
    setRutas(prevRutas => prevRutas.map(ruta => ruta.id === id ? { ...ruta, nombre: newName, descripcion: newDescription } : ruta));
  };

  const toggleRutaPrivacy = (id: string) => setRutas(rutas.map(ruta => ruta.id === id ? { ...ruta, publico: !ruta.publico } : ruta));
  const deleteRoute = (id: string) => setRutas(prev => prev.filter(r => r.id !== id));
  
  const startRoute = (route: Ruta) => {
    if (!isAuthenticated) { alert("Inicia sesión para comenzar esta ruta."); setActivePanel("perfil"); return; }
    if(routesCompleted.includes(route.id)) return;
    setRoutesInProgress(prev => [...new Set([...prev, route.id])]);
    setActiveGuidedRoute(route);
    setCurrentRouteStep(0);
=======
    setRutas(prevRutas => 
        prevRutas.map(ruta => 
            ruta.id === id 
                ? { ...ruta, nombre: newName, descripcion: newDescription } 
                : ruta
        )
    );
  };

  const toggleRutaPrivacy = (id: string) => {
    setRutas(rutas.map(ruta => ruta.id === id ? { ...ruta, publico: !ruta.publico } : ruta));
  };
  
  const deleteRoute = (id: string) => {
    setRutas(prev => prev.filter(r => r.id !== id));
  };
  
  const startRoute = (route: Ruta) => {
    if(routesCompleted.includes(route.id)) return; // Don't restart completed routes for now
    setRoutesInProgress(prev => [...new Set([...prev, route.id])]);
    setActiveGuidedRoute(route);
    setCurrentRouteStep(0);
    
    const isFirstTimeStartingAnyRoute = routesInProgress.length === 0 && routesCompleted.length === 0;
    if (isFirstTimeStartingAnyRoute) {
        addNotification({
            titulo: '¡Ruta Iniciada!',
            titulo_en: 'Route Started!',
            descripcion: `Has comenzado tu primera andanza. ¡Disfruta el recorrido!`,
            descripcion_en: 'You have started your first journey. Enjoy the tour!',
            leida: false,
            icono: Flag,
        });
    }
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  };

  const completeRoute = (id: string) => {
    setRoutesInProgress(prev => prev.filter(rId => rId !== id));
    setRoutesCompleted(prev => [...new Set([...prev, id])]);
    setActiveGuidedRoute(null);
     addNotification({
        titulo: '¡Ruta Completada!',
        titulo_en: 'Route Completed!',
        descripcion: `¡Felicitaciones! Has completado una andanza.`,
        descripcion_en: 'Congratulations! You have completed a journey.',
        leida: false,
<<<<<<< HEAD
        icono: Route as any,
    });
  };

  const handleNextStep = () => { if (activeGuidedRoute && currentRouteStep < activeGuidedRoute.puntos.length - 1) setCurrentRouteStep(prev => prev + 1); };
  const handlePrevStep = () => { if (currentRouteStep > 0) setCurrentRouteStep(prev => prev - 1); };
  const handleCloseGuidedRoute = () => setActiveGuidedRoute(null);
=======
        icono: CheckCircle,
    });
  };

  const handleNextStep = () => {
    if (activeGuidedRoute && currentRouteStep < activeGuidedRoute.puntos.length - 1) {
      setCurrentRouteStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentRouteStep > 0) {
      setCurrentRouteStep(prev => prev + 1);
    }
  };

  const handleCloseGuidedRoute = () => {
    setActiveGuidedRoute(null);
  };

>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

  const panelTitle = t(`panelTitles.${activePanel}`);

  useEffect(() => {
    const syncFromHash = () => {
      const r = parseHash();
      const currentViewId = fullView?.data?.id;
<<<<<<< HEAD
      if (r.id === currentViewId && r.type === fullView?.type) return;
      if (!r.type || !r.id) { if (fullView !== null) setFullView(null); return; }
=======

      // Prevent state update if view is already correct
      if (r.id === currentViewId && r.type === fullView?.type) return;

      if (!r.type || !r.id) {
        if (fullView !== null) setFullView(null);
        return;
      }
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      if (r.type === "site") setFullView({ type: "site", data: getSiteById(r.id) });
      if (r.type === "event") setFullView({ type: "event", data: getEventById(r.id) });
      if (r.type === "route") setFullView({ type: "route", data: allRutas.find(route => route.id === r.id) });
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [allRutas, fullView]);
  
<<<<<<< HEAD
=======
  // Apply accessibility settings to the document
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-size-multiplier', String(accessibilitySettings.fontSize));
    root.style.setProperty('--line-height-multiplier', String(accessibilitySettings.lineHeight));
    root.dataset.highContrast = String(accessibilitySettings.highContrast);
    root.dataset.grayscale = String(accessibilitySettings.grayscale);
    root.lang = language;
  }, [accessibilitySettings, language]);

<<<<<<< HEAD
=======

>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  const openSite = (s: Site) => pushHash({ type: "site", id: s.id });
  const openEvent = (e: Evento) => pushHash({ type: "event", id: e.id });
  const openRoute = (r: Ruta) => pushHash({ type: "route", id: r.id });
  const closeFull = () => clearHash();

<<<<<<< HEAD
  const goToPlaceInMap = (placeName: string) => { setActivePanel("mapa"); setQuery(placeName); closeFull(); };
  const gridClass = focusMode ? "grid grid-cols-1" : "grid grid-cols-1 md:grid-cols-[260px_1fr_320px]";

  const RightRailWrapper = () => (
      <div className="sticky top-[70px] space-y-4">
        <RightRail aiTips={false} onOpenSite={openSite} />
      </div>
  );

  return (
    <div className="min-h-screen w-full bg-muted/20">
      <header className="sticky top-0 z-[1000] backdrop-blur-xl bg-background/80 border-b shadow-sm support-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
          <Button variant="ghost" size="icon" className={!focusMode ? "md:hidden" : ""} aria-label={t('openMenu')} onClick={() => setOpenMenu(true)}><Menu className="h-5 w-5" /></Button>
          <div className="flex items-center gap-2 mr-2"><Logo /></div>
          <div className="hidden md:flex items-center gap-1 bg-muted/50 p-1 rounded-full border border-black/5 dark:border-white/5">
            <Button size="sm" className="rounded-full px-4" variant={activePanel === "mapa" ? "default" : "ghost"} onClick={() => setActivePanel("mapa")}>{t('nav.map')}</Button>
            <Button size="sm" className="rounded-full px-4" variant={activePanel === "explorar" ? "default" : "ghost"} onClick={() => setActivePanel("explorar")}>{t('nav.explore')}</Button>
            <Button size="sm" className="rounded-full px-4" variant={activePanel === "rutas" ? "default" : "ghost"} onClick={() => setActivePanel("rutas")}>{t('nav.routes')}</Button>
            <Button size="sm" className="rounded-full px-4" variant={activePanel === "noticias" ? "default" : "ghost"} onClick={() => setActivePanel("noticias")}>{t('nav.news')}</Button>
          </div>
          <div className="flex-1" />
          <div className="hidden md:flex items-center gap-2 w-[300px] lg:w-[360px]">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input aria-label="Buscar lugares" placeholder={t('searchPlaceholder')} className="pl-9 rounded-full bg-muted/50 border-transparent focus:bg-background focus:border-primary/50 transition-all shadow-none" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
             <div className="relative" ref={notificationsRef}>
                <Button id="notifications-bell" variant="ghost" size="icon" className="rounded-full hover:bg-muted" aria-label={t('notifications.title')} onClick={() => handleShowNotifications(!showNotifications)}>
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && <div className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-orange-500 border border-background"/>}
                </Button>
                {showNotifications && <NotificationsPanel notifications={notifications} onMarkAsRead={markAsRead} onMarkAllAsRead={markAllAsRead} />}
             </div>
            <div className="relative" ref={accessibilityMenuRef}>
                <Button id="accessibility-button" variant="ghost" size="icon" className="rounded-full" onClick={() => handleShowAccessibilityMenu(!showAccessibilityMenu)}><Shield className="h-5 w-5" /></Button>
                {showAccessibilityMenu && <AccessibilityMenu settings={accessibilitySettings} onSettingsChange={setAccessibilitySettings} onReset={() => setAccessibilitySettings(defaultAccessibilitySettings)} />}
            </div>
            <Button variant={focusMode ? "default" : "outline"} size="icon" className="ml-1 rounded-full shadow-sm" aria-label={focusMode ? t('focusModeOff') : t('focusModeOn')} onClick={() => setFocusMode((v) => !v)}>
              {focusMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
=======
  const goToPlaceInMap = (placeName: string) => {
    setActivePanel("mapa");
    setQuery(placeName);
    closeFull();
  };

  const gridClass = focusMode
    ? "grid grid-cols-1"
    : "grid grid-cols-1 md:grid-cols-[260px_1fr_320px]";

  return (
    <div className={cn("min-h-screen w-full")}>
      <header className="sticky top-0 z-[1000] backdrop-blur bg-background/70 border-b">
        <div className="mx-auto max-w-7xl px-3 py-2 flex items-center gap-2">
          <Button variant="ghost" size="icon" className={!focusMode ? "md:hidden" : ""} aria-label={t('openMenu')} onClick={() => setOpenMenu(true)}>
            <Menu />
          </Button>
          <div className="flex items-center gap-2">
            <Logo />
          </div>
          <div className="hidden md:flex items-center gap-1 rounded-lg bg-muted p-0.5 ml-2">
            <Button size="sm" variant={activePanel === "mapa" ? "default" : "ghost"} onClick={() => setActivePanel("mapa")}>{t('nav.map')}</Button>
            <Button size="sm" variant={activePanel === "explorar" ? "default" : "ghost"} onClick={() => setActivePanel("explorar")}>{t('nav.explore')}</Button>
            <Button size="sm" variant={activePanel === "rutas" ? "default" : "ghost"} onClick={() => setActivePanel("rutas")}>{t('nav.routes')}</Button>
            <Button size="sm" variant={activePanel === "noticias" ? "default" : "ghost"} onClick={() => setActivePanel("noticias")}>{t('nav.news')}</Button>
          </div>
          <div className="flex-1" />
          <div className="hidden md:flex items-center gap-2 w-[360px]">
            <div className="relative w-full">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input aria-label="Buscar lugares" placeholder={t('searchPlaceholder')} className="pl-8" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
          <div className="flex items-center gap-1">
             <div className="relative" ref={notificationsRef}>
                <Button id="notifications-bell" variant="ghost" size="icon" aria-label={t('notifications.title')} onClick={() => handleShowNotifications(!showNotifications)}>
                    <Bell />
                    {unreadCount > 0 && <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"/>}
                </Button>
                {showNotifications && <NotificationsPanel notifications={notifications} onMarkAsRead={markAsRead} onMarkAllAsRead={markAllAsRead} />}
             </div>
            <Button variant="outline" size="sm" className="gap-1" onClick={() => handleShowAiSheet(true)}><Sparkles className="h-4 w-4" /> {t('ai')}</Button>
            <div className="relative" ref={accessibilityMenuRef}>
                <Button id="accessibility-button" variant="outline" size="sm" onClick={() => handleShowAccessibilityMenu(!showAccessibilityMenu)}>
                    <Shield className="h-4 w-4 mr-1" /> {t('accessibility')}
                </Button>
                {showAccessibilityMenu && <AccessibilityMenu settings={accessibilitySettings} onSettingsChange={setAccessibilitySettings} onReset={() => setAccessibilitySettings(defaultAccessibilitySettings)} />}
            </div>
            <Button variant={focusMode ? "default" : "outline"} size="icon" className="ml-1" aria-label={focusMode ? t('focusModeOff') : t('focusModeOn')} onClick={() => setFocusMode((v) => !v)}>
              {focusMode ? <Minimize2 /> : <Maximize2 />}
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
            </Button>
          </div>
        </div>
      </header>

<<<<<<< HEAD
      <main className={cn("mx-auto max-w-7xl px-4 py-6", gridClass, "gap-6")}>
        {!focusMode && <aside className="hidden md:block sticky top-[70px] h-[calc(100vh-100px)]"><Sidebar onNavigate={(k) => setActivePanel(k as ActivePanelType)} onClose={() => {}} /></aside>}
        <section className="relative min-h-[60vh] flex flex-col">
          <Card className="h-full border-none shadow-medium ring-1 ring-black/5 dark:ring-white/10 flex flex-col overflow-hidden bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b px-6 py-4 bg-muted/30">
              <CardTitle className="text-xl flex items-center gap-2 text-foreground/80">{panelTitle}</CardTitle>
              {activePanel === "mapa" && <Button variant="default" size="sm" onClick={startNewRoute} className="rounded-full shadow-lg shadow-primary/20"><Route className="h-4 w-4 mr-1" /> {t('createRoute')}</Button>}
            </CardHeader>
            <CardContent className="p-0 flex-1 relative">
              {activePanel === 'mapa' && <MapaLeaflet sites={results} onSelect={openSite} allCategories={allCategories} selectedCategories={selectedCategories} onCategoryChange={handleCategoryChange} onClearCategories={clearCategories} />}
=======
      <main className={cn("mx-auto max-w-7xl px-3 py-3", gridClass, "gap-3")}>
        {!focusMode && <aside className="hidden md:block"><Sidebar onNavigate={(k) => setActivePanel(k as ActivePanelType)} onClose={() => {}} /></aside>}
        <section className="relative min-h-[60vh]">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">{panelTitle}</CardTitle>
              {activePanel === "mapa" && <Button variant="outline" size="sm" onClick={startNewRoute}><Route className="h-4 w-4 mr-1" /> {t('createRoute')}</Button>}
            </CardHeader>
            <CardContent className="p-0">
              {activePanel === 'mapa' && (
                <MapaLeaflet 
                    sites={results} 
                    onSelect={openSite}
                    allCategories={allCategories}
                    selectedCategories={selectedCategories}
                    onCategoryChange={handleCategoryChange}
                    onClearCategories={clearCategories}
                />
              )}
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
              {activePanel === 'explorar' && <ExplorarPanel onOpenSite={openSite} onOpenEvent={openEvent} />}
              {activePanel === 'eventos' && <EventosPanel onOpenEvent={openEvent} />}
              {activePanel === 'tendencias' && <TendenciasPanel items={tendencias} onOpenSite={openSite} />}
              {activePanel === 'favoritos' && <FavoritosPanel ids={favIds} onOpen={(id) => openSite(getSiteById(id)!)} onToggleFav={toggleFav} />}
              {activePanel === 'reseñas' && <ResenasPanel reviews={reviews} />}
              {activePanel === 'rutas' && <RutasPanel rutas={rutas} newPoints={newRoutePoints} onAddPoint={(p) => setNewRoutePoints((prev) => (prev.find((x) => x.id === p.id) ? prev : [...prev, p]))} onRemovePoint={(id) => setNewRoutePoints((prev) => prev.filter((x) => x.id !== id))} onSave={saveNewRoute} onOpenDetail={openRoute} onTogglePrivacy={toggleRutaPrivacy} onDelete={deleteRoute} onUpdateDetails={updateRouteDetails} onStartRoute={startRoute} onCompleteRoute={completeRoute} routesInProgress={routesInProgress} routesCompleted={routesCompleted} />}
              {activePanel === 'perfil' && <PerfilPanel favCount={favIds.length} reviewsCount={reviews.length} rutasCount={rutas.length} insigniasCount={earnedInsignias.length} onOpenInsigniasModal={() => setShowInsigniasModal(true)} routesInProgressCount={routesInProgress.length} routesCompletedCount={routesCompleted.length} />}
<<<<<<< HEAD
              {activePanel === 'configuracion' && <ConfiguracionPanel theme={theme} setTheme={setTheme} />}
=======
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
              {activePanel === 'sobre' && <SobrePanel />}
              {activePanel === 'soporte' && <SoportePanel />}
              {activePanel === 'noticias' && <NoticiasPanel feed={newsFeed} onOpenSite={openSite} />}
            </CardContent>
          </Card>
        </section>
<<<<<<< HEAD
        {!focusMode && <aside className="hidden md:block"><RightRailWrapper /></aside>}
=======
        {!focusMode && <aside className="hidden md:block"><RightRail aiTips={aiTips} onOpenSite={openSite} /></aside>}
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
      </main>

      <BottomNav activePanel={activePanel} setActivePanel={setActivePanel} />
      
<<<<<<< HEAD
      <div className="fixed bottom-24 md:bottom-8 right-6 flex flex-col-reverse items-end gap-3 z-[500]">
          <Button variant="destructive" size="icon" className="rounded-full shadow-lg shadow-destructive/40 h-14 w-14 hover:scale-105 transition-transform" aria-label={t('sos.title')} onClick={() => handleShowSOS(true)}><AlertTriangle className="h-6 w-6"/></Button>
          <Button variant="secondary" size="icon" className="rounded-full shadow-lg h-12 w-12 hover:scale-105 transition-transform" aria-label={t('share')} onClick={handleShare}><Share2 className="h-5 w-5"/></Button>
      </div>
      
      <Sheet open={aiSheetOpen} onOpenChange={handleShowAiSheet} side="right">
        <SheetContent className="w-[360px] p-6 overflow-y-auto border-l border-border/50">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary"><Sparkles className="fill-primary/20"/> Asistente IA</h2>
             {isAiLoading ? (
                 <div className="space-y-4">
                     <p className="text-sm text-muted-foreground">Analizando tus gustos y el clima...</p>
                     <div className="h-32 bg-muted animate-pulse rounded-xl"></div>
                 </div>
            ) : aiTips ? (
                <div className="prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: aiTips }} />
            ) : (
                <div className="text-center py-8">
                    <p className="mb-4 text-muted-foreground">Obtén recomendaciones personalizadas basadas en tus favoritos y la hora del día.</p>
                    <Button onClick={generateAiRecommendations} className="w-full rounded-full shadow-glow">Generar Plan</Button>
                </div>
            )}
        </SheetContent>
      </Sheet>
      
      <Dialog open={showSOS} onOpenChange={handleShowSOS}>
        <DialogContent className="max-w-md border-destructive/20 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive"><AlertTriangle className="h-5 w-5" />{t('sos.title')}</DialogTitle>
            <DialogDescription className="text-foreground">{t('sos.description')}</DialogDescription>
          </DialogHeader>
          <div className="p-3 bg-destructive/5 rounded-lg text-xs text-muted-foreground mb-4 border border-destructive/10">
            <p className="font-semibold mb-1 text-destructive">Aviso Importante:</p>{t('sos.disclaimer')}
          </div>
          <div className="grid gap-3">
            <Button variant="destructive" className="h-14 text-base justify-start px-6 rounded-xl shadow-lg shadow-destructive/20"><Phone className="mr-3 h-5 w-5" />{t('sos.emergencyLine')}</Button>
            <Button variant="secondary" className="h-14 text-base justify-start px-6 rounded-xl border-2 border-transparent hover:border-primary/20"><Shield className="mr-3 h-5 w-5 text-primary" />{t('sos.touristLine')}</Button>
          </div>
          <DialogFooter className="mt-4"><Button onClick={() => handleShowSOS(false)} variant="outline" className="rounded-full">{t('sos.understood')}</Button></DialogFooter>
=======
      <div className="fixed bottom-20 md:bottom-4 right-4 flex flex-col-reverse items-end gap-2 z-[500]">
          <Button variant="destructive" size="icon" className="rounded-full shadow-lg h-12 w-12" aria-label={t('sos.title')} onClick={() => handleShowSOS(true)}>
              <AlertTriangle className="h-6 w-6"/>
          </Button>
          <Button variant="secondary" size="icon" className="rounded-full shadow-lg h-12 w-12" aria-label={t('share')} onClick={handleShare}>
              <Share2 className="h-6 w-6"/>
          </Button>
      </div>
      
      <Sheet open={aiSheetOpen} onOpenChange={handleShowAiSheet} side="right">
        <SheetContent className="w-[360px] p-0 hidden md:block"><RightRail aiTips={aiTips} onOpenSite={openSite} /></SheetContent>
      </Sheet>
      
      <Dialog open={showSOS} onOpenChange={handleShowSOS}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('sos.title')}</DialogTitle>
            <DialogDescription>{t('sos.description')}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            <Button variant="destructive">{t('sos.emergencyLine')}</Button>
            <Button variant="secondary">{t('sos.touristLine')}</Button>
          </div>
          <DialogFooter><Button onClick={() => handleShowSOS(false)}>{t('sos.understood')}</Button></DialogFooter>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
        </DialogContent>
      </Dialog>
      
      {fullView && <FullView view={fullView} onClose={closeFull} isFav={isFav} toggleFav={toggleFav} addReview={addReview} addToRoute={(site) => setNewRoutePoints((prev) => (prev.find((p) => p.id === site.id) ? prev : [...prev, site]))} goToPlaceInMap={goToPlaceInMap} onStartRoute={startRoute} onCompleteRoute={completeRoute} routesInProgress={routesInProgress} routesCompleted={routesCompleted} />}
      
      {!focusMode && showPrivacyBanner && (
<<<<<<< HEAD
        <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t z-50 transition-transform duration-500 animate-in slide-in-from-bottom-full">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3 text-sm">
            <Shield className="h-4 w-4 text-primary" />
            <span className="flex-1 md:flex-none">{t('privacyBanner.text1')}{' '}<span className="font-medium text-primary">{t('privacyBanner.text2')}</span>.</span>
            <div className="flex-1 hidden md:block" />
            <div className="flex gap-2">
                <Button size="sm" variant="ghost" className="h-8">{t('privacyBanner.review')}</Button>
                <Button size="sm" onClick={() => setShowPrivacyBanner(false)} className="h-8 rounded-full shadow-sm">{t('privacyBanner.accept')}</Button>
            </div>
=======
        <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur border-t z-50">
          <div className="mx-auto max-w-7xl px-3 py-2 flex items-center gap-3 text-sm">
            <Shield className="h-4 w-4" />
            <span>
                {t('privacyBanner.text1')}{' '}
                <span className="font-medium">{t('privacyBanner.text2')}</span>.
            </span>
            <div className="flex-1" />
            <Button size="sm" variant="outline">{t('privacyBanner.review')}</Button>
            <Button size="sm" onClick={() => setShowPrivacyBanner(false)}>{t('privacyBanner.accept')}</Button>
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
          </div>
        </div>
      )}

<<<<<<< HEAD
      <Sheet open={openMenu} onOpenChange={setOpenMenu} side="left">
        <SheetContent className="w-80 p-0" showCloseButton={false}>
          <Sidebar onNavigate={(k) => { setActivePanel(k as ActivePanelType); setOpenMenu(false); }} onClose={() => setOpenMenu(false)} />
        </SheetContent>
      </Sheet>

      <InsigniasModal open={showInsigniasModal} onOpenChange={setShowInsigniasModal} earnedInsigniaIds={earnedInsignias} allInsignias={INSIGNIAS} />

      {activeGuidedRoute && (
        <GuidedRouteModal route={activeGuidedRoute} currentStep={currentRouteStep} onClose={handleCloseGuidedRoute} onNext={handleNextStep} onPrev={handlePrevStep} onComplete={() => completeRoute(activeGuidedRoute.id)} />
      )}
=======
      {/* Main Menu Sheet - Moved to top level to solve z-index issues */}
      <Sheet open={openMenu} onOpenChange={setOpenMenu} side="left">
        <SheetContent className="w-80 p-0" showCloseButton={false}>
          <Sidebar 
            onNavigate={(k) => { setActivePanel(k as ActivePanelType); setOpenMenu(false); }} 
            onClose={() => setOpenMenu(false)}
          />
        </SheetContent>
      </Sheet>

      <InsigniasModal 
        open={showInsigniasModal}
        onOpenChange={setShowInsigniasModal}
        earnedInsigniaIds={earnedInsignias}
        allInsignias={INSIGNIAS}
      />

      {activeGuidedRoute && (
        <GuidedRouteModal
            route={activeGuidedRoute}
            currentStep={currentRouteStep}
            onClose={handleCloseGuidedRoute}
            onNext={handleNextStep}
            onPrev={handlePrevStep}
            onComplete={() => completeRoute(activeGuidedRoute.id)}
        />
      )}

>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    </div>
  );
}