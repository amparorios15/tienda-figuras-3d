"use client"; // Indica a Next.js que este componente se ejecuta en el navegador (permite hooks y eventos).

import { useEffect, useMemo, useState } from "react"; // Hooks de React para efectos, valores memoizados y estado.
import { createClient } from "@supabase/supabase-js"; // Cliente oficial de Supabase para consultas y RPC.
import { NieveAnimada } from "@/components/NieveAnimada"; // Efecto de nieve (ajusta la ruta si no usas src/).

const WHATSAPP_NUMBER = "51902304469"; // Número de WhatsApp donde se cierran los pedidos del Live.
const NOMBRE_TIENDA = "STUDIO PRINT 4"; // Nombre base de la marca en encabezado y footer.
const ANIO_COPYRIGHT = 2026; // Año inicial para el aviso de derechos de autor.

// Instancia de conexión a Supabase usando variables públicas de entorno.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// Catálogo completo de temas visuales (neón + festivos) y sus adornos asociados.
const TEMAS = {
  normal: {
    subtitulo: "Cyber Live · Catálogo 3D",
    titulo: NOMBRE_TIENDA,
    hero: "Aparta tu figura antes que se agote",
    bannerBg:
      "bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 text-slate-950 border-b border-cyan-300/50",
    bordeHero:
      "bg-slate-900/75 backdrop-blur border border-cyan-400/50 shadow-[0_0_28px_rgba(34,211,238,0.16)]",
    bordeCard:
      "bg-slate-900/75 backdrop-blur border border-cyan-400/30 hover:border-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.28)]",
    bordeOferta:
      "bg-slate-900/80 backdrop-blur border border-fuchsia-500/60 hover:border-fuchsia-400 hover:shadow-[0_0_26px_rgba(217,70,239,0.34)]",
    filtroActivo:
      "bg-cyan-400 text-slate-950 border border-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.65)]",
    filtroInactivo:
      "bg-slate-900/80 text-cyan-200 border border-cyan-500/30 hover:border-fuchsia-400/60 hover:text-white",
    badgeOferta: "⚡",
    efecto: "ninguno",
  },
  anio_nuevo: {
    subtitulo: "Especial Año Nuevo · En Vivo",
    titulo: "🎆 STUDIO PRINT 4 - Figuras 3D · Año Nuevo",
    hero: "✨ Arranca el año con tus personajes favoritos",
    bannerBg:
      "bg-gradient-to-r from-amber-400 via-fuchsia-500 to-cyan-400 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-amber-300/50 shadow-[0_0_26px_rgba(251,191,36,0.2)]",
    bordeCard:
      "bg-slate-900/75 border border-amber-300/35 hover:border-amber-200 hover:shadow-[0_0_22px_rgba(251,191,36,0.25)]",
    bordeOferta:
      "bg-slate-900/80 border border-fuchsia-400/60 hover:shadow-[0_0_24px_rgba(217,70,239,0.32)]",
    filtroActivo:
      "bg-amber-300 text-slate-950 border border-amber-100 shadow-[0_0_16px_rgba(252,211,77,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-amber-200 border border-amber-400/30 hover:border-amber-300",
    badgeOferta: "🥂",
    efecto: "confeti",
  },
  san_valentin: {
    subtitulo: "Especial San Valentín · En Vivo",
    titulo: "❤️ STUDIO PRINT 4 - Figuras 3D · San Valentín",
    hero: "💘 Detalles 3D que brillan en tu vitrina",
    bannerBg:
      "bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 text-white",
    bordeHero:
      "bg-slate-900/75 border border-pink-400/50 shadow-[0_0_26px_rgba(244,114,182,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-pink-400/35 hover:border-pink-300 hover:shadow-[0_0_22px_rgba(244,114,182,0.3)]",
    bordeOferta:
      "bg-slate-900/80 border border-rose-400/70 hover:shadow-[0_0_24px_rgba(251,113,133,0.35)]",
    filtroActivo:
      "bg-pink-500 text-white border border-pink-200 shadow-[0_0_16px_rgba(236,72,153,0.65)]",
    filtroInactivo:
      "bg-slate-900/80 text-pink-200 border border-pink-400/30 hover:border-pink-300",
    badgeOferta: "💖",
    efecto: "corazones",
  },
  dia_mujer: {
    subtitulo: "Especial 8 de Marzo · En Vivo",
    titulo: "💜 STUDIO PRINT 4 - Figuras 3D · Día de la Mujer",
    hero: "🌸 Ediciones en PLA con brillo violeta y fucsia",
    bannerBg:
      "bg-gradient-to-r from-fuchsia-600 via-purple-500 to-pink-500 text-white",
    bordeHero:
      "bg-slate-900/75 border border-fuchsia-400/50 shadow-[0_0_26px_rgba(192,132,252,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-purple-400/35 hover:border-fuchsia-300",
    bordeOferta:
      "bg-slate-900/80 border border-fuchsia-400/70 hover:shadow-[0_0_24px_rgba(232,121,249,0.35)]",
    filtroActivo:
      "bg-fuchsia-500 text-white border border-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-fuchsia-200 border border-fuchsia-400/30 hover:border-fuchsia-300",
    badgeOferta: "💜",
    efecto: "ninguno",
  },
  semana_santa: {
    subtitulo: "Especial Semana Santa · En Vivo",
    titulo: "🕊️STUDIO PRINT 4 -  Figuras 3D · Semana Santa",
    hero: "Aprovecha el feriado y separa tus figuras favoritas",
    bannerBg:
      "bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-indigo-400/50 shadow-[0_0_24px_rgba(129,140,248,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-indigo-400/35 hover:border-cyan-300",
    bordeOferta:
      "bg-slate-900/80 border border-cyan-400/70 hover:shadow-[0_0_24px_rgba(34,211,238,0.3)]",
    filtroActivo:
      "bg-indigo-400 text-slate-950 border border-indigo-200 shadow-[0_0_14px_rgba(129,140,248,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-indigo-200 border border-indigo-400/30 hover:border-indigo-300",
    badgeOferta: "✨",
    efecto: "ninguno",
  },
  dia_trabajador: {
    subtitulo: "Especial 1 de Mayo · En Vivo",
    titulo: "🛠️ STUDIO PRINT 4 - Figuras 3D · Día del Trabajador",
    hero: "Premia tu trabajo con piezas de colección",
    bannerBg:
      "bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-sky-400/50 shadow-[0_0_24px_rgba(56,189,248,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-sky-400/35 hover:border-cyan-300",
    bordeOferta:
      "bg-slate-900/80 border border-cyan-300/70 hover:shadow-[0_0_24px_rgba(34,211,238,0.32)]",
    filtroActivo:
      "bg-sky-400 text-slate-950 border border-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-sky-200 border border-sky-400/30 hover:border-sky-300",
    badgeOferta: "⭐",
    efecto: "ninguno",
  },
  dia_madre: {
    subtitulo: "Especial Día de la Madre · En Vivo",
    titulo: "💐 Figuras 3D · Día de la Madre",
    hero: "Un detalle distinto y lleno de color para mamá",
    bannerBg:
      "bg-gradient-to-r from-rose-500 via-pink-400 to-fuchsia-500 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-rose-400/50 shadow-[0_0_24px_rgba(251,113,133,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-rose-400/35 hover:border-pink-300",
    bordeOferta:
      "bg-slate-900/80 border border-pink-400/70 hover:shadow-[0_0_24px_rgba(244,114,182,0.32)]",
    filtroActivo:
      "bg-rose-400 text-slate-950 border border-rose-200 shadow-[0_0_14px_rgba(251,113,133,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-rose-200 border border-rose-400/30 hover:border-rose-300",
    badgeOferta: "🌷",
    efecto: "corazones",
  },
  dia_padre: {
    subtitulo: "Especial Día del Padre · En Vivo",
    titulo: "👔 Figuras 3D · Día del Padre",
    hero: "Figuras coleccionables para sorprender a papá",
    bannerBg:
      "bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-blue-400/50 shadow-[0_0_24px_rgba(96,165,250,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-blue-400/35 hover:border-cyan-300",
    bordeOferta:
      "bg-slate-900/80 border border-cyan-400/70 hover:shadow-[0_0_24px_rgba(34,211,238,0.32)]",
    filtroActivo:
      "bg-blue-400 text-slate-950 border border-blue-200 shadow-[0_0_14px_rgba(96,165,250,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-blue-200 border border-blue-400/30 hover:border-blue-300",
    badgeOferta: "🎁",
    efecto: "ninguno",
  },
  fiestas_patrias: {
    subtitulo: "Especial Fiestas Patrias · En Vivo",
    titulo: "🇵🇪 Figuras 3D · Fiestas Patrias",
    hero: "¡Arriba Perú! Envíos a Lima y provincias",
    bannerBg:
      "bg-gradient-to-r from-rose-500 via-white to-rose-500 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-rose-400/60 shadow-[0_0_24px_rgba(244,63,94,0.24)]",
    bordeCard:
      "bg-slate-900/75 border border-rose-400/40 hover:border-white",
    bordeOferta:
      "bg-slate-900/80 border border-rose-400/80 hover:shadow-[0_0_24px_rgba(244,63,94,0.35)]",
    filtroActivo:
      "bg-rose-500 text-white border border-rose-200 shadow-[0_0_14px_rgba(244,63,94,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-rose-200 border border-rose-400/30 hover:border-rose-300",
    badgeOferta: "🇵🇪",
    efecto: "banderas",
  },
  dia_nino: {
    subtitulo: "Especial Día del Niño · En Vivo",
    titulo: "🧸 Figuras 3D · Día del Niño",
    hero: "🎮 Los favoritos de los peques en PLA multicolor",
    bannerBg:
      "bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-300 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-cyan-400/50 shadow-[0_0_24px_rgba(34,211,238,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-cyan-400/35 hover:border-fuchsia-300",
    bordeOferta:
      "bg-slate-900/80 border border-fuchsia-400/70 hover:shadow-[0_0_24px_rgba(232,121,249,0.32)]",
    filtroActivo:
      "bg-cyan-400 text-slate-950 border border-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-cyan-200 border border-cyan-400/30 hover:border-cyan-300",
    badgeOferta: "🎈",
    efecto: "confeti",
  },
  primavera: {
    subtitulo: "Especial Primavera · En Vivo",
    titulo: "🌻 Figuras 3D · Primavera",
    hero: "¡Llena tu escritorio de color con impresiones 3D!",
    bannerBg:
      "bg-gradient-to-r from-emerald-400 via-lime-300 to-cyan-400 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-emerald-400/50 shadow-[0_0_24px_rgba(52,211,153,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-emerald-400/35 hover:border-lime-300",
    bordeOferta:
      "bg-slate-900/80 border border-lime-300/70 hover:shadow-[0_0_24px_rgba(190,242,100,0.3)]",
    filtroActivo:
      "bg-emerald-400 text-slate-950 border border-emerald-200 shadow-[0_0_14px_rgba(52,211,153,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-emerald-200 border border-emerald-400/30 hover:border-emerald-300",
    badgeOferta: "🌼",
    efecto: "confeti",
  },
  dia_cancion_criolla: {
    subtitulo: "Especial Canción Criolla · En Vivo",
    titulo: "🎸 Figuras 3D · Canción Criolla",
    hero: "Ofertas de colección para este 31 de octubre",
    bannerBg:
      "bg-gradient-to-r from-amber-400 via-rose-500 to-amber-400 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-amber-400/50 shadow-[0_0_24px_rgba(251,191,36,0.22)]",
    bordeCard:
      "bg-slate-900/75 border border-amber-400/35 hover:border-rose-300",
    bordeOferta:
      "bg-slate-900/80 border border-rose-400/70 hover:shadow-[0_0_24px_rgba(251,113,133,0.32)]",
    filtroActivo:
      "bg-amber-400 text-slate-950 border border-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.6)]",
    filtroInactivo:
      "bg-slate-900/80 text-amber-200 border border-amber-400/30 hover:border-amber-300",
    badgeOferta: "🎶",
    efecto: "confeti",
  },
  halloween: {
    subtitulo: "Especial Halloween · En Vivo",
    titulo: "🎃 Figuras 3D · Halloween",
    hero: "👻 Ediciones de miedo por tiempo limitado",
    bannerBg:
      "bg-gradient-to-r from-orange-500 via-fuchsia-600 to-orange-500 text-white",
    bordeHero:
      "bg-slate-900/75 border border-orange-400/55 shadow-[0_0_26px_rgba(249,115,22,0.25)]",
    bordeCard:
      "bg-slate-900/75 border border-orange-400/35 hover:border-fuchsia-400",
    bordeOferta:
      "bg-slate-900/80 border border-fuchsia-400/75 hover:shadow-[0_0_24px_rgba(217,70,239,0.35)]",
    filtroActivo:
      "bg-orange-500 text-slate-950 border border-orange-200 shadow-[0_0_16px_rgba(249,115,22,0.65)]",
    filtroInactivo:
      "bg-slate-900/80 text-orange-200 border border-orange-400/30 hover:border-orange-300",
    badgeOferta: "🎃",
    efecto: "halloween",
  },
  cyber_wow: {
    subtitulo: "Especial Cyber Wow · En Vivo",
    titulo: "⚡ Figuras 3D · Cyber Wow",
    hero: "🚨 ¡Descuentos relámpago! Stock limitado",
    bannerBg:
      "bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-fuchsia-500 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-cyan-300/60 shadow-[0_0_28px_rgba(34,211,238,0.28)]",
    bordeCard:
      "bg-slate-900/75 border border-fuchsia-400/40 hover:border-cyan-300",
    bordeOferta:
      "bg-slate-900/80 border border-cyan-300/80 hover:shadow-[0_0_26px_rgba(34,211,238,0.38)]",
    filtroActivo:
      "bg-fuchsia-500 text-white border border-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,0.65)]",
    filtroInactivo:
      "bg-slate-900/80 text-cyan-200 border border-cyan-400/30 hover:border-fuchsia-300",
    badgeOferta: "⚡",
    efecto: "confeti",
  },
  black_friday: {
    subtitulo: "Especial Black Friday · En Vivo",
    titulo: "🖤 Figuras 3D · Black Friday",
    hero: "🔥 Precios de locura en tus figuras favoritas",
    bannerBg:
      "bg-gradient-to-r from-rose-600 via-fuchsia-600 to-rose-600 text-white",
    bordeHero:
      "bg-slate-900/75 border border-rose-500/60 shadow-[0_0_26px_rgba(244,63,94,0.26)]",
    bordeCard:
      "bg-slate-900/75 border border-rose-500/35 hover:border-rose-300",
    bordeOferta:
      "bg-slate-900/80 border border-fuchsia-400/75 hover:shadow-[0_0_26px_rgba(217,70,239,0.35)]",
    filtroActivo:
      "bg-rose-500 text-white border border-rose-200 shadow-[0_0_16px_rgba(244,63,94,0.65)]",
    filtroInactivo:
      "bg-slate-900/80 text-rose-200 border border-rose-400/30 hover:border-rose-300",
    badgeOferta: "💥",
    efecto: "ninguno",
  },
  navidad: {
    subtitulo: "Especial Navidad · En Vivo",
    titulo: "🎄 Figuras 3D · Navidad",
    hero: "🎁 Regala figuras 3D únicas antes que se agoten",
    bannerBg:
      "bg-gradient-to-r from-emerald-400 via-rose-500 to-emerald-400 text-slate-950",
    bordeHero:
      "bg-slate-900/75 border border-emerald-400/55 shadow-[0_0_26px_rgba(52,211,153,0.24)]",
    bordeCard:
      "bg-slate-900/75 border border-emerald-400/35 hover:border-rose-300",
    bordeOferta:
      "bg-slate-900/80 border border-rose-400/75 hover:shadow-[0_0_24px_rgba(251,113,133,0.35)]",
    filtroActivo:
      "bg-emerald-400 text-slate-950 border border-emerald-200 shadow-[0_0_16px_rgba(52,211,153,0.65)]",
    filtroInactivo:
      "bg-slate-900/80 text-emerald-200 border border-emerald-400/30 hover:border-emerald-300",
    badgeOferta: "🎄",
    efecto: "nieve",
  },
};

