import { useParams, Link } from "react-router";
import "./CityDetail.css";
import { useEffect, useState } from "react";
import { API_URL } from "../../constants";
import axios from "axios";

export default function CityDetail() {
  const { id } = useParams();

  const [city, setCity] = useState({});
  const [loading, setloading] = useState(true);

  useEffect(() => {
    async function getCity() {
      try {
        const res = await axios.get(`${API_URL}/${id}`);

        setCity(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setloading(false);
      }
    }

    getCity();
  }, [id]);

  return (
    <div className="city-detail">
      {loading ? (
        <h2>Cargando ciudad...</h2>
      ) : (
        <>
          <h1>{city.name}</h1>
          <img src={city.image} alt="" />
          <h2>{city.description}</h2>
          <Link to={`/cities/${id}/edit`}>Editar</Link>
        </>
      )}
    </div>
  );
}
