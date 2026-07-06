import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Admin() {
  // UC14: Estado simulando os usuários cadastrados e seus perfis/atores
  const [usuarios, setUsuarios] = useState([
    { id: 1, nome: "Dr. Ricardo Gouveia", perfil: "gestor_estadual", email: "ricardo.gramb@saude.pe.gov.br", status: "Ativo" },
    { id: 2, nome: "Aline Souza (HCP)", perfil: "unidade_executante", email: "agendas@hcp.org.br", status: "Ativo" },
    { id: 3, nome: "Marcos Maciel", perfil: "gestor_municipal", email: "saude@caruaru.pe.gov.br", status: "Ativo" },
    { id: 4, nome: "Pedro Monteiro", perfil: "administrador", email: "pedro.ti@saude.pe.gov.br", status: "Ativo" }
  ]);

  // UC18: Estados para controlar o simulador de sincronização síncrona/assíncrona de dados
  const [sincronizando, setSincronizando] = useState(false);
  const [sincSucesso, setSincSucesso] = useState(false);

  // UC14: Função para alternar status do usuário (Ativar/Desativar)
  const alternarStatusUsuario = (id) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Ativo' ? 'Inativo' : 'Ativo' } : u));
  };

  // UC18: Função para simular a sincronização de dados via API com a Regulação Central
  const iniciarSincronizacao = () => {
    setSincronizando(true);
    setSincSucesso(false);
    setTimeout(() => {
      setSincronizando(false);
      setSincSucesso(true);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header interno */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-susBlue hover:text-susLightBlue font-semibold text-sm">← Voltar</Link>
          <h2 className="text-xl font-bold text-gray-800">Painel de Administração e Sistemas</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* UC14: Controle e Gerenciamento de Usuários */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
          <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Gerenciar Usuários e Perfis de Atores</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-500 border-b">
                <tr>
                  <th className="p-3">Nome / Operador</th>
                  <th className="p-3">Perfil Atribuído</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y text-xs">
                {usuarios.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="p-3">
                      <div className="font-bold text-gray-800">{u.nome}</div>
                      <div className="text-gray-400 font-mono text-xxs">{u.email}</div>
                    </td>
                    <td className="p-3">
                      <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xxs font-mono uppercase">
                        {u.perfil.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded font-bold text-xxs ${u.status === 'Ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button 
                        onClick={() => alternarStatusUsuario(u.id)}
                        className={`text-xxs font-bold px-2 py-1 rounded border transition ${u.status === 'Ativo' ? 'border-red-200 text-red-600 hover:bg-red-50' : 'border-green-200 text-green-600 hover:bg-green-50'}`}
                      >
                        {u.status === 'Ativo' ? 'Desativar' : 'Ativar'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* UC18: Módulo de Sincronização de Dados com Barramento SES-PE */}
        <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-800 border-b pb-2 mb-4">Sincronização e Barramento de Dados</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Este submódulo realiza a varredura das agendas aprovadas locais e atualiza os tetos consolidados de cotas diretamente no sistema central integrado de regulação de Pernambuco.
            </p>
            
            <div className="mt-4 p-3 bg-slate-50 border rounded text-xxs text-gray-600 space-y-1 font-mono">
              <p>• Último Envio: Hoje às 14:02:11</p>
              <p>• Endpoint: <span className="text-blue-600">api.saude.pe.gov.br/v1/regula</span></p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t space-y-2">
            <button 
              onClick={iniciarSincronizacao}
              disabled={sincronizando}
              className={`w-full text-white text-xs font-bold py-2.5 px-4 rounded shadow transition ${sincronizando ? 'bg-gray-400' : 'bg-indigo-700 hover:bg-indigo-800'}`}
            >
              {sincronizando ? "A processar pacotes HL7 / JSON..." : "🔄 Sincronizar com Sistema de Regulação"}
            </button>
            
            {sincSucesso && (
              <div className="p-2.5 bg-green-50 border border-green-200 text-green-800 text-xxs text-center rounded-md font-semibold">
                ✔ Dados integrados e filas sincronizadas com sucesso!
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}