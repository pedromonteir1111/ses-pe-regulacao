import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Auditoria() {
  // Dados simulados de logs conforme a regra de rastreabilidade do sistema (UC19)
  const [logs] = useState([
    { id: 1, data: "2026-07-04 20:15:32", usuario: "Usuario teste 1", perfil: "Gestor Estadual", acao: "Homologação de Agenda", detalhe: "Aprovou agenda do Dr. Roberto Silva (Cardiologia - Hospital Agamenon Magalhães)", ip: "187.19.204.5" },
    { id: 2, data: "2026-07-04 19:42:10", usuario: "Usuario teste 1", perfil: "Gestor Estadual", acao: "Remanejamento de Cotas (IA)", detalhe: "Transferiu 10 cotas de VII GERES para I GERES via recomendação da IA", ip: "187.19.204.5" },
    { id: 3, data: "2026-07-04 18:05:14", usuario: "Usuario teste 2", perfil: "Unidade Executante", acao: "Envio de Agenda via OCR", detalhe: "Efetuou upload de arquivo PDF contendo 4 agendas ambulatoriais", ip: "200.141.62.18" },
    { id: 4, data: "2026-07-04 15:22:45", usuario: "Usuario teste 3", perfil: "Gestor Municipal", acao: "Solicitação de Vaga Extra", detalhe: "Protocolou pedido de +15 cotas de Cardiologia para Caruaru", ip: "179.232.10.94" }
  ]);

  const [filtro, setFiltro] = useState('');

  const logsFiltrados = logs.filter(log => 
    log.usuario.toLowerCase().includes(filtro.toLowerCase()) || 
    log.acao.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header interno */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-susBlue hover:text-susLightBlue font-semibold text-sm">← Voltar ao Dashboard</Link>
          <h2 className="text-xl font-bold text-gray-800">Logs de Auditoria e Rastreabilidade</h2>
        </div>
        <span className="text-xs bg-purple-100 text-purple-800 font-bold px-2.5 py-1 rounded-full">Painel de Segurança</span>
      </div>

      {/* Barra de Filtro */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <input 
          type="text" 
          placeholder="Filtrar por operador ou tipo de ação..." 
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full md:w-80 border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue"
        />
      </div>

      {/* Tabela de Trilha de Auditoria */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-500 border-b">
              <tr>
                <th className="p-4">Data / Hora</th>
                <th className="p-4">Usuário / Perfil</th>
                <th className="p-4">Operação</th>
                <th className="p-4">Histórico Detalhado</th>
                <th className="p-4">Endereço IP</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs">
              {logsFiltrados.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="p-4 font-mono text-gray-500 whitespace-nowrap">{log.data}</td>
                  <td className="p-4">
                    <div className="font-bold text-gray-800">{log.usuario}</div>
                    <div className="text-gray-400 font-medium text-xxs">{log.perfil}</div>
                  </td>
                  <td className="p-4">
                    <span className="bg-blue-50 text-susBlue font-semibold px-2 py-0.5 rounded border border-blue-100">
                      {log.acao}
                    </span>
                  </td>
                  <td className="p-4 text-gray-700 max-w-xs md:max-w-md break-words">{log.detalhe}</td>
                  <td className="p-4 font-mono text-gray-400">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}