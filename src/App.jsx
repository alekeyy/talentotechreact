import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Cart from './pages/Cart.jsx'
import Perfil from './pages/Perfil.jsx'
import ItemListContainer from './components/item/ItemListContainer.jsx'
import ItemDetailContainer from './components/item/ItemDetailContainer.jsx'
import Gestion from './components/gestion/Gestion.jsx'
import GestionCupones from './components/gestion/GestionCupones.jsx'
import Login from './components/auth/Login.jsx'
import Registro from './components/auth/Registro.jsx'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import { SearchProvider } from './context/SearchContext.jsx'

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
