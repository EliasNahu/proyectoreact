import '../css/ItemListContainer.css'
import { useState, useEffect } from 'react'
import Spinner from 'react-bootstrap/Spinner'
import ItemList from './ItemList.jsx'
import { useParams } from 'react-router-dom'
import { collection, getDocs, query, where} from 'firebase/firestore'
import { db } from '../services/firebase.js'
import LoaderComponent from './LoaderComponent.jsx'


function ItemListContainer({ greeting = "Bienvenido a A Gabarda" }) {

  const [items, setItems] = useState([])
  const [loader, setLoader] = useState(true)
  const {categoryId} = useParams()

  //FIREBASE 
  useEffect(() => {
    //CONECTAR A NUESTRA COLL
    const productsCollection = categoryId 
    ? query (collection(db, "productos") , where("category" , "==" , categoryId))  
    : collection(db, "productos")
    //OBTENER LOS PRODUCTOS
    getDocs(productsCollection)
      .then((res) => {
        const list = res.docs.map((doc) => {
          return {
            id:doc.id,
            ...doc.data()
          }
        })
        setItems(list)  
      })

      .catch((error) => {
        console.log(error)
      })

      .finally(() => {
        setLoader(false)
      })

  }, [categoryId])

  return (
    <div className="ItemListContainer">
      <h2 className="Titulo">{greeting}{categoryId && <span>{categoryId}</span>}</h2>
      {loader ? (
        <LoaderComponent text={categoryId ? 'Cargando Categorias...' : 'Cargando Productos'} />
      ) : (
        <ItemList items={items} />
      )}
    </div>
  )
}

export default ItemListContainer