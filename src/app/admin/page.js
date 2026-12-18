"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function AdminPage() {
  // --- LOGIN ---
  const [sesion, setSesion] = useState(null);
  const [listoParaLogin, setListoParaLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorLogin, setErrorLogin] = useState("");
  const [iniciandoSesion, setIniciandoSesion] = useState(false);

  // --- TEMPORADAS ---
  const [temas, setTemas] = useState([]);
  const [seleccionadoId, setSeleccionadoId] = useState("");
  const [textoBanner, setTextoBanner] = useState("");
  const [mostrarEfecto, setMostrarEfecto] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // --- FOTOS DE FIGURAS ---
  const [productos, setProductos] = useState([]);
  const [figuraSeleccionadaId, setFiguraSeleccionadaId] = useState("");
  const [archivoFoto, setArchivoFoto] = useState(null);
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [mensajeFoto, setMensajeFoto] = useState("");

  // 1. Al abrir o recargar /admin, limpia cualquier sesión previa sin cambiar el árbol inicial
  useEffect(() => {
    let activo = true;

    supabase.auth.signOut().finally(() => {
      if (activo) {
        setSesion(null);
        setListoParaLogin(true);
      }
    });

    return () => {
      activo = false;
    };
  }, []);

  // 2. Cargar temporadas y productos solo cuando hay sesión activa
  useEffect(() => {
    if (!sesion) return;

    let activo = true;

    async function cargarDatos() {
      setCargando(true);

      const [{ data: dataTemas }, { data: dataProductos }] = await Promise.all([
        supabase
          .from("configuracion_tienda")
          .select("*")
          .order("id", { ascending: true }),
        supabase
          .from("productos")
          .select("*")
          .order("id", { ascending: true }),
      ]);

      if (!activo) return;

      if (dataTemas && dataTemas.length > 0) {
        setTemas(dataTemas);
        const actual = dataTemas.find((t) => t.activo) || dataTemas[0];
        setSeleccionadoId(String(actual.id));
        setTextoBanner(actual.texto_banner || "");
        setMostrarEfecto(Boolean(actual.mostrar_efecto));
      }

      if (dataProductos && dataProductos.length > 0) {
        setProductos(dataProductos);
        setFiguraSeleccionadaId((prev) => prev || String(dataProductos[0].id));
      }

      setCargando(false);
    }

    cargarDatos();

    return () => {
      activo = false;
    };
  }, [sesion]);

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setIniciandoSesion(true);
    setErrorLogin("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorLogin("Correo o contraseña incorrectos.");
    } else if (data?.session) {
      setSesion(data.session);
    }

    setIniciandoSesion(false);
  };

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
    setSesion(null);
    setEmail("");
    setPassword("");
    setMensaje("");
    setMensajeFoto("");
  };

  const manejarCambioSelect = (e) => {
    const nuevoId = e.target.value;
    setSeleccionadoId(nuevoId);
    setMensaje("");

    const temaElegido = temas.find((t) => String(t.id) === nuevoId);
    if (temaElegido) {
      setTextoBanner(temaElegido.texto_banner || "");
      setMostrarEfecto(Boolean(temaElegido.mostrar_efecto));
    }
  };

  const guardarTemporada = async (e) => {
    e.preventDefault();
    if (!seleccionadoId) return;

    setGuardando(true);
    setMensaje("");

    const idNum = Number(seleccionadoId);

    const { error: errApagar } = await supabase
      .from("configuracion_tienda")
      .update({ activo: false, actualizado_en: new Date().toISOString() })
      .neq("id", 0);

    if (errApagar) {
      setMensaje("Error al actualizar el estado anterior.");
      setGuardando(false);
      return;
    }

    const { error: errActivar } = await supabase
      .from("configuracion_tienda")
      .update({
        activo: true,
        texto_banner: textoBanner,
        mostrar_efecto: mostrarEfecto,
        actualizado_en: new Date().toISOString(),
      })
      .eq("id", idNum);

    if (errActivar) {
      setMensaje("No se pudo guardar el tema. Revisa tus permisos.");
    } else {
      setTemas((prev) =>
        prev.map((t) =>
          t.id === idNum
            ? {
                ...t,
                activo: true,
                texto_banner: textoBanner,
                mostrar_efecto: mostrarEfecto,
              }
            : { ...t, activo: false }
        )
      );
      setMensaje("¡Temporada actualizada! Ya puedes ver el cambio en la tienda.");
    }

    setGuardando(false);
  };

