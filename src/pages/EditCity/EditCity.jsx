import axios from "axios";
import { use, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { API_URL } from "../../constants";

export default function EditCity() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [description, setDescription] = useState("");

  const [title, setTitle] = useState("");

  const [imageURL, setImageUrl] = useState("");

  const [loading, setLoading] = useState(true);

const [isEditing, setIsEditing] = useState();

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleImageChange = (e) => {
    setImageUrl(e.target.value);
  };

  const handleSave = async () => {
    const newCity = {
        image: imageURL,
        name: title,
        description: description,
      };
      setIsEditing(true);

      try {
        await axios.put(`${API_URL}/${id}`, newCity);

        navigate(`/Cities/${id}`);
      } catch (error) {
        //Si retorna error el catch lo captura y lo muestra
        alert("Error al editar la ciudad" + error.message);
      } finally {
        setIsEditing(false);
      }


  };

  useEffect(() => {
    async function getCity() {
      try {
        const res = await axios.get(`${API_URL}/${id}`);
        const city = res.data

        setImageUrl(city.image);
        setTitle(city.name);
        setDescription(city.description);
        
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    getCity();
  }, [id]);

  return (
    <div className="edit-city">
      {loading ? (
        <h2>Cargando ...</h2>
      ) : (
        <>
          <div>
            <input
              type="text"
              placeholder="imageURL"
              onChange={handleImageChange}
              value={imageURL}
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Titulo"
              onChange={handleTitleChange}
              value={title}
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Descripcion"
              onChange={handleDescriptionChange}
              value={description}
            />
          </div>

          <button onClick={handleSave} disabled= {isEditing}>Guardar</button>

          <Link to={`/cities/${id}`}>Volver</Link>
        </>
      )}
    </div>
  );
}
