import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Cotas({ usuario }) {
  // UC08, UC09, UC11: Estado inicial enriquecido das cotas por GERES
  const [cotasGeres, setCotasGeres] = useState([
    { id: 'I', nome: 'I GERES (Recife/Metropolitana)', alocadas: 500, utilizadas: 410, filaEspera: 1200 },
    { id: 'IV', nome: 'IV GERES (Caruaru/Agreste)', alocadas: 400, utilizadas: 280, filaEspera: 950 },
    { id: 'VII', nome: 'VII GERES (Salgueiro/Sertão)', alocadas: 350, utilizadas: 150, filaEspera: 1270 },
  ]);

  // UC07: Simulador de Dados Mestres (Unidades e Especialidades Ativas no SUS-PE)
  const [dadosMestres, setDadosMestres] = useState([
    { tipo: 'Especialidade', nome: 'Cardiologia', status: 'Ativo' },
    { tipo: 'Especialidade', nome: 'Dermatologia', status: 'Ativo' },
    { tipo: 'Unidade', nome: 'Hospital Agamenon Magalhães (HAM)', status: 'Ativo' },
    { tipo: 'Unidade', nome: 'HCP - Hospital do Câncer', status: 'Ativo' }
  ]);

  const [solicitacoesExtras, setSolicitacoesExtras] = useState([
    { id: 1, municipio: "Caruaru", specialty: "Cardiologia", qtd: 15, justificativa: "Aumento imprevisto na demanda pós-mutirão regional.", status: "Pendente" }
  ]);

  const [novaSolicitacao, setNovaSolicitacao] = useState({ especialidade: 'Cardiologia', qtd: '', justificativa: '' });
  const [solicitacaoSucesso, setSolicitacaoSucesso] = useState(false);
  const [loadingRelatorio, setLoadingRelatorio] = useState(false);

  // UC10: Remanejar Cotas via IA
  const aplicarRemanejamentoIA = (idOrigem, idDestino, quantidade) => {
    setCotasGeres(prev => prev.map(geres => {
      if (geres.id === idOrigem) return { ...geres, alocadas: geres.alocadas - quantidade };
      if (geres.id === idDestino) return { ...geres, alocadas: geres.alocadas + quantidade };
      return geres;
    }));
    alert(`UC10: ${quantidade} cotas remanejadas com sucesso da Regional ${idOrigem} para a ${idDestino}.`);
  };

  // UC13: Registrar Consumo de Cota (Simulação de agendamento em tempo real)
  const registrarConsumoCota = (idGeres) => {
    setCotasGeres(prev => prev.map(geres => {
      if (geres.id === idGeres) {
        if (geres.alocadas - geres.utilizadas <= 0) {
          alert("Erro: Saldo insuficiente nesta GERES para registrar consumo!");
          return geres;
        }
        return { ...geres, utilizadas: geres.utilizadas + 1 };
      }
      return geres;
    }));
  };

  // UC12: Emitir Relatórios Gerenciais
  const emitirRelatorio = () => {
    setLoadingRelatorio(true);
    setTimeout(() => {
      setLoadingRelatorio(false);
      alert("UC12: Relatório Analítico de Saldos e Ocupação de Cotas exportado com sucesso em formato PDF!");
    }, 1500);
  };

  const julgarSolicitacao = (id, novoStatus) => {
    setSolicitacoesExtras(prev => prev.map(sol => sol.id === id ? { ...sol, status: novoStatus } : sol));
  };

  const handleEnviarSolicitacao = (e) => {
    e.preventDefault();
    if (!novaSolicitacao.qtd || !novaSolicitacao.justificativa) return;
    
    setSolicitacoesExtras(prev => [
      ...prev,
      {
        id: prev.length + 1,
        municipio: "Caruaru",
        especialidade: novaSolicitacao.especialidade,
        qtd: parseInt(novaSolicitacao.qtd),
        justificativa: novaSolicitacao.justificativa,
        status: "Pendente"
      }
    ]);
    setSolicitacaoSucesso(true);
    setNovaSolicitacao({ specialty: 'Cardiologia', qtd: '', justificativa: '' });
    setTimeout(() => setSolicitacaoSucesso(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200 gap-4">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-susBlue hover:text-susLightBlue font-semibold text-sm">← Voltar</Link>
          <h2 className="text-xl font-bold text-gray-800">Módulo de Gestão de Cotas Assistenciais</h2>
        </div>
        
        {/* UC12: Botão de Emissão de Relatórios (Disponível para Gestor Estadual) */}
        {usuario.perfil === 'gestor_estadual' && (
          <button 
            onClick={emitirRelatorio}
            className="bg-gray-800 hover:bg-gray-700 text-white font-semibold text-xs py-2 px-4 rounded shadow transition"
          >
            {loadingRelatorio ? "A gerar PDF..." : "📊 Emitir Relatório Gerencial"}
          </button>
        )}
      </div>

      {/* UC08, UC09, UC11, UC13: Painel Principal de Acompanhamento e Consumo */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
        <div className="flex justify-between items-center border-b pb-2">
          <h3 className="text-lg font-bold text-gray-800">Teto e Monitoramento de Cotas por GERES</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-500 border-b">
              <tr>
                <th className="p-3">Regional de Saúde</th>
                <th className="p-3">Cotas Atribuídas</th>
                <th className="p-3">Cotas Consumidas</th>
                <th className="p-3">Saldo Atual</th>
                <th className="p-3">Fila de Espera</th>
                <th className="p-3 text-center">Ações de Teste</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs">
              {cotasGeres.map((geres) => {
                const saldo = geres.alocadas - geres.utilizadas;
                return (
                  <tr key={geres.id} className="hover:bg-slate-50">
                    <td className="p-3 font-semibold text-gray-800">{geres.nome}</td>
                    <td className="p-3 font-mono">{geres.alocadas}</td>
                    <td className="p-3 text-amber-600 font-bold font-mono">{geres.utilizadas}</td>
                    <td className="p-3 font-black text-gray-700 font-mono">{saldo}</td>
                    <td className="p-3 text-red-600 font-medium font-mono">{geres.filaEspera} pac.</td>
                    <td className="p-3 text-center">
                      {/* UC13: Gatilho para simular o abatimento/consumo automático da cota */}
                      <button 
                        onClick={() => registrarConsumoCota(geres.id)}
                        className="bg-blue-50 text-susBlue hover:bg-susBlue hover:text-white px-2 py-1 rounded text-xxs font-bold transition border border-blue-200"
                      >
                        ⚡ Simular Consumo (-1)
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* FLUXOS EXCLUSIVOS DO GESTOR ESTADUAL */}
      {usuario.perfil === 'gestor_estadual' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* UC10: Card União Inteligência Artificial */}
          <div className="lg:col-span-1 bg-gradient-to-br from-purple-900 to-indigo-950 text-white p-6 rounded-lg shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-200">🤖 Sugestão IA</h4>
                <span className="bg-purple-500/30 text-purple-200 text-xxs px-1.5 py-0.5 rounded">Ativa</span>
              </div>
              <p className="text-xs text-purple-100 leading-relaxed">
                Fila crítica detetada na I GERES. Recomenda-se o remanejamento imediato de cotas ociosas da VII GERES para balancear a rede.
              </p>
              <div className="mt-4 bg-white/10 p-3 rounded text-xs space-y-1 font-mono">
                <p>• Origem VII GERES: -10</p>
                <p>• Destino I GERES: +10</p>
              </div>
            </div>
            <button 
              onClick={() => aplicarRemanejamentoIA('VII', 'I', 10)}
              className="mt-6 w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded text-xs transition shadow"
            >
              Aplicar Remanejamento Automatizado
            </button>
          </div>

          {/* UC07: Painel de Gerenciamento de Dados Mestres */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold text-gray-800">Manutenção de Dados Mestres do Sistema</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {dadosMestres.map((dado, index) => (
                <div key={index} className="p-3 border rounded-lg bg-gray-50 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-xxs font-bold text-gray-400 uppercase block">{dado.tipo}</span>
                    <strong className="text-gray-700">{dado.nome}</strong>
                  </div>
                  <button 
                    onClick={() => {
                      const novosDados = [...dadosMestres];
                      novosDados[index].status = novosDados[index].status === 'Ativo' ? 'Inativo' : 'Ativo';
                      setDadosMestres(novosDados);
                    }}
                    className={`px-2 py-0.5 rounded font-bold text-xxs transition ${dado.status === 'Ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                  >
                    {dado.status}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FLUXO DO GESTOR MUNICIPAL */}
      {usuario.perfil === 'gestor_municipal' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleEnviarSolicitacao} className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <h3 className="text-sm font-bold text-gray-800 border-b pb-2">Solicitar Vagas Extras</h3>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Especialidade</label>
              <select className="w-full border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue">
                <option>Cardiologia</option>
                <option>Dermatologia</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Cotas Necessárias</label>
              <input type="number" min="1" placeholder="Ex: 5" className="w-full border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Justificativa</label>
              <textarea rows="3" placeholder="Motivo técnico..." className="w-full border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue resize-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-susBlue hover:bg-susLightBlue text-white text-sm font-semibold py-2 rounded transition shadow">
              Protocolar Pedido Extra
            </button>
          </form>

          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <h3 className="text-sm font-bold text-gray-800 border-b pb-2">Histórico de Pedidos Extraordinários</h3>
            <div className="space-y-2">
              {solicitacoesExtras.map((sol) => (
                <div key={sol.id} className="p-3 border rounded text-xs flex justify-between items-center bg-gray-50">
                  <div>
                    <p className="font-bold text-gray-800">{sol.specialty} (+{sol.qtd} cotas)</p>
                    <p className="text-gray-500 text-xxs mt-0.5">{sol.justificativa}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-bold text-xxs ${sol.status === 'Pendente' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                    {sol.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}