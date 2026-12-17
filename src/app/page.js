"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const WHATSAPP_NUMBER = "51902304469";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function Home() {
  const [figuras, setFiguras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [filtro, setFiltro] = useState("Todos");

  const categorias = ["Todos", "Anime", "Fantasía", "Colección"];

  useEffect(() => {
    async function cargarProductos() {
      setCargando(true);
      const { data, error } = await supabase
        .from("productos")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        setErrorMsg("No se pudieron cargar las figuras desde Supabase.");
      } else {
        setFiguras(data || []);
      }
      setCargando(false);
    }

    cargarProductos();
  }, []);

  const figurasFiltradas =
    filtro === "Todos"
      ? figuras
      : figuras.filter((f) => f.categoria === filtro);

  const crearEnlaceWhatsApp = (figura) => {
    const codigo = figura.codigo || `FIG-${figura.id}`;
    const mensaje = `¡Hola! Vengo del TikTok Live 👋\nQuiero apartar esta figura:\n\n• *Código:* ${codigo}\n• *Figura:* ${figura.nombre}\n• *Precio:* S/ ${figura.precio}\n\n¿Me confirmas disponibilidad y pago?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 pb-16">
      {/* Barra superior fija para TikTok Live */}
      <header className="sticky top-0 z-20 bg-zinc-950/90 backdrop-blur border-b border-zinc-800 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-400">
                Catálogo en Vivo
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
              Tienda Figuras 3D
            </h1>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "¡Hola! Vengo del TikTok Live y quiero consultar por una figura 3D."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm px-3.5 py-2 rounded-full transition"
          >
            WhatsApp Directo
          </a>
        </div>
      </header>

      {/* Hero compacto */}
      <section className="max-w-5xl mx-auto px-4 pt-6 pb-4">
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-900/60 border border-zinc-800 rounded-2xl p-5">
          <h2 className="text-xl sm:text-2xl font-bold">
            Aparta tu figura antes que se agote en el Live
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Toca <span className="text-zinc-200 font-medium">“Pedir por WhatsApp”</span> en la figura que viste en transmisión. Envíos a todo el Perú.
          </p>

          {/* Filtros rápidos */}
          <div className="flex gap-2 overflow-x-auto pt-4 pb-1">
            {categorias.map((cat) => (
              <button
                key={cat}
                onClick={() => setFiltro(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  filtro === cat
                    ? "bg-amber-400 text-zinc-950"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cuadrícula de productos */}
      <section className="max-w-5xl mx-auto px-4">
        {cargando ? (
          <p className="text-zinc-400 text-sm py-8 text-center">
            Cargando figuras desde el catálogo...
          </p>
        ) : errorMsg ? (
          <p className="text-rose-400 text-sm py-8 text-center">{errorMsg}</p>
        ) : figurasFiltradas.length === 0 ? (
          <p className="text-zinc-400 text-sm py-8 text-center">
            No hay figuras en esta categoría por ahora.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {figurasFiltradas.map((figura) => {
              const agotado = Number(figura.stock) <= 0;
              const codigo = figura.codigo || `FIG-${figura.id}`;

              return (
                <article
                  key={figura.id}
                  className={`bg-zinc-900 border rounded-2xl overflow-hidden flex flex-col justify-between transition ${
                    agotado
                      ? "border-zinc-800/60 opacity-65"
                      : "border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  <div>
                    {/* Imagen + etiquetas */}
                    <div className="relative aspect-square bg-zinc-800">
                      <img
                        src={
                          figura.imagen ||
                          `https://placehold.co/600x600/18181b/f59e0b?text=${encodeURIComponent(
                            codigo
                          )}`
                        }
                        alt={figura.nombre}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-zinc-950/85 backdrop-blur text-zinc-100 text-xs font-mono font-bold px-2.5 py-1 rounded-lg border border-zinc-700">
                        {codigo}
                      </span>
                      <span
                        className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${
                          agotado
                            ? "bg-zinc-800 text-zinc-400"
                            : "bg-amber-400 text-zinc-950"
                        }`}
                      >
                        {agotado ? "Agotado" : figura.badge || "Disponible"}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                        <span>{figura.categoria}</span>
                        {figura.altura && <span>Altura: {figura.altura}</span>}
                      </div>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {figura.nombre}
                      </h3>
                      {figura.descripcion && (
                        <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2">
                          {figura.descripcion}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Precio + Stock + Botón */}
                  <div className="px-4 pb-4 pt-2">
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-2xl font-extrabold text-amber-400">
                        S/ {figura.precio}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          agotado
                            ? "text-rose-400"
                            : Number(figura.stock) <= 2
                            ? "text-amber-300"
                            : "text-emerald-400"
                        }`}
                      >
                        {agotado
                          ? "Sin stock"
                          : `Quedan ${figura.stock} ${
                              Number(figura.stock) === 1
                                ? "unidad"
                                : "unidades"
                            }`}
                      </span>
                    </div>

                    {agotado ? (
                      <button
                        disabled
                        className="w-full py-3 rounded-xl bg-zinc-800 text-zinc-500 font-bold text-sm cursor-not-allowed"
                      >
                        Agotado en este Live
                      </button>
                    ) : (
                      <a
                        href={crearEnlaceWhatsApp(figura)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-zinc-950 font-extrabold text-sm transition"
                      >
                        Pedir por WhatsApp →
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