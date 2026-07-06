import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Agendas from './pages/Agendas';
import Login from './pages/Login';
import Cotas from './pages/Cotas';
import Auditoria from './pages/Auditoria';
import Admin from './pages/Admin';

export default function App() {
  // Estado para armazenar o usuário logado { nome, perfil }
  const [usuario, setUsuario] = useState(null);

  // Função para fazer logout
  const handleLogout = () => {
    setUsuario(null);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50">
        {/* Renderiza o Header apenas se o usuário estiver logado */}
        {usuario && (
          <header className="bg-susBlue text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="bg-white p-2 rounded text-susBlue font-bold text-xl">SES-PE</div>
                <div>
                  <h1 className="text-lg font-bold leading-tight">Sistema de Regulação Ambulatorial</h1>
                  <p className="text-xs text-blue-200">Gestão de Cotas e Agendas Hospitalares</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-bold">{usuario.nome}</p>
                  <p className="text-xs text-blue-200 capitalize">{usuario.perfil.replace('_', ' ')}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="text-xs bg-blue-800 hover:bg-blue-700 px-3 py-1.5 rounded text-blue-100 transition"
                >
                  Sair
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Área Principal do Sistema */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col justify-center">
          <Routes>
            {/* Rota de Login */}
            <Route 
              path="/login" 
              element={!usuario ? <Login onLogin={setUsuario} /> : <Navigate to="/" />} 
            />

            {/* Rotas Protegidas (Redirecionam para /login se não houver usuário) */}
            <Route 
              path="/" 
              element={usuario ? <Dashboard usuario={usuario} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/agendas" 
              element={usuario ? <Agendas usuario={usuario} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/cotas" 
              element={usuario ? <Cotas usuario={usuario} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/auditoria" 
              element={usuario ? <Auditoria /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/admin" 
              element={usuario ? <Admin /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}