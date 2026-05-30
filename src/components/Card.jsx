import axios from "axios";
import "./Card.css";
import { Link, useNavigate } from "react-router";
import { API_URL } from "../constants";

export default function Card({
  texto = "valor por defecto",
  imagen,
  titulo,
  children,
  cityId,
}) {
  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmDelete = confirm("Seguro que quieres borrar?");

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${cityId}`);
      navigate(0);
    } catch (error) {
      alert("Error al intentar borrar la ciudad" + error.message);
    }
  };

  return (
    <div className="card">
      {imagen && <img src={imagen} alt={titulo} className="img" />}

      <h2>{titulo}</h2>
      <p>{texto}</p>
      <button onClick={handleDelete}>Eliminar</button>
      <Link to={`/cities/${cityId}`}>Detalle</Link>

      {children}
    </div>
  );
}
