import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard({ usuario }) {
  const [alertasIA] = useState([
    { id: 1, especialidade: "Dermatologia", geres: "I GERES", risco: "Alto Risco (85%)", cor: "border-iaHigh text-iaHigh bg-red-50", recomendacao: "Recomendado remanejar 4 cotas para amenizar fila crítica." },
    { id: 2, especialidade: "Cardiologia", geres: "IV GERES", risco: "Médio Risco (52%)", cor: "border-iaMedium text-iaMedium bg-amber-50", recomendacao: "Disparar confirmação por WhatsApp reforçada." },
  ]);

  return (
    <div className="space-y-6">
      {/* Mensagem Personalizada */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">Bem-vindo, {usuario.nome}!</h2>
        <p className="text-gray-600 mt-1">
          Painel adaptado para o perfil: <strong className="text-susLightBlue capitalize">{usuario.perfil.replace('_', ' ')}</strong>.
        </p>
      </div>

      {/* Grid de Indicadores (Visível para Gestores e Admin) */}
      {usuario.perfil !== 'unidade_executante' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-lg shadow-sm border-l-4 border-susLightBlue">
            <span className="text-xs font-semibold text-gray-500 uppercase">Cotas Distribuídas</span>
            <p className="text-3xl font-bold text-gray-800 mt-2">1.250</p>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm border-l-4 border-iaLow">
            <span className="text-xs font-semibold text-gray-500 uppercase">Cotas Utilizadas</span>
            <p className="text-3xl font-bold text-gray-800 mt-2">840</p>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm border-l-4 border-amber-500">
            <span className="text-xs font-semibold text-gray-500 uppercase">Fila de Espera Global</span>
            <p className="text-3xl font-bold text-gray-800 mt-2">3.420</p>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm border-l-4 border-iaHigh">
            <span className="text-xs font-semibold text-gray-500 uppercase">Alertas de Absenteísmo</span>
            <p className="text-3xl font-bold text-gray-800 mt-2">14</p>
          </div>
        </div>
      )}

      {/* Grid de Ações Condicionais */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Painel de IA (Visível apenas para o Gestor Estadual que toma decisões de regulação macro) */}
        {usuario.perfil === 'gestor_estadual' && (
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span>✨</span> Sugestões e Insights Preditivos da IA
              </h3>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded font-medium">Predição Ativa</span>
            </div>
            <div className="space-y-3">
              {alertasIA.map((alerta) => (
                <div key={alerta.id} className={`p-4 rounded-lg border-l-4 ${alerta.cor} flex flex-col md:flex-row justify-between items-start md:items-center gap-4`}>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800">{alerta.especialidade}</span>
                      <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">{alerta.geres}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{alerta.recomendacao}</p>
                  </div>
                  <button className="bg-susBlue hover:bg-susLightBlue text-white text-xs font-semibold py-2 px-3 rounded shadow transition">
                    Aplicar Sugestão
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Menu de Ações Customizado por Perfil */}
        <div className={`${usuario.perfil === 'gestor_estadual' ? 'lg:col-span-1' : 'lg:col-span-3'} bg-white p-6 rounded-lg shadow-sm border border-gray-200`}>
          <h3 className="text-lg font-bold text-gray-800 border-b pb-3 mb-4">Ações Disponíveis</h3>
          <div className="space-y-2">
            
            {/* Acesso a Agendas (Disponível para Unidades e Gestor Estadual) */}
            {(usuario.perfil === 'gestor_estadual' || usuario.perfil === 'unidade_executante') && (
              <Link to="/agendas" className="block w-full text-left bg-gray-50 hover:bg-blue-50 hover:text-susLightBlue p-3 rounded border text-sm font-medium transition text-gray-700">
                📅 {usuario.perfil === 'unidade_executante' ? 'Enviar Agenda Ambulatorial' : 'Validar e Homologar Agendas'}
              </Link>
            )}

            {/* Ações de Cotas do Gestor Estadual */}
            {usuario.perfil === 'gestor_estadual' && (
              <Link to="/cotas" className="block w-full text-left bg-gray-50 hover:bg-blue-50 hover:text-susLightBlue p-3 rounded border text-sm font-medium transition text-gray-700">
                📊 Painel de Distribuição e Remanejamento de Cotas
              </Link>
            )}

            {/* Ações do Gestor Municipal */}
            {usuario.perfil === 'gestor_municipal' && (
              <>
                <Link to="/cotas" className="block w-full text-left bg-gray-50 hover:bg-blue-50 hover:text-susLightBlue p-3 rounded border text-sm font-medium transition text-gray-700">
                  🔍 Consultar Saldo de Cotas do Município
                </Link>
                <Link to="/cotas" className="block w-full text-left bg-gray-50 hover:bg-blue-50 hover:text-susLightBlue p-3 rounded border text-sm font-medium transition text-gray-700">
                  ➕ Solicitar Vagas Extras à Regulação Estadual
                </Link>
              </>
            )}

            {/* Ações Exclusivas do Admin */}
            {usuario.perfil === 'administrador' && (
              <>
                <Link to="/admin" className="block w-full text-left bg-gray-50 hover:bg-blue-50 hover:text-susLightBlue p-3 rounded border text-sm font-medium transition text-gray-700">
                  ⚙ Configurações Gerais e Gerenciamento do Sistema
                </Link>
                <Link to="/auditoria" className="block w-full text-left bg-purple-50 hover:bg-purple-100 p-3 rounded border border-purple-200 text-sm font-medium transition text-purple-700">
                  🛡 Acessar Logs de Auditoria do Sistema
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}