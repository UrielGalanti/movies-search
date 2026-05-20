import { useState, useEffect } from "react";
import axios from "axios";
import Loader from "../Loader";
import ErrorMessage from "../ErrorMessage";
import imgError from "../../assets/error.png"
import "./DescPeli.css";

export default function DescPeli({ id, onClose }) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`https://www.omdbapi.com/?apikey=929b088c&i=${id}&plot=full`);
        if (response.data.Response === "True") {
          setDetail(response.data);
        } else {
          setError(response.data.Error || "No se pudo cargar el detalle.");
        }
      } catch (err) {
        setError("Ocurrió un error al conectar con el servidor.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) return <div className="modal-overlay"><Loader /></div>;
  if (error) return <div className="modal-overlay"><div className="modal-content"><button className="close-btn" onClick={onClose}>&times;</button><ErrorMessage message={error} /></div></div>;
  if (!detail) return null;

  const posterUrl = detail.Poster && detail.Poster !== "N/A"
    ? detail.Poster
    : imgError;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <div className="detail-container">
          <div className="detail-poster">
            <img src={posterUrl} alt={detail.Title} />
          </div>
          
          <div className="detail-info">
            <h2>{detail.Title || "Título no disponible"}</h2>
            <div className="detail-meta">
              <span>{detail.Year || "N/A"}</span>
              <span>{detail.Runtime || "N/A"}</span>
              <span>{detail.Language || "N/A"}</span>
            </div>
            
            <p><strong>Género:</strong> {detail.Genre || "N/A"}</p>
            <p><strong>Director:</strong> {detail.Director || "N/A"}</p>
            <p><strong>Actores:</strong> {detail.Actors || "N/A"}</p>
            <p><strong>País:</strong> {detail.Country || "N/A"}</p>
            
            {detail.imdbRating && detail.imdbRating !== "N/A" && (
              <div className="imdb-rating">
                <strong>⭐ IMDb Rating:</strong> {detail.imdbRating}/10
              </div>
            )}
            
            <div className="detail-plot">
              <h3>Sinopsis</h3>
              <p>{detail.Plot || "Sinopsis no disponible."}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}