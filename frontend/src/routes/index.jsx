import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { PrivateRoute } from './PrivateRoute';

import Home from '../pages/Home/Home';
import Manager from '../pages/Manager/Manager';
import Relatorio from '../pages/Relatorio/Relatorio';
import Motoristas from '../pages/Motorista/Motorista';
import Login from '../pages/Login/Login';
import SobreNos from '../pages/SobreNos/SobreNos';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/sobre-nos" element={<SobreNos />} />

          {/* Acessível a qualquer usuário autenticado */}
          <Route
            path="/solicitacao"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          {/* Exclusivas do GILOG */}
          <Route
            path="/manager"
            element={
              <PrivateRoute requireGilog>
                <Manager />
              </PrivateRoute>
            }
          />
          <Route
            path="/relatorio"
            element={
              <PrivateRoute requireGilog>
                <Relatorio />
              </PrivateRoute>
            }
          />
          <Route
            path="/motoristas"
            element={
              <PrivateRoute requireGilog>
                <Motoristas />
              </PrivateRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default AppRoutes;