import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import { SearchProvider } from './context/SearchContext.jsx'

// Code splitting: cada página se descarga recién cuando el usuario entra a ella.
// La portada (Home) va en el paquete inicial porque es lo primero que se ve.
// El <Suspense> que muestra el spinner mientras llegan está en Layout.
const ItemListContainer = lazy(() => import('./components/item/ItemListContainer.jsx'))
const ItemDetailContainer = lazy(() => import('./components/item/ItemDetailContainer.jsx'))
const Cart = lazy(() => import('./pages/Cart.jsx'))
const Login = lazy(() => import('./components/auth/Login.jsx'))
const Registro = lazy(() => import('./components/auth/Registro.jsx'))
const Perfil = lazy(() => import('./pages/Perfil.jsx'))
const Gestion = lazy(() => import('./components/gestion/Gestion.jsx'))
const GestionCupones = lazy(() => import('./components/gestion/GestionCupones.jsx'))

function App() {

  return (
    <SearchProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<ItemListContainer />} />
          <Route path="/producto/:id" element={<ItemDetailContainer />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          {/* Cualquier usuario logueado */}
          <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />

          {/* Solo administradores */}
          <Route path="/alta" element={<ProtectedRoute rolesPermitidos={['admin']}><Gestion /></ProtectedRoute>} />
          <Route path="/admin/cupones" element={<ProtectedRoute rolesPermitidos={['admin']}><GestionCupones /></ProtectedRoute>} />
        </Route>
      </Routes>
    </SearchProvider>
  )
}

export default App
