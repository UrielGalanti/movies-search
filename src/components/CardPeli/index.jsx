import "./CardPeli.css";
import imgError from "../../assets/error.png"

export default function CardPeli({ item, onSelect }) {
  const posterUrl = item.Poster && item.Poster !== "N/A" 
    ? item.Poster 
    : imgError;

  const typeTranslation = {
    movie: "Película",
    series: "Serie",
    episode: "Episodio"
  };

  return (
    <div className="card-peli" onClick={onSelect}>
      <div className="card-poster">
        <img src={posterUrl} alt={item.Title || "Sin título"} />
      </div>
      <div className="card-info">
        <h3>{item.Title || "Título no disponible"}</h3>
        <p className="card-year">{item.Year || "Año desconocido"}</p>
        <span className="card-type">
          {typeTranslation[item.Type] || item.Type || "Desconocido"}
        </span>
      </div>
    </div>
  );
}