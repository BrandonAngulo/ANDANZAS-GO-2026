import React from 'react';

export interface Site {
  id: string;
  nombre: string;
  nombre_en?: string;
  tipo: string;
  tipo_en?: string;
  lat: number;
  lng: number;
  rating: number;
  visitas: number;
  logoUrl: string;
  descripcion: string;
  descripcion_en?: string;
  // New rich content fields
  importancia?: string;
  importancia_en?: string;
  datosHistoricos?: string;
  datosHistoricos_en?: string;
  reconocimientos?: string[];
  reconocimientos_en?: string[];
  datosCuriosos?: string[];
  datosCuriosos_en?: string[];
}

export interface Evento {
  id: string;
  titulo: string;
  titulo_en?: string;
  fecha: string;
  lugar: string;
  lugar_en?: string;
  resumen: string;
  resumen_en?: string;
  img: string;
  descripcion: string;
  descripcion_en?: string;
}

export type RecomendacionTipo = 'Música' | 'Sabores' | 'Experiencia';
export type RecomendacionTipo_en = 'Music' | 'Flavors' | 'Experience';


export interface RecomendacionRuta {
  tipo: RecomendacionTipo;
  tipo_en?: RecomendacionTipo_en;
  titulo: string;
  titulo_en?: string;
  descripcion: string;
  descripcion_en?: string;
}

export interface GamificacionPunto {
    pregunta: string;
    pregunta_en?: string;
    opciones: string[];
    opciones_en?: string[];
    respuestaCorrecta: string;
    respuestaCorrecta_en?: string;
    datoCurioso: string;
    datoCurioso_en?: string;
    reto: string;
    reto_en?: string;
}

export interface Ruta {
  id: string;
  nombre: string;
  nombre_en?: string;
  puntos: string[];
  duracionMin: number;
  // New rich content fields
  descripcion: string;
  descripcion_en?: string;
  justificaciones: string[];
  justificaciones_en?: string[];
  publico?: boolean;
  recomendaciones?: RecomendacionRuta[];
  gamificacion?: GamificacionPunto[];
}

export interface Review {
  id: string;
  siteId: string;
  text: string;
  rating: number;
  fotos: File[];
  createdAt: string;
}

export interface Notificacion {
    id: string;
    titulo: string;
    titulo_en?: string;
    descripcion: string;
    descripcion_en?: string;
    fecha: string;
    leida: boolean;
    icono: React.ElementType;
}

export interface Insignia {
    id: string;
    nombre: string;
    nombre_en?: string;
    descripcion: string;
    descripcion_en?: string;
    icono: string; // SVG data URL
    obtenida?: boolean;
}

export type FeedItemType = 'anuncio' | 'publicacion_sitio' | 'reseña_usuario';

export interface FeedItem {
    id: string;
    type: FeedItemType;
    fecha: string;
    // For 'anuncio'
    titulo?: string;
    titulo_en?: string;
    contenido?: string;
    contenido_en?: string;
    icono?: React.ElementType;
    // For 'publicacion_sitio'
    siteId?: string;
    // For 'reseña_usuario'
    review?: Review;
}

export type ActivePanelType =
  | 'mapa'
  | 'explorar'
  | 'rutas'
  | 'eventos'
  | 'tendencias'
  | 'favoritos'
  | 'reseñas'
  | 'perfil'
<<<<<<< HEAD
  | 'configuracion'
=======
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
  | 'sobre'
  | 'soporte'
  | 'noticias';