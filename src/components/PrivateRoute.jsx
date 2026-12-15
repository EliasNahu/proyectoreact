import { useContext } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import LoaderComponent from './LoaderComponent'

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation()

  // Mientras Firebase comprueba la sesión, mostramos el loader
  if (loading) {
    return <LoaderComponent text="Verificando sesión..." />
  }

  // Si no hay usuario, lo mandamos al login y guardamos de dónde venía
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  // Si hay usuario, mostramos la página protegida
  return children
}

export default PrivateRoute