const manejarSubidaFoto = async (e) => {
  e.preventDefault();
  if (!figuraSeleccionadaId || !archivoFoto) {
    setMensajeFoto("Selecciona una figura y una imagen primero.");
    return;
  }

  setSubiendoFoto(true);
  setMensajeFoto("");

  try {
    const extension = archivoFoto.name.split(".").pop()?.toLowerCase() || "jpg";
    const nombreArchivo = `figura-${figuraSeleccionadaId}-${Date.now()}.${extension}`;

    const { error: errorSubida } = await supabase.storage
      .from("figuras-3d")
      .upload(nombreArchivo, archivoFoto, {
        cacheControl: "3600",
        upsert: false,
      });

    if (errorSubida) {
      throw new Error(`No se pudo subir la imagen: ${errorSubida.message}`);
    }

    const { data: urlData } = supabase.storage
      .from("figuras-3d")
      .getPublicUrl(nombreArchivo);

    const urlPublica = urlData.publicUrl;

    const { error: errorDb } = await supabase
      .from("productos")
      .update({ imagen: urlPublica })
      .eq("id", Number(figuraSeleccionadaId));

    if (errorDb) {
      throw new Error(`No se guardó en productos: ${errorDb.message}`);
    }

    setProductos((prev) =>
      prev.map((p) =>
        String(p.id) === String(figuraSeleccionadaId)
          ? { ...p, imagen: urlPublica }
          : p
      )
    );
    setArchivoFoto(null);
    e.target.reset();
    setMensajeFoto("¡Foto subida y vinculada a la figura!");
  } catch (err) {
    setMensajeFoto(err.message || "Ocurrió un error al subir la foto.");
  } finally {
    setSubiendoFoto(false);
  }
};

  if (!sesion) {
    return (
      <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
          <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
            Acceso Restringido
          </p>
          <h1 className="text-2xl font-extrabold mt-1 mb-6">Admin Tienda 3D</h1>

          {!listoParaLogin ? (
            <p className="text-sm text-zinc-400 py-4">Preparando acceso...</p>
          ) : (
            <form onSubmit={iniciarSesion} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@tutienda.com"
                  className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {errorLogin && (
                <p className="text-xs font-medium text-rose-400">{errorLogin}</p>
              )}

              <button
                type="submit"
                disabled={iniciandoSesion}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
              >
                {iniciandoSesion ? "Entrando..." : "Iniciar sesión"}
              </button>
            </form>
          )}

          <a
            href="/"
            className="block text-center text-xs text-zinc-400 hover:text-zinc-200 mt-5 transition"
          >
            ← Volver a la tienda
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-4 py-10">
      {/* TARJETA 1: TEMPORADAS */}
      <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between gap-2 mb-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
              Panel de Control
            </p>
            <h1 className="text-2xl font-extrabold">Temporadas de la Tienda</h1>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-3 py-2 rounded-xl transition"
            >
              Ver tienda
            </a>
            <button
              type="button"
              onClick={cerrarSesion}
              className="text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30 px-3 py-2 rounded-xl transition cursor-pointer"
            >
              Salir
            </button>
          </div>
        </div>

        {cargando ? (
          <p className="text-sm text-zinc-400">Cargando...</p>
        ) : (
          <form onSubmit={guardarTemporada} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">
                Elige la temporada o festivo
              </label>
              <select
                value={seleccionadoId}
                onChange={manejarCambioSelect}
                className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
              >
                {temas.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nombre_festivo} {t.activo ? "(Actual)" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">
                Texto del banner superior
              </label>
              <input
                type="text"
                value={textoBanner}
                onChange={(e) => setTextoBanner(e.target.value)}
                placeholder="Ej: 🎆 ¡Feliz Año Nuevo! Figuras 3D a todo color"
                className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <label className="flex items-center gap-3 bg-zinc-800/70 border border-zinc-700/80 rounded-xl p-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={mostrarEfecto}
                onChange={(e) => setMostrarEfecto(e.target.checked)}
                className="w-4 h-4 accent-amber-400"
              />
              <div>
                <span className="block text-sm font-semibold text-white">
                  Mostrar adorno animado en pantalla
                </span>
                <span className="block text-xs text-zinc-400">
                  Nieve en Navidad, confeti en Año Nuevo, banderas en Fiestas Patrias, etc.
                </span>
              </div>
            </label>

            <button
              type="submit"
              disabled={guardando}
              className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
            >
              {guardando ? "Guardando cambios..." : "Activar temporada"}
            </button>

            {mensaje && (
              <p className="text-sm font-medium text-emerald-400 text-center pt-1">
                {mensaje}
              </p>
            )}
          </form>
        )}
      </div>

      {/* TARJETA 2: SUBIR FOTO */}
      <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl mt-8">
        <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
          Catálogo
        </p>
        <h2 className="text-xl font-extrabold mb-5">Subir foto de figura</h2>

        <form onSubmit={manejarSubidaFoto} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-zinc-300 mb-2">
              Elige la figura
            </label>
           <select
  value={figuraSeleccionadaId}
  onChange={(e) => setFiguraSeleccionadaId(e.target.value)}
  className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
>
  {productos.length === 0 ? (
    <option value="">No hay figuras cargadas</option>
  ) : (
    productos.map((prod) => (
      <option key={prod.id} value={prod.id}>
        {prod.nombre || `Figura #${prod.id}`}
      </option>
    ))
  )}
</select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-zinc-300 mb-2">
              Archivo de imagen
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setArchivoFoto(e.target.files?.[0] || null)}
              className="w-full text-sm text-zinc-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-zinc-800 file:text-amber-400 hover:file:bg-zinc-700 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={subiendoFoto}
            className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
          >
            {subiendoFoto ? "Subiendo foto..." : "Subir y guardar foto"}
          </button>

          {mensajeFoto && (
            <p className="text-sm font-medium text-emerald-400 text-center pt-1">
              {mensajeFoto}
            </p>
            
          )}
        </form>
      </div>
    </main>
  );
}