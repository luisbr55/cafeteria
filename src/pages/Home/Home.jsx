import "./Home.css";

import Card from "../../components/Card";
import { useEffect, useState } from "react";
import axios from "axios";
import {API_URL} from "../../constants"

/*const CITIES = [
  {
    image: "https://picsum.photos/200/300",
    name: "Buenos Aires",
    description: "Una ciudad muy bella en Argentina",
  },
  {
    image: "https://picsum.photos/200/300",
    name: "Montevideo",
    description: "Una ciudad muy bella en Uruguay",
  },
  {
    image: "https://picsum.photos/200/300",
    name: "Sao Paulo",
    description: "Una ciudad buito bela no Brazil",
  },
];*/

export default function Home() {
  const [cities, setCities] = useState([]);

  const [description, setDescription] = useState("");

  const [title, setTitle] = useState("");

  const [imageURL, setImageUrl] = useState("");

  const [isLoading, setIsLoading] = useState(true);

  const [isCreating, setIsCreating] = useState(false);

 

  useEffect(() => {
    setTimeout(() => {
      //setCities(CITIES);
      setIsLoading(false);
    }, 2000);

    async function getCities() {
      const res = await axios.get(API_URL);
      const cities = res.data;
      console.log(cities);

      setCities(cities);
      setIsLoading(false);
    }
    getCities();
  }, []);

  const handleClick = async () => {
    //Enviar la citi a la BD

    if (!imageURL || !title || !description) {
      alert("Por favor completa los campos");
    } else {
      const newCity = {
        image: imageURL,
        name: title,
        description: description,
      };
      setIsCreating(true);

      try {
        await axios.post(API_URL, newCity);

        const newCities = [...cities, newCity];

        setCities(newCities);

        alert("Ciudad creada correctamente");
      } catch (error) {
        //Si retorna error el catch lo captura y lo muestra
        alert("Error al agregar la ciudad" + error.message);
      } finally {
        setIsCreating(false);
      }
    }
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleImageChange = (e) => {
    setImageUrl(e.target.value);
  };

  return (
    <>
      <h1>Mi primer App React</h1>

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
      <button disabled={isCreating} onClick={handleClick}>
        Agregar Card
      </button>

      {isLoading ? (
        <h2>Cargando cards ...</h2>
      ) : (
        <div className="card-list">
          {cities.map((city, index) => (
            <Card
              titulo={city.name}
              texto={city.description}
              imagen={city.image}
              key={index}
              cityId={city.id}
            />
          ))}
        </div>
      )}
    </>
  );
}
