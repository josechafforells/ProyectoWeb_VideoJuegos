import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import detalles from "../data/detalles.json";
import { juegos, precioFinal } from "../data/juegos";
import { useCarrito } from "../context/CarritoContext";
import { useFavoritos } from "../context/FavoritosContext";
import GameCard from "../components/GameCard";
import { img } from "../utils/img";

const CATEGORIAS = {
  shooter: "Shooter", aventura: "Aventura", deportes: "Deportes",
  rpg: "RPG", supervivencia: "Supervivencia", moba: "MOBA",
};
const ICONOS = {
  pc: "fa-solid fa-gamepad", ps: "fa-brands fa-playstation",
  xbox: "fa-brands fa-xbox", switch: "fa-brands fa-nintendo-switch",
};
const NOMBRES_PLAT = { pc: "PC", ps: "PlayStation", xbox: "Xbox", switch: "Switch" };

export default function Detalle() {
  const { id } = useParams();
  const d = detalles[id];
  const juego = juegos.find((j) => j.id === id);
  const { agregar } = useCarrito();
  const { esFavorito, alternar } = useFavoritos();
  const [agregado, setAgregado] = useState(false);

  // Título de la pestaña del navegador según el juego
  useEffect(() => {
    if (!d) return;
    document.title = `${d.titulo} | Nexus Games`;
    return () => { document.title = "Nexus Games | Tienda de Videojuegos"; };
  }, [d]);

  if (!d) {
    return (
      <main className="main-content">
        <div className="detalle">
          <h1 className="det-titulo">Juego no encontrado</h1>
          <p className="det-texto">No tenemos información de este videojuego.</p>
          <Link to="/todos" className="det-btn det-btn-principal">Ver todos los juegos</Link>
        </div>
      </main>
    );
  }

  const final = juego?.precio ? precioFinal(juego) : 0;
  const proximo = juego?.estado === "proximo";
  const enOferta = (juego?.descuento || 0) > 0;
  const comprable = Boolean(juego) && !proximo && final > 0;
  const fav = esFavorito(id);

  const onAgregar = () => {
    agregar(juego, final);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 900);
  };

  const ficha = [
    ["fa-solid fa-code", "Desarrollador", d.ficha?.desarrollador],
    ["fa-solid fa-building", "Editor", d.ficha?.editor],
    ["fa-solid fa-calendar-days", "Año de lanzamiento", d.ficha?.anio],
    ["fa-solid fa-tags", "Género", d.ficha?.genero],
    ["fa-solid fa-gamepad", "Plataformas", d.ficha?.plataformas],
  ].filter(([, , valor]) => valor);

  // Juegos de la misma categoría
  const relacionados = juego
    ? juegos
      .filter((j) => j.id !== id && detalles[j.id] && j.categorias?.some((c) => juego.categorias?.includes(c)))
      .slice(0, 3)
    : [];

  const estiloHero = juego?.imagen ? { "--portada": `url("${img(juego.imagen)}")` } : undefined;

  return (
    <main className="main-content">
      <div className="detalle">
        <nav className="det-breadcrumb" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link>
          <span>/</span>
          <Link to="/todos">Videojuegos</Link>
          <span>/</span>
          <span>{d.titulo}</span>
        </nav>

        {/* ===== Cabecera: portada + datos de compra ===== */}
        <section className="det-hero" style={estiloHero}>
          {juego?.imagen && <img className="det-portada" src={img(juego.imagen)} alt={d.titulo} />}

          <div className="det-info">
            <h1 className="det-titulo">{d.titulo}</h1>

            {juego?.categorias?.length > 0 && (
              <div className="det-chips">
                {juego.categorias.map((c) => (
                  <Link key={c} to={`/categoria/${c}`} className="det-chip">{CATEGORIAS[c] || c}</Link>
                ))}
              </div>
            )}

            {proximo && (
              <p className="det-proximo">
                <i className="fa-solid fa-clock"></i> Próximamente · Lanzamiento: {juego.lanzamiento}
              </p>
            )}

            {!proximo && juego?.gratis && (
              <div className="det-precio"><span className="det-precio-final">Gratis</span></div>
            )}

            {comprable && (
              <div className="det-precio">
                <span className="det-precio-final">S/ {final.toFixed(2)}</span>
                {enOferta && (
                  <>
                    <span className="det-precio-antes">S/ {juego.precio.toFixed(2)}</span>
                    <span className="det-descuento">-{juego.descuento}%</span>
                  </>
                )}
              </div>
            )}

            {juego?.precios && (
              <div>
                <small className="det-nota">Precios por plataforma</small>
                <div className="det-plataformas">
                  {Object.entries(juego.precios).map(([plat, valor]) => (
                    <span className="det-plat" key={plat}>
                      <i className={ICONOS[plat]}></i> {NOMBRES_PLAT[plat] || plat}: S/ {valor.toFixed(2)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {juego && (
              <div className="det-acciones">
                {comprable && (
                  <button type="button" className="det-btn det-btn-principal" onClick={onAgregar}>
                    {agregado
                      ? <><i className="fa-solid fa-check"></i> Agregado</>
                      : <><i className="fa-solid fa-cart-plus"></i> Agregar al carrito</>}
                  </button>
                )}
                <button type="button" className="det-btn det-btn-sec" aria-pressed={fav} onClick={() => alternar(id)}>
                  {fav ? "♥ En favoritos" : "♡ Agregar a favoritos"}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ===== Video ===== */}
        {d.video && (
          <section className="det-seccion">
            <h2><i className="fa-solid fa-circle-play"></i> Video</h2>
            <div className="det-video">
              <iframe
                src={d.video}
                title={d.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </section>
        )}

        {/* ===== Descripción ===== */}
        <section className="det-seccion">
          <h2><i className="fa-solid fa-align-left"></i> Descripción</h2>
          <p className="det-texto">{d.descripcion}</p>
        </section>

        {/* Tabla Reqerimientos*/}

        <section className="detalle-tabla">
          <h3>Requisitos Básicos</h3>
          <table>
            <thead>
              <tr>
                <th>Dato</th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sistema</td>
                <td>Windows 10 / 11 64 bit</td>
              </tr>
              <tr>
                <td>Graficos</td>
                <td>OpenGL 2.0</td>
              </tr>
              <tr>
                <td>RAM</td>
                <td>32 GB</td>
              </tr>
              <tr>
                <td>Almacenamiento</td>
                <td>2GB </td>
              </tr>
            </tbody>
          </table>
        </section>
        {/* ===== Ficha técnica ===== */}
        {ficha.length > 0 && (
          <section className="det-seccion">
            <h2><i className="fa-solid fa-circle-info"></i> Información del juego</h2>
            <div className="det-ficha">
              {ficha.map(([icono, etiqueta, valor]) => (
                <div className="det-ficha-item" key={etiqueta}>
                  <i className={icono}></i>
                  <div>
                    <small>{etiqueta}</small>
                    <strong>{valor}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ===== Relacionados ===== */}
        {relacionados.length > 0 && (
          <section className="det-seccion">
            <h2><i className="fa-solid fa-fire"></i> También te puede gustar</h2>
            <div className="games-grid">
              {relacionados.map((j) => <GameCard key={j.id} juego={j} />)}
            </div>
          </section>
        )}

        <Link to="/todos" className="det-btn det-btn-sec det-volver">
          <i className="fa-solid fa-arrow-left"></i> Volver al catálogo
        </Link>
      </div>
    </main>
  );
}