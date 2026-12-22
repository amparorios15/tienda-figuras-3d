"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const CATEGORIAS_BASE = ["Anime", "Articuladas", "Llaveros", "Temporada"];

function extraerRutaStorage(urlImagen) {
  if (!urlImagen) return null;
  const marcador = "/object/public/figuras-3d/";
  const idx = urlImagen.indexOf(marcador);
  if (idx === -1) return null;
  return decodeURIComponent(urlImagen.slice(idx + marcador.length).split("?")[0]);
}

export default function AdminPage() {
  const [sesion, setSesion] = useState(null);
  const [listoParaLogin, setListoParaLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorLogin, setErrorLogin] = useState("");
  const [iniciandoSesion, setIniciandoSesion] = useState(false);

  const [seccionActiva, setSeccionActiva] = useState("temporadas");

  const [categorias, setCategorias] = useState([]);
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [mensajeCategoria, setMensajeCategoria] = useState("");
  const [eliminandoCategoria, setEliminandoCategoria] = useState("");

  const [temas, setTemas] = useState([]);
  const [seleccionadoId, setSeleccionadoId] = useState("");
  const [textoBanner, setTextoBanner] = useState("");
  const [mostrarEfecto, setMostrarEfecto] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const [productos, setProductos] = useState([]);
  const [figuraSeleccionadaId, setFiguraSeleccionadaId] = useState("");
  const [archivoFoto, setArchivoFoto] = useState(null);
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [mensajeFoto, setMensajeFoto] = useState("");

  const [figuraEditarId, setFiguraEditarId] = useState("");
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoPrecio, setNuevoPrecio] = useState("");
  const [nuevaAltura, setNuevaAltura] = useState("");
  const [nuevoStock, setNuevoStock] = useState("0");
  const [nuevaCategoriaFigura, setNuevaCategoriaFigura] = useState("");
  const [nuevaDescripcion, setNuevaDescripcion] = useState("");
  const [guardandoEdicion, setGuardandoEdicion] = useState(false);
  const [eliminandoFigura, setEliminandoFigura] = useState(false);
  const [mensajeEdicion, setMensajeEdicion] = useState("");

  const [nombreNueva, setNombreNueva] = useState("");
  const [precioNueva, setPrecioNueva] = useState("");
  const [alturaNueva, setAlturaNueva] = useState("");
  const [stockNueva, setStockNueva] = useState("1");
  const [categoriaNueva, setCategoriaNueva] = useState("");
  const [descripcionNueva, setDescripcionNueva] = useState("");
  const [fotoNueva, setFotoNueva] = useState(null);
  const [guardandoNueva, setGuardandoNueva] = useState(false);
  const [mensajeNueva, setMensajeNueva] = useState("");

  const recargarProductos = async () => {
    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      throw new Error(`No se pudo actualizar la lista: ${error.message}`);
    }

    const lista = data || [];
    setProductos(lista);
    return lista;
  };

  useEffect(() => {
    let activo = true;

    supabase.auth.getSession().then(({ data }) => {
      if (activo) {
        setSesion(data?.session || null);
        setListoParaLogin(true);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (activo) {
        setSesion(session || null);
      }
    });

    return () => {
      activo = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!sesion) return;
    let activo = true;

    async function cargarDatos() {
      setCargando(true);

      const [{ data: dataTemas }, { data: dataProductos }, catsRes] = await Promise.all([
        supabase.from("configuracion_tienda").select("*").order("id", { ascending: true }),
        supabase.from("productos").select("*").order("id", { ascending: true }),
        supabase.from("categorias").select("id, nombre").order("nombre", { ascending: true }),
      ]);

      if (!activo) return;

      if (dataTemas && dataTemas.length > 0) {
        setTemas(dataTemas);
        const actual = dataTemas.find((t) => t.activo) || dataTemas[0];
        setSeleccionadoId(String(actual.id));
        setTextoBanner(actual.texto_banner ?? "");
        setMostrarEfecto(Boolean(actual.mostrar_efecto));
      }

      const listaProductos = dataProductos || [];
      setProductos(listaProductos);
      if (listaProductos.length > 0) {
        setFiguraSeleccionadaId((prev) => prev || String(listaProductos[0].id));
      }

      const mapaCats = new Map();
      if (!catsRes.error && catsRes.data) {
        for (const c of catsRes.data) {
          const nombre = (c.nombre || "").trim();
          if (nombre) mapaCats.set(nombre.toLowerCase(), { id: c.id, nombre });
        }
      }
      for (const p of listaProductos) {
        const nombre = (p.categoria || "").trim();
        if (nombre && !mapaCats.has(nombre.toLowerCase())) {
          mapaCats.set(nombre.toLowerCase(), { id: null, nombre });
        }
      }
      for (const base of CATEGORIAS_BASE) {
        if (!mapaCats.has(base.toLowerCase())) {
          mapaCats.set(base.toLowerCase(), { id: null, nombre: base });
        }
      }

      setCategorias(
        Array.from(mapaCats.values()).sort((a, b) => a.nombre.localeCompare(b.nombre))
      );

      setCargando(false);
    }

    cargarDatos();
    return () => {
      activo = false;
    };
  }, [sesion]);

  const obtenerSiguienteNumeroCodigo = () => {
    const usados = new Set(
      productos
        .map((p) => Number(String(p.codigo ?? "").trim()))
        .filter((n) => Number.isInteger(n) && n > 0)
    );

    let candidato = 1;
    while (usados.has(candidato)) {
      candidato += 1;
    }
    return candidato;
  };

  const subirImagenStorage = async (archivo, prefijo) => {
    const extension = archivo.name.split(".").pop()?.toLowerCase() || "jpg";
    const nombreArchivo = `${prefijo}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}.${extension}`;

    const { error: errorSubida } = await supabase.storage
      .from("figuras-3d")
      .upload(nombreArchivo, archivo, { cacheControl: "3600", upsert: false });

    if (errorSubida) {
      throw new Error(`No se pudo subir la imagen: ${errorSubida.message}`);
    }

    const { data: urlData } = supabase.storage
      .from("figuras-3d")
      .getPublicUrl(nombreArchivo);

    return urlData.publicUrl;
  };

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setIniciandoSesion(true);
    setErrorLogin("");

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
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
    setMensajeEdicion("");
    setMensajeNueva("");
    setMensajeCategoria("");
  };

  const manejarAgregarCategoria = async (e) => {
    e.preventDefault();
    const limpia = nuevaCategoria.trim();
    setMensajeCategoria("");
    if (!limpia) return;

    const existe = categorias.some((c) => c.nombre.toLowerCase() === limpia.toLowerCase());
    if (existe) {
      setMensajeCategoria("Esa categoría ya existe.");
      return;
    }

    const { data, error } = await supabase
      .from("categorias")
      .insert([{ nombre: limpia }])
      .select("id, nombre")
      .single();

    if (error) {
      setMensajeCategoria(`No se pudo guardar: ${error.message}`);
      return;
    }

    setCategorias((prev) =>
      [...prev, data].sort((a, b) => a.nombre.localeCompare(b.nombre))
    );
    setCategoriaNueva(data.nombre);
    setNuevaCategoria("");
    setMensajeCategoria(
      `Categoría "${data.nombre}" creada. Aparecerá en la tienda cuando tenga al menos 1 figura.`
    );
  };

  const manejarEliminarCategoria = async (cat) => {
    setMensajeCategoria("");
    setEliminandoCategoria(cat.nombre);

    try {
      const { error: errProd } = await supabase
        .from("productos")
        .update({ categoria: null })
        .ilike("categoria", cat.nombre);

      if (errProd) {
        throw new Error(`No se pudo limpiar productos: ${errProd.message}`);
      }

      if (cat.id != null) {
        const { error: errCat } = await supabase.from("categorias").delete().eq("id", cat.id);
        if (errCat) throw new Error(`No se pudo eliminar categoría: ${errCat.message}`);
      } else {
        await supabase.from("categorias").delete().ilike("nombre", cat.nombre);
      }

      setCategorias((prev) =>
        prev.filter((c) => c.nombre.toLowerCase() !== cat.nombre.toLowerCase())
      );

      if (categoriaNueva.toLowerCase() === cat.nombre.toLowerCase()) setCategoriaNueva("");
      if (nuevaCategoriaFigura.toLowerCase() === cat.nombre.toLowerCase()) {
        setNuevaCategoriaFigura("");
      }

      await recargarProductos();
      setMensajeCategoria(`Categoría "${cat.nombre}" eliminada.`);
    } catch (err) {
      setMensajeCategoria(err.message || "Error al eliminar la categoría.");
    } finally {
      setEliminandoCategoria("");
    }
  };

  const manejarCambioSelect = (e) => {
    const nuevoId = e.target.value;
    setSeleccionadoId(nuevoId);
    setMensaje("");

    const temaElegido = temas.find((t) => String(t.id) === nuevoId);
    if (temaElegido) {
      setTextoBanner(temaElegido.texto_banner ?? "");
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
            ? { ...t, activo: true, texto_banner: textoBanner, mostrar_efecto: mostrarEfecto }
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
      const urlPublica = await subirImagenStorage(archivoFoto, `figura-${figuraSeleccionadaId}`);
      const { error: errorDb } = await supabase
        .from("productos")
        .update({ imagen: urlPublica })
        .eq("id", Number(figuraSeleccionadaId));

      if (errorDb) throw new Error(`No se guardó en productos: ${errorDb.message}`);

      await recargarProductos();
      setArchivoFoto(null);
      e.target.reset();
      setMensajeFoto("¡Foto subida y vinculada a la figura!");
    } catch (err) {
      setMensajeFoto(err.message || "Ocurrió un error al subir la foto.");
    } finally {
      setSubiendoFoto(false);
    }
  };

  const manejarSeleccionEditar = (e) => {
    const id = e.target.value;
    setFiguraEditarId(id);
    setMensajeEdicion("");

    const figura = productos.find((p) => String(p.id) === String(id));
    setNuevoNombre(figura?.nombre ?? "");
    setNuevoPrecio(figura?.precio ?? "");
    setNuevaAltura(figura?.altura ?? "");
    setNuevoStock(String(figura?.stock ?? 0));
    setNuevaCategoriaFigura(figura?.categoria ?? "");
    setNuevaDescripcion(figura?.descripcion ?? "");
  };

  const manejarGuardarEdicion = async (e) => {
    e.preventDefault();
    if (!figuraEditarId) {
      setMensajeEdicion("Selecciona una figura primero.");
      return;
    }

    setGuardandoEdicion(true);
    setMensajeEdicion("");

    try {
      const precioTexto = String(nuevoPrecio ?? "").trim();
      const precioNumerico = precioTexto === "" ? null : Number(precioTexto);
      if (precioNumerico !== null && (Number.isNaN(precioNumerico) || precioNumerico < 0)) {
        throw new Error("Ingresa un precio válido o déjalo vacío.");
      }

      const alturaValor = nuevaAltura === "" ? null : Number(nuevaAltura);
      if (alturaValor !== null && (Number.isNaN(alturaValor) || alturaValor < 0)) {
        throw new Error("Ingresa una altura válida.");
      }

      const stockNumerico =
        nuevoStock === "" ? 0 : Math.max(0, Math.floor(Number(nuevoStock)));
      if (Number.isNaN(stockNumerico)) throw new Error("Ingresa un stock válido.");

      const descripcionLimpia = nuevaDescripcion.trim() || null;
      const categoriaLimpia = nuevaCategoriaFigura.trim() || null;

      const { error } = await supabase
        .from("productos")
        .update({
          nombre: nuevoNombre.trim(),
          precio: precioNumerico,
          altura: alturaValor,
          stock: stockNumerico,
          categoria: categoriaLimpia,
          descripcion: descripcionLimpia,
        })
        .eq("id", Number(figuraEditarId));

      if (error) throw new Error(`No se pudo actualizar: ${error.message}`);

      await recargarProductos();
      setMensajeEdicion("¡Cambios, stock y categoría guardados!");
    } catch (err) {
      setMensajeEdicion(err.message || "Ocurrió un error al guardar.");
    } finally {
      setGuardandoEdicion(false);
    }
  };

  const manejarEliminarFigura = async (id) => {
    if (!id) return;

    const figura = productos.find((p) => String(p.id) === String(id));
    const etiqueta = figura ? `#${figura.codigo || figura.id} — ${figura.nombre}` : "esta figura";
    const confirmar = window.confirm(
      `¿Eliminar ${etiqueta}? Se borrará del catálogo y no se puede deshacer.`
    );
    if (!confirmar) return;

    setEliminandoFigura(true);
    setMensajeEdicion("");

    try {
      const idFiltro = figura?.id ?? id;

      const { data: borrados, error } = await supabase
        .from("productos")
        .delete()
        .eq("id", idFiltro)
        .select("id");

      if (error) throw new Error(`No se pudo eliminar: ${error.message}`);
      if (!borrados || borrados.length === 0) {
        throw new Error(
          "Supabase no borró la fila (revisa la política RLS DELETE en productos)."
        );
      }

      const rutaStorage = extraerRutaStorage(figura?.imagen);
      if (rutaStorage) {
        await supabase.storage.from("figuras-3d").remove([rutaStorage]);
      }

      const lista = await recargarProductos();

      setFiguraEditarId("");
      setNuevoNombre("");
      setNuevoPrecio("");
      setNuevaAltura("");
      setNuevoStock("0");
      setNuevaCategoriaFigura("");
      setNuevaDescripcion("");

      if (String(figuraSeleccionadaId) === String(id)) {
        setFiguraSeleccionadaId(lista[0] ? String(lista[0].id) : "");
      }

      setMensajeEdicion(`Figura "${figura?.nombre || id}" eliminada del catálogo.`);
    } catch (err) {
      setMensajeEdicion(err.message || "Error al eliminar la figura.");
    } finally {
      setEliminandoFigura(false);
    }
  };

  const manejarAgregarIndividual = async (e) => {
    e.preventDefault();
    setGuardandoNueva(true);
    setMensajeNueva("");

    try {
      const precioTexto = String(precioNueva ?? "").trim();
      const precioNum = precioTexto === "" ? null : Number(precioTexto);
      if (!nombreNueva.trim() || (precioNum !== null && (Number.isNaN(precioNum) || precioNum < 0))) {
        throw new Error("Revisa el nombre o el precio (déjalo vacío para consultar).");
      }

      const alturaVal = alturaNueva === "" ? null : Number(alturaNueva);
      if (alturaVal !== null && (Number.isNaN(alturaVal) || alturaVal < 0)) {
        throw new Error("Ingresa una altura válida.");
      }

      const stockVal =
        stockNueva === "" ? 0 : Math.max(0, Math.floor(Number(stockNueva)));
      if (Number.isNaN(stockVal)) throw new Error("Ingresa un stock válido.");

      let urlImagen = null;
      if (fotoNueva) {
        urlImagen = await subirImagenStorage(fotoNueva, "nueva-figura");
      }

      const codigoGenerado = String(obtenerSiguienteNumeroCodigo());
      const categoriaLimpia = categoriaNueva.trim() || null;

      const { data, error } = await supabase
        .from("productos")
        .insert([
          {
            codigo: codigoGenerado,
            nombre: nombreNueva.trim(),
            precio: precioNum,
            altura: alturaVal,
            stock: stockVal,
            categoria: categoriaLimpia,
            descripcion: descripcionNueva.trim() || null,
            imagen: urlImagen,
          },
        ])
        .select()
        .single();

      if (error) throw new Error(`No se pudo crear la figura: ${error.message}`);

      await recargarProductos();
      setFiguraSeleccionadaId(String(data.id));
      setNombreNueva("");
      setPrecioNueva("");
      setAlturaNueva("");
      setStockNueva("1");
      setCategoriaNueva("");
      setDescripcionNueva("");
      setFotoNueva(null);
      e.target.reset();
      setMensajeNueva(
        categoriaLimpia
          ? `¡Figura #${codigoGenerado} agregada en "${categoriaLimpia}"!`
          : `¡Figura #${codigoGenerado} agregada al catálogo!`
      );
    } catch (err) {
      setMensajeNueva(err.message || "Error al agregar la figura.");
    } finally {
      setGuardandoNueva(false);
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
            <p className="text-sm text-zinc-400 py-4">Verificando sesión...</p>
          ) : (
            <form onSubmit={iniciarSesion} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-1.5">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  required
                  value={email ?? ""}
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
                  value={password ?? ""}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {errorLogin && <p className="text-xs font-medium text-rose-400">{errorLogin}</p>}

              <button
                type="submit"
                disabled={iniciandoSesion}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
              >
                {iniciandoSesion ? "Entrando..." : "Iniciar sesión"}
              </button>
            </form>
          )}

          <Link
            href="/"
            className="block text-center text-xs text-zinc-400 hover:text-zinc-200 mt-5 transition"
          >
            ← Volver a la tienda
          </Link>
        </div>
      </main>
    );
  }

  const estiloPestana = (activa) =>
    activa
      ? "px-2.5 py-2.5 rounded-xl bg-amber-400 text-zinc-950 font-extrabold text-xs transition cursor-pointer"
      : "px-2.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 font-semibold text-xs transition cursor-pointer";

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-4 py-10">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
              Panel de Control
            </p>
            <h1 className="text-2xl font-extrabold">Admin Tienda 3D</h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Figuras en catálogo:{" "}
              <span className="text-amber-400 font-bold">{productos.length}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-3 py-2 rounded-xl transition"
            >
              Ver tienda
            </Link>
            <button
              type="button"
              onClick={cerrarSesion}
              className="text-xs font-semibold bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30 px-3 py-2 rounded-xl transition cursor-pointer"
            >
              Salir
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            type="button"
            onClick={() => setSeccionActiva("temporadas")}
            className={estiloPestana(seccionActiva === "temporadas")}
          >
            Temporadas
          </button>
          <button
            type="button"
            onClick={() => setSeccionActiva("nueva")}
            className={estiloPestana(seccionActiva === "nueva")}
          >
            Agregar figura
          </button>
          <button
            type="button"
            onClick={() => setSeccionActiva("categorias")}
            className={estiloPestana(seccionActiva === "categorias")}
          >
            Categorías
          </button>
          <button
            type="button"
            onClick={() => setSeccionActiva("foto")}
            className={estiloPestana(seccionActiva === "foto")}
          >
            Subir foto
          </button>
          <button
            type="button"
            onClick={() => setSeccionActiva("editar")}
            className={estiloPestana(seccionActiva === "editar")}
          >
            Editar figura
          </button>
        </div>

        {seccionActiva === "temporadas" && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
            <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
              Apariencia
            </p>
            <h2 className="text-xl font-extrabold mb-5">Temporadas de la Tienda</h2>

            {cargando ? (
              <p className="text-sm text-zinc-400">Cargando...</p>
            ) : (
              <form onSubmit={guardarTemporada} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-zinc-300 mb-2">
                    Elige la temporada o festivo
                  </label>
                  <select
                    value={seleccionadoId ?? ""}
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
                    value={textoBanner ?? ""}
                    onChange={(e) => setTextoBanner(e.target.value)}
                    placeholder="Ej: 🎆 ¡Feliz Año Nuevo! Figuras 3D a todo color"
                    className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <label className="flex items-center gap-3 bg-zinc-800/70 border border-zinc-700/80 rounded-xl p-3.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(mostrarEfecto)}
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
        )}

        {seccionActiva === "nueva" && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                Catálogo
              </p>
              <h2 className="text-xl font-extrabold">Agregar figura nueva</h2>
              <p className="text-xs text-zinc-400 mt-1">
                Próximo código automático:{" "}
                <span className="text-amber-400 font-bold">
                  {String(obtenerSiguienteNumeroCodigo()).padStart(2, "0")}
                </span>
              </p>
            </div>

            <form onSubmit={manejarAgregarIndividual} className="space-y-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Nombre</label>
                <input
                  type="text"
                  required
                  value={nombreNueva ?? ""}
                  onChange={(e) => setNombreNueva(e.target.value)}
                  placeholder="Ej: Dragón articulado PLA"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm text-zinc-400 mb-1">Precio (S/)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={precioNueva ?? ""}
                    onChange={(e) => setPrecioNueva(e.target.value)}
                    placeholder="Vacío = consultar"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-1">Altura (cm)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={alturaNueva ?? ""}
                    onChange={(e) => setAlturaNueva(e.target.value)}
                    placeholder="15"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-1">Stock</label>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    value={stockNueva ?? "1"}
                    onChange={(e) => setStockNueva(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-1">Categoría (opcional)</label>
                <select
                  value={categoriaNueva ?? ""}
                  onChange={(e) => setCategoriaNueva(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                >
                  <option value="">Sin categoría</option>
                  {categorias.map((c) => (
                    <option key={c.nombre} value={c.nombre}>
                      {c.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-1">
                  Texto debajo del título
                </label>
                <input
                  type="text"
                  value={descripcionNueva ?? ""}
                  onChange={(e) => setDescripcionNueva(e.target.value)}
                  placeholder="Ej: Multicolor PLA · Envíos a todo el Perú"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-1">Foto (opcional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFotoNueva(e.target.files?.[0] || null)}
                  className="w-full text-sm text-zinc-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-zinc-800 file:text-amber-400 hover:file:bg-zinc-700 cursor-pointer"
                />
              </div>

              <button
                type="submit"
                disabled={guardandoNueva}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
              >
                {guardandoNueva ? "Guardando..." : "Crear figura"}
              </button>
            </form>

            {mensajeNueva && (
              <p className="text-sm font-medium text-emerald-400 text-center">{mensajeNueva}</p>
            )}
          </div>
        )}

        {seccionActiva === "categorias" && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                Organización
              </p>
              <h2 className="text-xl font-extrabold">Categorías del catálogo</h2>
              <p className="text-xs text-zinc-400 mt-1">
                En la tienda solo se muestran las pestañas con al menos 1 figura.
              </p>
            </div>

            <form onSubmit={manejarAgregarCategoria} className="flex gap-2">
              <input
                type="text"
                value={nuevaCategoria ?? ""}
                onChange={(e) => setNuevaCategoria(e.target.value)}
                placeholder="Ej: Navidad, Colección, Regalos"
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-3.5 py-2 text-sm text-zinc-100 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
              >
                Agregar
              </button>
            </form>

            <div className="space-y-2">
              {categorias.map((c) => {
                const cantidad = productos.filter(
                  (prod) =>
                    (prod.categoria || "").trim().toLowerCase() === c.nombre.toLowerCase()
                ).length;

                return (
                  <div
                    key={c.nombre}
                    className="flex items-center justify-between bg-zinc-800/80 border border-zinc-700/80 rounded-xl px-3.5 py-2"
                  >
                    <div className="text-sm font-medium text-zinc-100">
                      {c.nombre}{" "}
                      <span className="text-xs text-zinc-400">
                        ({cantidad} {cantidad === 1 ? "figura" : "figuras"})
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={eliminandoCategoria === c.nombre}
                      onClick={() => manejarEliminarCategoria(c)}
                      className="text-xs font-semibold text-rose-400 hover:text-rose-300 disabled:opacity-50 px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/25 transition cursor-pointer"
                    >
                      {eliminandoCategoria === c.nombre ? "Borrando..." : "Eliminar"}
                    </button>
                  </div>
                );
              })}
            </div>

            {mensajeCategoria && (
              <p className="text-sm font-medium text-emerald-400">{mensajeCategoria}</p>
            )}
          </div>
        )}

        {seccionActiva === "foto" && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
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
                  value={figuraSeleccionadaId ?? ""}
                  onChange={(e) => setFiguraSeleccionadaId(e.target.value)}
                  className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  {productos.length === 0 ? (
                    <option value="">No hay figuras cargadas</option>
                  ) : (
                    productos.map((prod, i) => {
                      const numeroWeb = String(i + 1).padStart(2, "0");
                      return (
                        <option key={prod.id} value={prod.id}>
                          #{numeroWeb} — {prod.nombre || `Figura #${prod.id}`}
                        </option>
                      );
                    })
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
        )}

        {seccionActiva === "editar" && (
          <form
            onSubmit={manejarGuardarEdicion}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4"
          >
            <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
              Catálogo
            </p>
            <h2 className="text-xl font-extrabold text-zinc-100">
              Editar nombre, precio, altura, stock, categoría y texto
            </h2>

            <div>
              <label className="block text-sm text-zinc-400 mb-1">Selecciona una figura</label>
              <select
                value={figuraEditarId ?? ""}
                onChange={manejarSeleccionEditar}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
              >
                <option value="">-- Elige una figura --</option>
                {productos.map((p, i) => {
                  const numeroWeb = String(i + 1).padStart(2, "0");
                  const precioEtiqueta =
                    p.precio === null || p.precio === undefined || p.precio === ""
                      ? "Consultar precio"
                      : `S/ ${p.precio}`;
                  return (
                    <option key={p.id} value={p.id}>
                      #{numeroWeb} — {p.nombre} — {precioEtiqueta} (Stock: {p.stock ?? 0})
                    </option>
                  );
                })}
              </select>
            </div>

            {figuraEditarId && (
              <>
                <div>
                  <label className="block text-sm text-zinc-400 mb-1">Nuevo nombre</label>
                  <input
                    type="text"
                    value={nuevoNombre ?? ""}
                    onChange={(e) => setNuevoNombre(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm text-zinc-400 mb-1">Precio (S/)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={nuevoPrecio ?? ""}
                      onChange={(e) => setNuevoPrecio(e.target.value)}
                      placeholder="Vacío = consultar"
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-zinc-400 mb-1">Altura (cm)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={nuevaAltura ?? ""}
                      onChange={(e) => setNuevaAltura(e.target.value)}
                      placeholder="15"
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-zinc-400 mb-1">Stock</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={nuevoStock ?? "0"}
                      onChange={(e) => setNuevoStock(e.target.value)}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-1">Categoría (opcional)</label>
                  <select
                    value={nuevaCategoriaFigura ?? ""}
                    onChange={(e) => setNuevaCategoriaFigura(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                  >
                    <option value="">Sin categoría</option>
                    {categorias.map((c) => (
                      <option key={c.nombre} value={c.nombre}>
                        {c.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-1">
                    Texto debajo del título
                  </label>
                  <input
                    type="text"
                    value={nuevaDescripcion ?? ""}
                    onChange={(e) => setNuevaDescripcion(e.target.value)}
                    placeholder="Ej: PLA multicolor · Envíos a todo el Perú"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-zinc-100"
                  />
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={guardandoEdicion || eliminandoFigura}
                    className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold py-2.5 rounded-xl transition cursor-pointer"
                  >
                    {guardandoEdicion ? "Guardando..." : "Guardar cambios"}
                  </button>

                  <button
                    type="button"
                    disabled={eliminandoFigura || guardandoEdicion}
                    onClick={() => manejarEliminarFigura(figuraEditarId)}
                    className="w-full bg-rose-500/15 hover:bg-rose-500/25 disabled:opacity-50 text-rose-400 border border-rose-500/30 font-bold py-2.5 rounded-xl transition cursor-pointer"
                  >
                    {eliminandoFigura ? "Eliminando..." : "Eliminar figura"}
                  </button>
                </div>
              </>
            )}

            {mensajeEdicion && <p className="text-sm text-amber-400">{mensajeEdicion}</p>}
          </form>
        )}
      </div>
    </main>
  );
}