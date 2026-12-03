import { useState } from "react";
import Catalogo from "../components/Catalogo";
import { juegos } from "../data/juegos";

const MARCAS = ["PLAYSTATION", "XBOX", "STEAM", "NINTENDO", "ACTIVISION", "ROCKSTAR GAMES", "EA SPORTS"];

export default function Home() {
  const [texto, setTexto] = useState("");
  const busqueda = texto.trim().toLocaleLowerCase();
  const lista = busqueda
    ? juegos.filter((j) => j.nombre.toLocaleLowerCase().includes(busqueda))
    : juegos.filter((j) => j.destacado);

  return (
    <>
      <div className="cinta-marcas">
        <div className="cinta-track">
          {[...MARCAS, ...MARCAS].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      <section className="hero">
        <h1 className="hero-title">Nexus Games Store</h1>
        <p className="hero-subtitle">
          Vive las historias más poderosas en primera persona con los mejores títulos del mercado.
        </p>
        <div className="home-search">
          <label htmlFor="buscador-inicio">Busca tu próximo videojuego</label>
          <div className="home-search-input">
            <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <input
              type="search"
              id="buscador-inicio"
              placeholder="Escribe el nombre de un juego"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
          </div>
        </div>
      </section>

      {busqueda && lista.length === 0 ? (
        <main className="main-content">
          <section className="section-container">
            <h2 className="section-title">Resultados de búsqueda</h2>
            <p>No se encontraron juegos con ese nombre.</p>
          </section>
        </main>
      ) : (
        <Catalogo
          titulo={busqueda ? "Resultados de búsqueda" : <><i className="fa-solid fa-star"></i> Juegos del Mes</>}
          lista={lista}
        />
      )}
    </>
  );
}
