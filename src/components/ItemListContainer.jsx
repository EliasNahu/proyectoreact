import "../css/ItemListContainer.css";
import { useState, useEffect } from "react";
import ItemList from "./ItemList.jsx";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../services/firebase.js";
import LoaderComponent from "./LoaderComponent.jsx";
import Error from "./Error.jsx";

function ItemListContainer({ greeting = "Bienvenido a A Gabarda" }) {
  const [items, setItems] = useState([]);
  const [loader, setLoader] = useState(true);
  const [error, setError] = useState(false);
  const { categoryId } = useParams();

  //FIREBASE
  useEffect(() => {
    //CONECTAR A NUESTRA COLL
    const productsCollection = categoryId
      ? query(collection(db, "productos"), where("category", "==", categoryId))
      : collection(db, "productos");
    //OBTENER LOS PRODUCTOS
    getDocs(productsCollection)
      .then((res) => {
        const list = res.docs.map((doc) => {
          return {
            id: doc.id,
            ...doc.data(),
          };
        });
        setItems(list);
        setError(false);
      })

      .catch(() => {
        setError(true);
      })

      .finally(() => {
        setLoader(false);
      });
  }, [categoryId]);

  return (
    <div className="ItemListContainer">
      <h2 className="Titulo">
        {categoryId ? <span className="text-capitalize">{categoryId}</span> : greeting}
      </h2>
      {loader ? (
        <LoaderComponent
          text={categoryId ? "Cargando Categorias..." : "Cargando Productos"}
        />
      ) : error ? (
        <Error titulo="Error al cargar los productos" />
      ) : (
        items.length === 0 ? (
  <p className="text-center">No hay productos en esta categoría.</p>
) : (
  <ItemList items={items} />
)
      )}
    </div>
  );
}

export default ItemListContainer;