// Comprueba que el producto tenga un número positivo válido para mostrar precio.
function tienePrecioValido(figura) {
  if (
    figura.precio === null ||
    figura.precio === undefined ||
    String(figura.precio).trim() === ""
  ) {
    return false;
  }
  const num = Number(figura.precio);
  return !Number.isNaN(num) && num > 0;
}

// Construye la lista de fotos del carrusel: prioriza `imagenes` (text[]), luego `imagen`, luego placeholder.
function obtenerGaleria(figura, codigo) {
  const lista = Array.isArray(figura.imagenes)
    ? figura.imagenes.filter((u) => typeof u === "string" && u.trim() !== "")
    : [];

  if (lista.length > 0) return lista;
  if (figura.imagen) return [figura.imagen];

  return [
    `https://placehold.co/600x600/070612/22d3ee?text=${encodeURIComponent(codigo)}`,
  ];
}

// Renderiza partículas o efectos visuales de temporada sin interceptar clics.
function AdornoTemporada({ efecto, activo }) {
  if (!activo || !efecto || efecto === "ninguno") return null;

  if (efecto === "nieve") {
    return <NieveAnimada activo={true} />;
  }

  if (efecto === "confeti") {
    const colores = [
      "bg-cyan-400 shadow-[0_0_8px_#22d3ee]",
      "bg-fuchsia-500 shadow-[0_0_8px_#d946ef]",
      "bg-amber-300 shadow-[0_0_8px_#fcd34d]",
      "bg-emerald-400 shadow-[0_0_8px_#34d399]",
      "bg-pink-500 shadow-[0_0_8px_#ec4899]",
    ];
    return (
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 3.7) % 100}%`,
              animationDelay: `${(i % 7) * 0.4}s`,
              animationDuration: `${4 + (i % 4)}s`,
            }}
            className={`animate-snowfall absolute -top-6 h-3 w-2 rounded-sm opacity-90 ${
              colores[i % colores.length]
            }`}
          />
        ))}
      </div>
    );
  }

  if (efecto === "banderas") {
    return (
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 5.8) % 100}%`,
              animationDelay: `${(i % 6) * 0.5}s`,
              animationDuration: `${5 + (i % 3)}s`,
            }}
            className="animate-snowfall absolute -top-8 text-2xl opacity-85"
          >
            🇵🇪
          </span>
        ))}
      </div>
    );
  }

  if (efecto === "corazones") {
    return (
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 5.8) % 100}%`,
              animationDelay: `${(i % 6) * 0.5}s`,
              animationDuration: `${5 + (i % 3)}s`,
            }}
            className="animate-snowfall absolute -top-8 text-xl opacity-85"
          >
            {i % 2 === 0 ? "❤️" : "💖"}
          </span>
        ))}
      </div>
    );
  }

  if (efecto === "halloween") {
    return (
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 6.3) % 100}%`,
              animationDelay: `${(i % 6) * 0.5}s`,
              animationDuration: `${5 + (i % 3)}s`,
            }}
            className="animate-snowfall absolute -top-8 text-2xl opacity-85"
          >
            {i % 2 === 0 ? "🎃" : "👻"}
          </span>
        ))}
      </div>
    );
  }

  return null;
}

