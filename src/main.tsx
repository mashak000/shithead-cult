import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './i18n';
import Chart from './pages/Chart';
import { BrowserRouter, Route, Routes } from 'react-router';
import AuthProvider from './auth/AuthProvider';
import DevLogin from './pages/DevLogin';
import ProtectedRoute from './auth/ProtectedRoute';
import Home from './pages/Home';
import AppLayout from './layouts/AppLayout';
import Profile from './pages/Profile';
import Ranking from './pages/Ranking';
import HouseRules from './pages/HouseRules';
import { Provider } from 'react-redux';
import { store } from './app/store';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Provider store={store}>
          <Routes>
            <Route path="/login" element={<DevLogin />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="" element={<Home />} />
                <Route path="/chart" element={<Chart />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/ranking" element={<Ranking />} />
                <Route path="/house-rules" element={<HouseRules />} />
              </Route>
            </Route>
          </Routes>
        </Provider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
