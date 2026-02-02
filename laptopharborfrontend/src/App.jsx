import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Brands from './pages/Brands';
import Categories from './pages/Categories';
import Permissions from './pages/Permissions';
import Login from './pages/Login';
import AdminSignup from './pages/AdminSignup';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/permissions" element={<Permissions />} />
        <Route path="/admin-setup-secret" element={<AdminSignup />} />
      </Route>
    </Routes>
  );
}

export default App;