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
    subtitulo: "Edición Pop · Catálogo Live",
    titulo: "Tienda Figuras 3D",
    hero: "Aparta tu figura antes que vuele en el Live",
    bannerBg: "bg-[#FFE600] text-black border-b-2 border-black",
    bordeHero: "bg-[#FFFDF5] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000]",
    bordeOferta: "bg-[#FFF0F5] border-2 border-black shadow-[5px_5px_0px_#FF2A85] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#FF2A85]",
    filtroActivo: "bg-[#FF6B00] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FFE600]",
    badgeOferta: "🔥",
    efecto: "ninguno",
  },
  anio_nuevo: {
    subtitulo: "Especial Año Nuevo · En Vivo",
    titulo: "🎆 Figuras 3D · Año Nuevo",
    hero: "✨ Arranca el año con tus personajes en 3D",
    bannerBg: "bg-[#FFE600] text-black border-b-2 border-black",
    bordeHero: "bg-[#FFFDF5] border-2 border-black shadow-[6px_6px_0px_#7C3AED]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#7C3AED]",
    bordeOferta: "bg-[#FEF9C3] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#7C3AED] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FEF08A]",
    badgeOferta: "🥂",
    efecto: "confeti",
  },
  san_valentin: {
    subtitulo: "Especial San Valentín · En Vivo",
    titulo: "❤️ Figuras 3D · San Valentín",
    hero: "💘 El detalle coleccionable que sí se queda",
    bannerBg: "bg-[#FF4D8D] text-white border-b-2 border-black",
    bordeHero: "bg-[#FFF0F6] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#FF4D8D]",
    bordeOferta: "bg-[#FFE4EC] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#E11D48] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FFE4EC]",
    badgeOferta: "💖",
    efecto: "corazones",
  },
  dia_mujer: {
    subtitulo: "Especial 8 de Marzo · En Vivo",
    titulo: "💜 Figuras 3D · Día de la Mujer",
    hero: "🌸 Regalos únicos impresos en PLA a todo color",
    bannerBg: "bg-[#C084FC] text-black border-b-2 border-black",
    bordeHero: "bg-[#FAF5FF] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#9333EA]",
    bordeOferta: "bg-[#F3E8FF] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#9333EA] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#F3E8FF]",
    badgeOferta: "💜",
    efecto: "ninguno",
  },
  semana_santa: {
    subtitulo: "Especial Semana Santa · En Vivo",
    titulo: "🕊️ Figuras 3D · Semana Santa",
    hero: "Aprovecha el feriado y separa tus favoritas",
    bannerBg: "bg-[#A5B4FC] text-black border-b-2 border-black",
    bordeHero: "bg-[#EEF2FF] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#4F46E5]",
    bordeOferta: "bg-[#E0E7FF] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#4F46E5] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#E0E7FF]",
    badgeOferta: "✨",
    efecto: "ninguno",
  },
  dia_trabajador: {
    subtitulo: "Especial 1 de Mayo · En Vivo",
    titulo: "🛠️ Figuras 3D · Día del Trabajador",
    hero: "Premia tu semana con piezas de colección",
    bannerBg: "bg-[#38BDF8] text-black border-b-2 border-black",
    bordeHero: "bg-[#F0F9FF] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#0284C7]",
    bordeOferta: "bg-[#E0F2FE] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#0284C7] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#E0F2FE]",
    badgeOferta: "⭐",
    efecto: "ninguno",
  },
  dia_madre: {
    subtitulo: "Especial Día de la Madre · En Vivo",
    titulo: "💐 Figuras 3D · Día de la Madre",
    hero: "Un detalle distinto y lleno de color para mamá",
    bannerBg: "bg-[#FB7185] text-black border-b-2 border-black",
    bordeHero: "bg-[#FFF1F2] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#E11D48]",
    bordeOferta: "bg-[#FFE4E6] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#E11D48] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FFE4E6]",
    badgeOferta: "🌷",
    efecto: "corazones",
  },
  dia_padre: {
    subtitulo: "Especial Día del Padre · En Vivo",
    titulo: "👔 Figuras 3D · Día del Padre",
    hero: "Figuras para armar vitrina y sorprender a papá",
    bannerBg: "bg-[#60A5FA] text-black border-b-2 border-black",
    bordeHero: "bg-[#EFF6FF] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#2563EB]",
    bordeOferta: "bg-[#DBEAFE] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#2563EB] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#DBEAFE]",
    badgeOferta: "🎁",
    efecto: "ninguno",
  },
  fiestas_patrias: {
    subtitulo: "Especial Fiestas Patrias · En Vivo",
    titulo: "🇵🇪 Figuras 3D · Fiestas Patrias",
    hero: "¡Arriba Perú! Envíos a Lima y provincias",
    bannerBg: "bg-[#EF4444] text-white border-b-2 border-black",
    bordeHero: "bg-[#FFFDF5] border-2 border-black shadow-[6px_6px_0px_#DC2626]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#DC2626]",
    bordeOferta: "bg-[#FEE2E2] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#DC2626] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FEE2E2]",
    badgeOferta: "🇵🇪",
    efecto: "banderas",
  },
  dia_nino: {
    subtitulo: "Especial Día del Niño · En Vivo",
    titulo: "🧸 Figuras 3D · Día del Niño",
    hero: "🎮 Los favoritos de los peques en PLA multicolor",
    bannerBg: "bg-[#22D3EE] text-black border-b-2 border-black",
    bordeHero: "bg-[#ECFEFF] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#0891B2]",
    bordeOferta: "bg-[#CFFAFE] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#0891B2] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#CFFAFE]",
    badgeOferta: "🎈",
    efecto: "confeti",
  },
  primavera: {
    subtitulo: "Especial Primavera · En Vivo",
    titulo: "🌻 Figuras 3D · Primavera",
    hero: "¡Llena tu escritorio de color con impresiones 3D!",
    bannerBg: "bg-[#4ADE80] text-black border-b-2 border-black",
    bordeHero: "bg-[#F0FDF4] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#16A34A]",
    bordeOferta: "bg-[#DCFCE7] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#16A34A] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#DCFCE7]",
    badgeOferta: "🌼",
    efecto: "confeti",
  },
  dia_cancion_criolla: {
    subtitulo: "Especial Canción Criolla · En Vivo",
    titulo: "🎸 Figuras 3D · Canción Criolla",
    hero: "Ofertas de colección para este 31 de octubre",
    bannerBg: "bg-[#F59E0B] text-black border-b-2 border-black",
    bordeHero: "bg-[#FFFBEB] border-2 border-black shadow-[6px_6px_0px_#B91C1C]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#B91C1C]",
    bordeOferta: "bg-[#FEF3C7] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#B91C1C] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FEF3C7]",
    badgeOferta: "🎶",
    efecto: "confeti",
  },
  halloween: {
    subtitulo: "Especial Halloween · En Vivo",
    titulo: "🎃 Figuras 3D · Halloween",
    hero: "👻 Ediciones de miedo por tiempo limitado",
    bannerBg: "bg-[#FF6B00] text-black border-b-2 border-black",
    bordeHero: "bg-[#FFF7ED] border-2 border-black shadow-[6px_6px_0px_#6B21A8]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#6B21A8]",
    bordeOferta: "bg-[#FFEDD5] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#6B21A8] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FFEDD5]",
    badgeOferta: "🎃",
    efecto: "halloween",
  },
  cyber_wow: {
    subtitulo: "Especial Cyber Wow · En Vivo",
    titulo: "⚡ Figuras 3D · Cyber Wow",
    hero: "🚨 ¡Descuentos relámpago! Stock limitado",
    bannerBg: "bg-[#00F0FF] text-black border-b-2 border-black",
    bordeHero: "bg-[#FFFDF5] border-2 border-black shadow-[6px_6px_0px_#FF00E5]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#FF00E5]",
    bordeOferta: "bg-[#E0F2FE] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#D946EF] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FAE8FF]",
    badgeOferta: "⚡",
    efecto: "confeti",
  },
  black_friday: {
    subtitulo: "Especial Black Friday · En Vivo",
    titulo: "🖤 Figuras 3D · Black Friday",
    hero: "🔥 Precios de locura en tus figuras favoritas",
    bannerBg: "bg-black text-[#FFE600] border-b-2 border-black",
    bordeHero: "bg-[#FFFDF5] border-2 border-black shadow-[6px_6px_0px_#000]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#000]",
    bordeOferta: "bg-[#FEF08A] border-2 border-black shadow-[5px_5px_0px_#DC2626]",
    filtroActivo: "bg-black text-[#FFE600] border-2 border-black shadow-[3px_3px_0px_#DC2626]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#FEF08A]",
    badgeOferta: "💥",
    efecto: "ninguno",
  },
  navidad: {
    subtitulo: "Especial Navidad · En Vivo",
    titulo: "🎄 Figuras 3D · Navidad",
    hero: "🎁 Regala figuras 3D únicas antes que se agoten",
    bannerBg: "bg-[#16A34A] text-white border-b-2 border-black",
    bordeHero: "bg-[#FFFDF5] border-2 border-black shadow-[6px_6px_0px_#DC2626]",
    bordeCard: "bg-white border-2 border-black shadow-[5px_5px_0px_#16A34A]",
    bordeOferta: "bg-[#FEE2E2] border-2 border-black shadow-[5px_5px_0px_#000]",
    filtroActivo: "bg-[#DC2626] text-white border-2 border-black shadow-[3px_3px_0px_#000]",
    filtroInactivo: "bg-white text-black border-2 border-black hover:bg-[#DCFCE7]",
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
      "bg-[#FFE600]",
      "bg-[#FF2A85]",
      "bg-[#00D1FF]",
      "bg-[#22C55E]",
      "bg-[#A855F7]",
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
            className={`animate-snowfall absolute -top-6 h-3 w-2 border border-black opacity-90 ${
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

export default function Home() {
  const [figuras, setFiguras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");

  const [configTienda, setConfigTienda] = useState({
    tema_activo: "normal",
    texto_banner: "",
    mostrar_nieve: false,
  });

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

  useEffect(() => {
    if (
      filtro !== "Todos" &&
      !categorias.some((c) => c.toLowerCase() === filtro.toLowerCase())
    ) {
      setFiltro("Todos");
    }
  }, [categorias, filtro]);

  const temaActual = TEMAS[configTienda.tema_activo] || TEMAS.normal;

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

  return (
    <main className="min-h-screen bg-[#F4F1EA] text-black pb-20 selection:bg-[#FFE600] selection:text-black">
      <AdornoTemporada
        efecto={temaActual.efecto}
        activo={configTienda.mostrar_nieve}
      />

      {configTienda.texto_banner && (
        <div
          className={`${temaActual.bannerBg} px-4 py-2 text-center text-xs sm:text-sm font-black uppercase tracking-wider`}
        >
          <p>{configTienda.texto_banner}</p>
        </div>
      )}

      <header className="sticky top-0 z-20 bg-[#F4F1EA]/95 backdrop-blur border-b-2 border-black px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 bg-[#FF2A85] border border-black" />
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-neutral-800">
                {temaActual.subtitulo}
              </span>
            </div>
            <h1 className="text-lg sm:text-2xl font-black tracking-tight uppercase">
              {temaActual.titulo}
            </h1>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "¡Hola! Vengo del TikTok Live y quiero consultar por una figura 3D."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1ebe5d] text-black font-black text-xs sm:text-sm px-4 py-2.5 border-2 border-black shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#000] transition whitespace-nowrap"
          >
            WhatsApp Directo
          </a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-6 pb-5">
        <div className={`p-5 sm:p-6 ${temaActual.bordeHero}`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-block bg-black text-[#FFE600] font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 mb-2">
                PLA Multicolor · Envíos Perú
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase leading-tight">
                {temaActual.hero}
              </h2>
              <p className="text-neutral-700 text-sm font-medium mt-1.5">
                Elige el número que viste en el Live y cierra tu pedido directo por WhatsApp.
              </p>
            </div>

            <div className="w-full md:w-64">
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar figura..."
                className="w-full bg-white text-black placeholder:text-neutral-500 text-sm font-semibold px-3.5 py-2.5 border-2 border-black shadow-[3px_3px_0px_#000] focus:outline-none focus:bg-[#FFFDF5]"
              />
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pt-5 pb-1">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setFiltro(cat)}
                className={`px-4 py-1.5 text-xs font-black uppercase tracking-wide whitespace-nowrap transition cursor-pointer ${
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
          <div className="bg-white border-2 border-black shadow-[5px_5px_0px_#000] p-8 text-center font-mono font-bold text-sm">
            CARGANDO CATÁLOGO...
          </div>
        ) : errorMsg ? (
          <div className="bg-[#FEE2E2] border-2 border-black shadow-[5px_5px_0px_#000] p-8 text-center font-bold text-sm text-red-900">
            {errorMsg}
          </div>
        ) : figurasFiltradas.length === 0 ? (
          <div className="bg-white border-2 border-black shadow-[5px_5px_0px_#000] p-8 text-center font-semibold text-sm text-neutral-700">
            No hay figuras que coincidan con tu búsqueda o categoría.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {figurasFiltradas.map((figura, index) => {
              const agotado = Number(figura.stock) <= 0;
              const codigo = String(index + 1).padStart(2, "0");
              const tienePrecio = tienePrecioValido(figura);
              const { tieneOferta, precioMostrar, descuento } =
                obtenerPrecioFinal(figura);

              return (
                <article
                  key={figura.id}
                  className={`flex flex-col justify-between transition ${
                    agotado
                      ? "bg-neutral-200 border-2 border-black opacity-70"
                      : tieneOferta
                      ? temaActual.bordeOferta
                      : temaActual.bordeCard
                  }`}
                >
                  <div>
                    <div className="relative aspect-square bg-[#EAE6DC] border-b-2 border-black overflow-hidden">
                      <img
                        src={
                          figura.imagen ||
                          `https://placehold.co/600x600/EAE6DC/000000?text=${encodeURIComponent(
                            codigo
                          )}`
                        }
                        alt={figura.nombre}
                        className="w-full h-full object-contain p-2"
                      />

                      <span className="absolute top-3 left-3 bg-black text-[#FFE600] text-xs font-mono font-black px-2.5 py-1 border-2 border-black">
                        #{codigo}
                      </span>

                      <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
                        <span
                          className={`text-[11px] font-black uppercase px-2.5 py-1 border-2 border-black ${
                            agotado
                              ? "bg-neutral-300 text-neutral-700"
                              : "bg-[#FFE600] text-black"
                          }`}
                        >
                          {agotado ? "Agotado" : figura.badge || "Disponible"}
                        </span>

                        {!agotado && tieneOferta && (
                          <span className="text-[11px] font-black uppercase px-2.5 py-1 bg-[#FF2A85] text-white border-2 border-black">
                            {temaActual.badgeOferta} -{descuento}%
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                        <span>{figura.categoria || "General"}</span>
                        {figura.altura && <span>Alto: {figura.altura}</span>}
                      </div>

                      <h3 className="text-lg font-black text-black leading-snug">
                        {figura.nombre}
                      </h3>

                      {figura.descripcion && (
                        <p className="text-xs text-neutral-700 font-medium mt-1.5 line-clamp-2">
                          {figura.descripcion}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1">
                    <div className="flex items-baseline justify-between gap-2 mb-3 pt-2 border-t-2 border-dashed border-black/25">
                      <div className="flex items-baseline gap-2">
                        {tienePrecio ? (
                          <>
                            <span
                              className={`text-2xl font-black ${
                                tieneOferta ? "text-[#E11D48]" : "text-black"
                              }`}
                            >
                              S/ {precioMostrar}
                            </span>
                            {tieneOferta && (
                              <span className="text-xs font-bold text-neutral-500 line-through">
                                S/ {figura.precio}
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-base font-black uppercase text-black">
                            Consultar precio
                          </span>
                        )}
                      </div>

                      <span
                        className={`text-[11px] font-mono font-black px-2 py-0.5 border border-black ${
                          agotado
                            ? "bg-neutral-300 text-neutral-700"
                            : Number(figura.stock) <= 2
                            ? "bg-[#FED7AA] text-black"
                            : "bg-[#BBF7D0] text-black"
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
                        className="w-full py-3 bg-neutral-300 text-neutral-600 font-black uppercase text-xs border-2 border-black cursor-not-allowed"
                      >
                        Agotado en este Live
                      </button>
                    ) : (
                      <a
                        href={crearEnlaceWhatsApp(figura, codigo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center py-3 bg-[#25D366] hover:bg-[#1ebe5d] text-black font-black uppercase text-xs sm:text-sm border-2 border-black shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#000] transition"
                      >
                        {tienePrecio ? "Pedir por WhatsApp →" : "Consultar precio →"}
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}