import { Route, Routes } from 'react-router-dom';
import './App.css';
import { TarjetaProductoContainer } from './componentes/Productos/TarjetaProductoContainer/TarjetaProductoContainer';
import { TarjetaEquipoContainer } from './componentes/Equipo/TarjetaEquipoContainer/TarjetaEquipoContainer';
import { Layout } from './componentes/Layout/Layout';
import ProductoDetalle from './componentes/Productos/ProductoDetalle/ProductoDetalle';
import Gestion from './componentes/Gestion/gestion';
import Cart from './componentes/Cart/Cart';
import GestionCupones from './componentes/Gestion/Cupones/GestionCupones';
import Login from './componentes/Login/Login';
import Registro from './componentes/Registro/Registro'
import ProtectedRoute from './componentes/ProtectedRuta/ProtectedRuta';

function App() {
return (
  <Routes>
    <Route
      element={<Layout/>}>

      <Route
        path="/" element={<TarjetaProductoContainer destacado={true}/>}
      />

      <Route
        path="/inicio" element={<TarjetaProductoContainer destacado={true}/>}
      />

      <Route
        path="/productos" element={<TarjetaProductoContainer destacado={false}/>}
      />

      <Route
        path="/nosotros" element={<TarjetaEquipoContainer/>}
      />

      <Route path="/gestion" element={
        <ProtectedRoute rolesPermitidos={['admin']}> <Gestion /> </ProtectedRoute> }
      />

      <Route path="/gestioncupones" element={
        <ProtectedRoute rolesPermitidos={['admin']}> <GestionCupones/> </ProtectedRoute> }
      />

      <Route
        path="/productos/:id" element={<ProductoDetalle/>}
      />

      <Route
        path="/carrito" element={<Cart/>}
      />

      <Route
        path="/login" element={<Login/>}
      />

      <Route
        path="/registro" element={<Registro/>}
      />

      <Route
        path="*" element={<h1>Página No Encontrada</h1>}
      />
    </Route>

  </Routes>

  );
}

export default App;