// Tarjeta individual con carrusel propio, precio/oferta, stock y botón de WhatsApp.
function TarjetaFigura({
  figura,
  codigo,
  temaActual,
  obtenerPrecioFinal,
  crearEnlaceWhatsApp,
}) {
  const [fotoIdx, setFotoIdx] = useState(0); // Índice de la foto activa en esta tarjeta.
  const galeria = useMemo(() => obtenerGaleria(figura, codigo), [figura, codigo]);
  const totalFotos = galeria.length;
  const indiceSeguro = fotoIdx % totalFotos; // Protege el índice si cambia el tamaño del array.

  const agotado = Number(figura.stock) <= 0;
  const tienePrecio = tienePrecioValido(figura);
  const { tieneOferta, precioMostrar, descuento } = obtenerPrecioFinal(figura);

  // Retrocede una foto de forma circular.
  const verAnterior = () => {
    setFotoIdx((prev) => (prev - 1 + totalFotos) % totalFotos);
  };

  // Avanza una foto de forma circular.
  const verSiguiente = () => {
    setFotoIdx((prev) => (prev + 1) % totalFotos);
  };

  return (
    <article
      className={`rounded-2xl overflow-hidden flex flex-col justify-between transition duration-200 ${
        agotado
          ? "bg-slate-900/45 border border-slate-800 opacity-65"
          : tieneOferta
          ? temaActual.bordeOferta
          : temaActual.bordeCard
      }`}
    >
      <div>
        <div className="relative aspect-square bg-slate-950/90 border-b border-cyan-400/20 overflow-hidden">
          <img
            src={galeria[indiceSeguro]}
            alt={`${figura.nombre} - foto ${indiceSeguro + 1}`}
            className="w-full h-full object-contain p-3"
          />

          {/* Código visible sincronizado con el orden actual del catálogo */}
          <span className="absolute top-3 left-3 rounded-lg bg-slate-950/90 text-cyan-300 text-xs font-mono font-bold px-2.5 py-1 border border-cyan-400/50 shadow-[0_0_12px_rgba(34,211,238,0.3)]">
            #{codigo}
          </span>

          {/* Etiquetas de disponibilidad y porcentaje de oferta */}
          <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
            <span
              className={`text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                agotado
                  ? "bg-slate-800 text-slate-400 border border-slate-700"
                  : "bg-cyan-400 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
              }`}
            >
              {agotado ? "Agotado" : figura.badge || "Disponible"}
            </span>

            {!agotado && tieneOferta && (
              <span className="text-[11px] font-black uppercase px-2.5 py-1 rounded-full bg-fuchsia-500 text-white shadow-[0_0_14px_rgba(217,70,239,0.7)]">
                {temaActual.badgeOferta} -{descuento}%
              </span>
            )}
          </div>

          {/* Controles del carrusel solo cuando hay más de 1 foto */}
          {totalFotos > 1 && (
            <>
              <button
                type="button"
                onClick={verAnterior}
                aria-label="Foto anterior"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/85 hover:bg-cyan-400 hover:text-slate-950 border border-cyan-400/50 text-cyan-200 flex items-center justify-center text-sm transition cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={verSiguiente}
                aria-label="Foto siguiente"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/85 hover:bg-cyan-400 hover:text-slate-950 border border-cyan-400/50 text-cyan-200 flex items-center justify-center text-sm transition cursor-pointer"
              >
                ›
              </button>

              <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5">
                {galeria.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setFotoIdx(i)}
                    aria-label={`Ver foto ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === indiceSeguro
                        ? "w-5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                        : "w-1.5 bg-slate-600 hover:bg-fuchsia-400"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-cyan-300/80 mb-1">
            <span>{figura.categoria || "General"}</span>
            {figura.altura && <span>Alto: {figura.altura}</span>}
          </div>

          <h3 className="text-lg font-extrabold text-white leading-snug">
            {figura.nombre}
          </h3>

          {figura.descripcion && (
            <p className="text-xs text-slate-300/85 mt-1.5 line-clamp-2">
              {figura.descripcion}
            </p>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 pt-1">
        <div className="flex items-baseline justify-between gap-2 mb-3 pt-2.5 border-t border-cyan-400/15">
          <div className="flex items-baseline gap-2">
            {tienePrecio ? (
              <>
                <span
                  className={`text-2xl font-black ${
                    tieneOferta
                      ? "text-fuchsia-400 drop-shadow-[0_0_10px_rgba(232,121,249,0.45)]"
                      : "text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.35)]"
                  }`}
                >
                  S/ {precioMostrar}
                </span>
                {tieneOferta && (
                  <span className="text-xs text-slate-500 line-through">
                    S/ {figura.precio}
                  </span>
                )}
              </>
            ) : (
              <span className="text-base font-extrabold uppercase text-cyan-300">
                Consultar precio
              </span>
            )}
          </div>

          <span
            className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border ${
              agotado
                ? "bg-slate-800/80 text-slate-400 border-slate-700"
                : Number(figura.stock) <= 2
                ? "bg-amber-500/15 text-amber-300 border-amber-400/40"
                : "bg-emerald-500/15 text-emerald-300 border-emerald-400/40"
            }`}
          >
            {agotado
              ? "Sin stock"
              : `${figura.stock} ${
                  Number(figura.stock) === 1 ? "und." : "unds."
                }`}
          </span>
        </div>

        {agotado ? (
          <button
            disabled
            className="w-full py-3 rounded-xl bg-slate-800 text-slate-500 font-bold uppercase text-xs border border-slate-700 cursor-not-allowed"
          >
            Agotado en este Live
          </button>
        ) : (
          <a
            href={crearEnlaceWhatsApp(figura, codigo)}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black uppercase text-xs sm:text-sm border border-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.4)] transition"
          >
            {tienePrecio ? "Pedir por WhatsApp →" : "Consultar precio →"}
          </a>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const [figuras, setFiguras] = useState([]); // Lista completa de productos desde Supabase.
  const [cargando, setCargando] = useState(true); // Estado de carga inicial.
  const [errorMsg, setErrorMsg] = useState(""); // Mensaje de error si falla la consulta.
  const [filtro, setFiltro] = useState("Todos"); // Categoría activa en los filtros.
  const [busqueda, setBusqueda] = useState(""); // Texto del buscador rápido.
  const [visitas, setVisitas] = useState(null); // Contador acumulado de visitantes.

  // Configuración visual activa de la tienda (banner, tema y efecto).
  const [configTienda, setConfigTienda] = useState({
    tema_activo: "normal",
    texto_banner: "",
    mostrar_nieve: false,
  });

  // Carga en paralelo el catálogo y la configuración activa al montar la página.
  useEffect(() => {
    async function cargarDatos() {
      setCargando(true);

      const [{ data: prodData, error: prodError }, { data: cfgRows }] =
        await Promise.all([
          supabase.from("productos").select("*").order("id", { ascending: true }),
          supabase
            .from("configuracion_tienda")
            .select("*")
            .eq("activo", true)
            .limit(1),
        ]);

      if (prodError) {
        setErrorMsg("No se pudieron cargar las figuras desde Supabase.");
      } else {
        setFiguras(prodData || []);
      }

      const cfgActiva = cfgRows && cfgRows[0];
      if (cfgActiva) {
        setConfigTienda({
          tema_activo: cfgActiva.clave_tema || "normal",
          texto_banner: cfgActiva.texto_banner || "",
          mostrar_nieve: Boolean(cfgActiva.mostrar_efecto),
        });
      }

      setCargando(false);
    }

    cargarDatos();
  }, []);

  // Registra una visita por sesión en Supabase (RPC/tabla) con respaldo local en localStorage.
  useEffect(() => {
    let cancelado = false;

    async function registrarVisita() {
      const claveSesion = "visita_registrada_tienda_3d";
      const yaContada =
        typeof window !== "undefined" && sessionStorage.getItem(claveSesion);

      try {
        if (!yaContada) {
          const { data, error } = await supabase.rpc("incrementar_visitas");
          if (!error && data != null) {
            if (!cancelado) setVisitas(Number(data));
            sessionStorage.setItem(claveSesion, "1");
            return;
          }
        }

        const { data: row, error: errRead } = await supabase
          .from("estadisticas_tienda")
          .select("visitas")
          .eq("id", 1)
          .single();

        if (!errRead && row?.visitas != null) {
          if (!cancelado) setVisitas(Number(row.visitas));
          return;
        }
      } catch {
        // Si aún no existe la tabla o RPC en Supabase, se pasa al respaldo local.
      }

      if (typeof window !== "undefined") {
        const localKey = "visitas_locales_tienda_3d";
        const actual = Number(localStorage.getItem(localKey) || "0");
        const siguiente = yaContada ? Math.max(actual, 1) : actual + 1;
        localStorage.setItem(localKey, String(siguiente));
        if (!yaContada) sessionStorage.setItem(claveSesion, "1");
        if (!cancelado) setVisitas(siguiente);
      }
    }

    registrarVisita();
    return () => {
      cancelado = true;
    };
  }, []);

  // Obtiene categorías únicas a partir de las figuras cargadas (evita categorías vacías).
  const categorias = useMemo(() => {
    const mapa = new Map();
    for (const f of figuras || []) {
      const cat = (f.categoria || "").trim();
      if (!cat) continue;
      const clave = cat.toLowerCase();
      if (!mapa.has(clave)) {
        mapa.set(clave, cat);
      }
    }
    return [
      "Todos",
      ...Array.from(mapa.values()).sort((a, b) => a.localeCompare(b)),
    ];
  }, [figuras]);

  // Si el filtro activo deja de existir (por ejemplo, tras borrar una categoría), vuelve a "Todos".
  useEffect(() => {
    if (
      filtro !== "Todos" &&
      !categorias.some((c) => c.toLowerCase() === filtro.toLowerCase())
    ) {
      setFiltro("Todos");
    }
  }, [categorias, filtro]);

  const temaActual = TEMAS[configTienda.tema_activo] || TEMAS.normal;

  // Filtra las figuras en memoria por categoría y término de búsqueda.
  const figurasFiltradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return (figuras || []).filter((f) => {
      const coincideCat =
        filtro === "Todos" ||
        (f.categoria || "").trim().toLowerCase() === filtro.trim().toLowerCase();
      if (!coincideCat) return false;
      if (!q) return true;
      return (
        String(f.nombre || "").toLowerCase().includes(q) ||
        String(f.descripcion || "").toLowerCase().includes(q) ||
        String(f.categoria || "").toLowerCase().includes(q)
      );
    });
  }, [figuras, filtro, busqueda]);

  // Calcula si aplica oferta válida y el porcentaje de descuento redondeado.
  const obtenerPrecioFinal = (figura) => {
    if (!tienePrecioValido(figura)) {
      return { tieneOferta: false, precioMostrar: null, descuento: 0 };
    }
    const precioBase = Number(figura.precio);
    const tieneOferta =
      figura.precio_oferta != null &&
      figura.precio_oferta !== "" &&
      Number(figura.precio_oferta) > 0 &&
      Number(figura.precio_oferta) < precioBase;
    return {
      tieneOferta,
      precioMostrar: tieneOferta ? Number(figura.precio_oferta) : precioBase,
      descuento: tieneOferta
        ? Math.round(((precioBase - Number(figura.precio_oferta)) / precioBase) * 100)
        : 0,
    };
  };

  // Genera la URL de WhatsApp con el mensaje formateado para el Live.
  const crearEnlaceWhatsApp = (figura, codigoVisible) => {
    const codigo = codigoVisible || figura.codigo || `FIG-${figura.id}`;
    const tienePrecio = tienePrecioValido(figura);

    let lineaPrecio = "• *Precio:* Consultar por WhatsApp";
    if (tienePrecio) {
      const { tieneOferta, precioMostrar, descuento } = obtenerPrecioFinal(figura);
      lineaPrecio = tieneOferta
        ? `• *Precio oferta:* S/ ${precioMostrar} (antes S/ ${figura.precio}, -${descuento}%)`
        : `• *Precio:* S/ ${figura.precio}`;
    }

    const mensaje = tienePrecio
      ? `¡Hola! Vengo del TikTok Live 👋\nQuiero apartar esta figura:\n\n• *Código:* ${codigo}\n• *Figura:* ${figura.nombre}\n${lineaPrecio}\n\n¿Me confirmas disponibilidad y pago?`
      : `¡Hola! Vengo del TikTok Live 👋\nMe interesa consultar el precio de esta figura:\n\n• *Código:* ${codigo}\n• *Figura:* ${figura.nombre}\n${lineaPrecio}\n\n¿Me confirmas precio y disponibilidad?`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  };

  const anioActual = Math.max(ANIO_COPYRIGHT, new Date().getFullYear());

  return (
    <main className="relative min-h-screen bg-[#070612] text-slate-100 pb-16 overflow-x-clip selection:bg-fuchsia-500 selection:text-white">
      {/* Luces ambientales del fondo neón */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-cyan-500/20 blur-[130px]" />
        <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-violet-600/15 blur-[130px]" />
      </div>

      <AdornoTemporada
        efecto={temaActual.efecto}
        activo={configTienda.mostrar_nieve}
      />

      {configTienda.texto_banner && (
        <div
          className={`${temaActual.bannerBg} px-4 py-2 text-center text-xs sm:text-sm font-black uppercase tracking-wider`}
        >
          <p className="animate-pulse">{configTienda.texto_banner}</p>
        </div>
      )}

      <header className="sticky top-0 z-20 bg-[#070612]/85 backdrop-blur-md border-b border-cyan-400/25 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#e879f9] animate-pulse" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-300">
                {temaActual.subtitulo}
              </span>
            </div>
            <h1 className="text-lg sm:text-2xl font-black tracking-tight uppercase text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]">
              {temaActual.titulo}
            </h1>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "¡Hola! Vengo del TikTok Live y quiero consultar por una figura 3D."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.45)] transition whitespace-nowrap"
          >
            WhatsApp Directo
          </a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-6 pb-5">
        <div className={`rounded-2xl p-5 sm:p-6 ${temaActual.bordeHero}`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-400/40 font-mono text-[11px] font-bold uppercase px-3 py-0.5 mb-2 shadow-[0_0_12px_rgba(217,70,239,0.25)]">
                PLA Multicolor · Envíos Perú
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {temaActual.hero}
              </h2>
              <p className="text-slate-300 text-sm mt-1.5">
                Elige la figura que viste en el Live y aparta directo por WhatsApp.
              </p>
            </div>

            <div className="w-full md:w-64">
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar figura..."
                className="w-full rounded-xl bg-slate-950/80 text-white placeholder:text-slate-500 text-sm font-medium px-3.5 py-2.5 border border-cyan-400/35 focus:outline-none focus:border-fuchsia-400 focus:shadow-[0_0_14px_rgba(217,70,239,0.35)] transition"
              />
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pt-5 pb-1">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setFiltro(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap transition cursor-pointer ${
                  filtro === cat ? temaActual.filtroActivo : temaActual.filtroInactivo
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4">
        {cargando ? (
          <div className="rounded-2xl bg-slate-900/70 border border-cyan-400/30 p-8 text-center font-mono text-sm text-cyan-300">
            CARGANDO CATÁLOGO...
          </div>
        ) : errorMsg ? (
          <div className="rounded-2xl bg-rose-950/60 border border-rose-500/50 p-8 text-center font-semibold text-sm text-rose-200">
            {errorMsg}
          </div>
        ) : figurasFiltradas.length === 0 ? (
          <div className="rounded-2xl bg-slate-900/70 border border-cyan-400/30 p-8 text-center text-sm text-slate-300">
            No hay figuras que coincidan con tu búsqueda o categoría.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {figurasFiltradas.map((figura, index) => (
              <TarjetaFigura
                key={figura.id}
                figura={figura}
                codigo={String(index + 1).padStart(2, "0")}
                temaActual={temaActual}
                obtenerPrecioFinal={obtenerPrecioFinal}
                crearEnlaceWhatsApp={crearEnlaceWhatsApp}
              />
            ))}
          </div>
        )}
      </section>

      <footer className="max-w-6xl mx-auto px-4 mt-14">
        <div className="rounded-2xl bg-slate-900/75 backdrop-blur border border-cyan-400/30 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p className="text-center sm:text-left">
            © {ANIO_COPYRIGHT === anioActual ? anioActual : `${ANIO_COPYRIGHT}–${anioActual}`}{" "}
            <span className="text-white font-bold">{NOMBRE_TIENDA}</span>. Todos los derechos reservados.
          </p>

          <div className="inline-flex items-center gap-2 rounded-full bg-slate-950/80 border border-fuchsia-400/40 px-3.5 py-1.5 font-mono text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>
              Visitantes:{" "}
              <strong className="text-white tabular-nums">
                {visitas === null ? "..." : visitas.toLocaleString("es-PE")}
              </strong>
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}