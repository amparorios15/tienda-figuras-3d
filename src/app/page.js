"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { NieveAnimada } from "@/components/NieveAnimada"; // Cambia a ../components/NieveAnimada si no usas src/

const WHATSAPP_NUMBER = "51902304469";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const TEMAS = {
  normal: {
    subtitulo: "Catálogo en Vivo",
    titulo: "Tienda Figuras 3D",
    hero: "Aparta tu figura antes que se agote en el Live",
    bannerBg: "bg-amber-400 text-zinc-950",
    bordeHero: "border-zinc-800",
    bordeCard: "border-zinc-800 hover:border-zinc-700",
    bordeOferta: "border-rose-500/50 hover:border-rose-400",
    filtroActivo: "bg-amber-400 text-zinc-950",
    badgeOferta: "🔥",
    efecto: "ninguno",
  },
  anio_nuevo: {
    subtitulo: "Especial Año Nuevo · En Vivo",
    titulo: "🎆 Tienda Figuras 3D · Año Nuevo",
    hero: "✨ Empieza el año con tus personajes favoritos en 3D",
    bannerBg: "bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-zinc-950",
    bordeHero: "border-amber-400/50",
    bordeCard: "border-amber-400/40 hover:border-amber-300",
    bordeOferta: "border-amber-400/60 hover:border-amber-300",
    filtroActivo: "bg-amber-500 text-black",
    badgeOferta: "🥂",
    efecto: "confeti",
  },
  san_valentin: {
    subtitulo: "Especial San Valentín · En Vivo",
    titulo: "❤️ Tienda Figuras 3D · San Valentín",
    hero: "💘 Sorprende con el detalle perfecto en 3D para esa persona especial",
    bannerBg: "bg-gradient-to-r from-pink-700 via-rose-600 to-pink-700 text-white",
    bordeHero: "border-pink-500/40",
    bordeCard: "border-pink-500/30 hover:border-pink-400",
    bordeOferta: "border-pink-500/60 hover:border-pink-400",
    filtroActivo: "bg-pink-600 text-white",
    badgeOferta: "💖",
    efecto: "corazones",
  },
  dia_mujer: {
    subtitulo: "Especial Día de la Mujer · En Vivo",
    titulo: "💜 Tienda Figuras 3D · 8 de Marzo",
    hero: "🌸 Un detalle único y especial en 3D para regalar",
    bannerBg: "bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-700 text-white",
    bordeHero: "border-purple-500/40",
    bordeCard: "border-purple-500/30 hover:border-purple-400",
    bordeOferta: "border-fuchsia-500/60 hover:border-fuchsia-400",
    filtroActivo: "bg-purple-600 text-white",
    badgeOferta: "💜",
    efecto: "ninguno",
  },
  semana_santa: {
    subtitulo: "Especial Semana Santa · En Vivo",
    titulo: "🕊️ Tienda Figuras 3D · Semana Santa",
    hero: "Aprovecha el feriado largo y separa tus figuras favoritas",
    bannerBg: "bg-gradient-to-r from-indigo-800 via-purple-700 to-indigo-800 text-white",
    bordeHero: "border-indigo-400/40",
    bordeCard: "border-indigo-400/30 hover:border-indigo-300",
    bordeOferta: "border-indigo-400/60 hover:border-indigo-300",
    filtroActivo: "bg-indigo-600 text-white",
    badgeOferta: "✨",
    efecto: "ninguno",
  },
  dia_trabajador: {
    subtitulo: "Especial 1 de Mayo · En Vivo",
    titulo: "🛠️ Tienda Figuras 3D · Día del Trabajador",
    hero: "Date un gusto por tu esfuerzo con nuestras figuras 3D en oferta",
    bannerBg: "bg-gradient-to-r from-slate-800 via-blue-800 to-slate-800 text-white",
    bordeHero: "border-blue-500/40",
    bordeCard: "border-blue-500/30 hover:border-blue-400",
    bordeOferta: "border-blue-400/60 hover:border-blue-300",
    filtroActivo: "bg-blue-700 text-white",
    badgeOferta: "⭐",
    efecto: "ninguno",
  },
  dia_madre: {
    subtitulo: "Especial Día de la Madre · En Vivo",
    titulo: "💐 Tienda Figuras 3D · Día de la Madre",
    hero: "Regala un detalle diferente y lleno de color para mamá",
    bannerBg: "bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 text-white",
    bordeHero: "border-rose-400/50",
    bordeCard: "border-rose-400/30 hover:border-rose-300",
    bordeOferta: "border-rose-400/60 hover:border-rose-300",
    filtroActivo: "bg-rose-600 text-white",
    badgeOferta: "🌷",
    efecto: "corazones",
  },
  dia_padre: {
    subtitulo: "Especial Día del Padre · En Vivo",
    titulo: "👔 Tienda Figuras 3D · Día del Padre",
    hero: "Figuras coleccionables para sorprender a papá en su día",
    bannerBg: "bg-gradient-to-r from-sky-800 via-blue-700 to-sky-800 text-white",
    bordeHero: "border-sky-500/40",
    bordeCard: "border-sky-500/30 hover:border-sky-400",
    bordeOferta: "border-sky-400/60 hover:border-sky-300",
    filtroActivo: "bg-sky-600 text-white",
    badgeOferta: "🎁",
    efecto: "ninguno",
  },
  fiestas_patrias: {
    subtitulo: "Especial Fiestas Patrias · En Vivo",
    titulo: "🇵🇪 Tienda Figuras 3D · Fiestas Patrias",
    hero: "¡Celebremos al Perú! Figuras 3D con envíos a todo el país",
    bannerBg: "bg-gradient-to-r from-red-700 via-white to-red-700 text-red-950",
    bordeHero: "border-red-500/60",
    bordeCard: "border-red-500/40 hover:border-red-400",
    bordeOferta: "border-red-500/70 hover:border-red-400",
    filtroActivo: "bg-red-600 text-white",
    badgeOferta: "🇵🇪",
    efecto: "banderas",
  },
  dia_nino: {
    subtitulo: "Especial Día del Niño · En Vivo",
    titulo: "🧸 Tienda Figuras 3D · Día del Niño",
    hero: "🎮 Los personajes favoritos de los peques en 3D y a todo color",
    bannerBg: "bg-gradient-to-r from-cyan-500 via-yellow-400 to-pink-500 text-zinc-950",
    bordeHero: "border-cyan-400/50",
    bordeCard: "border-cyan-400/30 hover:border-cyan-300",
    bordeOferta: "border-cyan-400/60 hover:border-cyan-300",
    filtroActivo: "bg-cyan-500 text-black",
    badgeOferta: "🎈",
    efecto: "confeti",
  },
  primavera: {
    subtitulo: "Especial Primavera · En Vivo",
    titulo: "🌻 Tienda Figuras 3D · Primavera",
    hero: "¡Llena tu espacio de color con nuestras figuras 3D!",
    bannerBg: "bg-gradient-to-r from-yellow-500 via-emerald-500 to-yellow-500 text-zinc-950",
    bordeHero: "border-yellow-400/50",
    bordeCard: "border-emerald-400/30 hover:border-emerald-300",
    bordeOferta: "border-emerald-400/60 hover:border-emerald-300",
    filtroActivo: "bg-emerald-500 text-white",
    badgeOferta: "🌼",
    efecto: "confeti",
  },
  dia_cancion_criolla: {
    subtitulo: "Especial Canción Criolla · En Vivo",
    titulo: "🎸 Tienda Figuras 3D · Día de la Canción Criolla",
    hero: "¡Qué viva la música peruana! Ofertas especiales por el 31 de octubre",
    bannerBg: "bg-gradient-to-r from-red-800 via-amber-700 to-red-800 text-white",
    bordeHero: "border-amber-500/50",
    bordeCard: "border-amber-500/30 hover:border-amber-400",
    bordeOferta: "border-amber-400/60 hover:border-amber-300",
    filtroActivo: "bg-amber-600 text-white",
    badgeOferta: "🎶",
    efecto: "confeti",
  },
  halloween: {
    subtitulo: "Especial Halloween · En Vivo",
    titulo: "🎃 Tienda Figuras 3D · Halloween",
    hero: "👻 Ediciones y ofertas de miedo por tiempo limitado",
    bannerBg: "bg-gradient-to-r from-orange-600 via-purple-900 to-orange-600 text-white",
    bordeHero: "border-orange-500/50",
    bordeCard: "border-orange-500/30 hover:border-orange-400",
    bordeOferta: "border-orange-500/70 hover:border-orange-400",
    filtroActivo: "bg-orange-500 text-black",
    badgeOferta: "🎃",
    efecto: "halloween",
  },
  cyber_wow: {
    subtitulo: "Especial Cyber Wow · En Vivo",
    titulo: "⚡ Tienda Figuras 3D · Cyber Wow",
    hero: "🚨 ¡Descuentos relámpago en figuras 3D! Stock limitado",
    bannerBg: "bg-gradient-to-r from-fuchsia-700 via-indigo-700 to-cyan-600 text-white",
    bordeHero: "border-cyan-400/60",
    bordeCard: "border-cyan-400/30 hover:border-cyan-300",
    bordeOferta: "border-fuchsia-400/70 hover:border-fuchsia-300",
    filtroActivo: "bg-fuchsia-600 text-white",
    badgeOferta: "⚡",
    efecto: "confeti",
  },
  black_friday: {
    subtitulo: "Especial Black Friday · En Vivo",
    titulo: "🖤 Tienda Figuras 3D · Black Friday",
    hero: "🔥 Los precios más bajos del año en tus figuras 3D favoritas",
    bannerBg: "bg-gradient-to-r from-zinc-950 via-red-700 to-zinc-950 text-white",
    bordeHero: "border-red-600/60",
    bordeCard: "border-red-600/30 hover:border-red-500",
    bordeOferta: "border-red-500/70 hover:border-red-400",
    filtroActivo: "bg-red-600 text-white",
    badgeOferta: "💥",
    efecto: "ninguno",
  },
  navidad: {
    subtitulo: "Especial Navidad · En Vivo",
    titulo: "🎄 Tienda Figuras 3D · Navidad",
    hero: "🎁 Regala figuras 3D únicas y apártalas antes que se agoten",
    bannerBg: "bg-gradient-to-r from-red-700 via-emerald-700 to-red-700 text-white",
    bordeHero: "border-red-500/40",
    bordeCard: "border-red-500/30 hover:border-red-400",
    bordeOferta: "border-red-500/60 hover:border-red-400",
    filtroActivo: "bg-red-600 text-white",
    badgeOferta: "🎄",
    efecto: "nieve",
  },
};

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

function AdornoTemporada({ efecto, activo }) {
  if (!activo || !efecto || efecto === "ninguno") return null;

  if (efecto === "nieve") {
    return <NieveAnimada activo={true} />;
  }

  if (efecto === "confeti") {
    const colores = [
      "bg-amber-400",
      "bg-pink-500",
      "bg-cyan-400",
      "bg-emerald-400",
      "bg-purple-400",
    ];
    return (
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 3.7) % 100}%`,
              animationDelay: `${(i \% 7) * 0.4}s`, animationDuration: `${4 + (i % 4)}s`,
            }}
            className={`animate-snowfall absolute -top-6 h-3 w-2 rounded-sm opacity-85 ${
              colores[i % colores.