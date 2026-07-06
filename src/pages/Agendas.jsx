import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Agendas({ usuario }) {
  const [aba, setAba] = useState('unidade');
  const [loadingOCR, setLoadingOCR] = useState(false);
  const [ocrSucesso, setOcrSucesso] = useState(false);
  const [agendaSelecionada, setAgendaSelecionada] = useState(null);
  const [notificacaoPublicacao, setNotificacaoPublicacao] = useState(null);

  // Formulário de Cadastro / Edição de Agenda (UC02 e UC04)
  const [formData, setFormData] = useState({
    especialidade: 'Cardiologia',
    profissional: '',
    data: '',
    vagas: ''
  });

  // Base de dados simulada contendo agendas em análise, publicadas ou devolvidas por erro
  const [agendas, setAgendas] = useState([
    { id: 1, hospital: "Hospital Agamenon Magalhães", profissional: "Dr. Roberto Silva", especialidade: "Cardiologia", vagas: 20, data: "2026-08-12", cnes: "Válido", conflito: "Não", status: "Em Análise" },
    { id: 2, hospital: "HCP - Hospital do Câncer", profissional: "Dra. Maria Souza", especialidade: "Oncologia", vagas: 15, data: "2026-08-14", cnes: "Válido", conflito: "Sim (Duplicidade CRM em outro hospital)", status: "Em Análise" },
    { id: 3, hospital: "Hospital Getúlio Vargas", profissional: "Dr. Carlos Eduardo", especialidade: "Ortopedia", vagas: 10, data: "2026-07-20", cnes: "Inválido (CRM inativo no CNES)", conflito: "Não", status: "Devolvida por Pendência", justificativaErro: "O CRM informado consta como inativo para esta unidade no cadastro nacional (CNES)." }
  ]);

  useEffect(() => {
    if (usuario.perfil === 'gestor_estadual') {
      setAba('gestor');
    } else {
      setAba('unidade');
    }
  }, [usuario]);

  // UC02: Enviar Nova Agenda Manual
  const handleEnviarAgenda = (e) => {
    e.preventDefault();
    if (!formData.profissional || !formData.vagas || !formData.data) return;

    setAgendas(prev => [
      ...prev,
      {
        id: prev.length + 1,
        hospital: usuario.nome.includes("HCP") ? "HCP - Hospital do Câncer" : "Hospital Estadual",
        profissional: formData.profissional,
        especialidade: formData.especialidade,
        vagas: parseInt(formData.vagas),
        data: formData.data,
        cnes: "Válido",
        conflito: "Não",
        status: "Em Análise"
      }
    ]);

    setFormData({ Charcoal: 'Cardiologia', profissional: '', data: '', vagas: '' });
    alert("Agenda enviada com sucesso para análise da Regulação Estadual!");
  };

  // UC02: Simular Upload com Leitura Inteligente (OCR)
  const handleFileUpload = (e) => {
    e.preventDefault();
    setLoadingOCR(true);
    setOcrSucesso(false);
    setTimeout(() => {
      setLoadingOCR(false);
      setOcrSucesso(true);
      setAgendas(prev => [
        ...prev,
        { id: prev.length + 1, hospital: "HCP - Hospital do Câncer", profissional: "Dr. André Malta (Extraído via OCR)", especialidade: "Dermatologia", vagas: 12, data: "2026-08-18", cnes: "Válido", conflito: "Não", status: "Em Análise" }
      ]);
    }, 2000);
  };

  // UC04: Capturar a agenda devolvida e jogar de volta nos inputs para Correção
  const carregarAgendaParaCorrecao = (agenda) => {
    setFormData({
      especialidade: agenda.especialidade,
      profissional: agenda.profissional,
      data: agenda.data,
      vagas: agenda.vagas
    });
    // Remove do estado antigo para simular que ela está sendo reeditada
    setAgendas(prev => prev.filter(a => a.id !== agenda.id));
  };

  // UC05 & UC06: Aprovar a Agenda e consequentemente PUBLICAR as Vagas
  const handleAprovarEPublicar = (id) => {
    setAgendas(prev => prev.map(a => a.id === id ? { ...a, status: "Publicada" } : a));
    const agendaAprovada = agendas.find(a => a.id === id);
    setAgendaSelecionada(null);
    
    // Dispara a Notificação de Publicação de Oferta de Vagas (UC06)
    setNotificacaoPublicacao(`Oferta de Vagas Publicada com Sucesso! A grade de ${agendaAprovada.especialidade} do ${agendaAprovada.profissional} já está disponível para agendamento dos municípios no sistema central.`);
    setTimeout(() => setNotificacaoPublicacao(null), 6000);
  };

  // UC03: Rejeitar/Devolver apontando o motivo da pendência
  const handleRecusarComPendencia = (id) => {
    const motivo = prompt("Digite a justificativa técnica da pendência encontrada:");
    if (!motivo) return;

    setAgendas(prev => prev.map(a => a.id === id ? { ...a, status: "Devolvida por Pendência", justificativaErro: motivo } : a));
    setAgendaSelecionada(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-susBlue hover:text-susLightBlue font-semibold text-sm">← Voltar</Link>
          <h2 className="text-xl font-bold text-gray-800">
            {aba === 'unidade' ? 'Envio e Ajuste de Agendas Ambulatoriais' : 'Análise e Aprovação de Agendas'}
          </h2>
        </div>
      </div>

      {/* Alerta de Publicação de Vagas Central (UC06) */}
      {notificacaoPublicacao && (
        <div className="p-4 bg-green-600 text-white font-medium text-sm rounded-lg shadow-lg animate-pulse">
          ✨ {notificacaoPublicacao}
        </div>
      )}

      {/* VISÃO DA UNIDADE EXECUTANTE (UC02 + UC04) */}
      {aba === 'unidade' && (
        <div className="space-y-6">
          
          {/* UC04: Bloco de Monitoramento de Agendas Rejeitadas para Correção de Pendências */}
          {agendas.some(a => a.status === "Devolvida por Pendência") && (
            <div className="bg-red-50 border border-red-200 p-5 rounded-lg space-y-3">
              <h4 className="text-sm font-bold text-red-800 flex items-center gap-1">
                ⚠️ Agendas com Pendências Devolvidas pela Regulação Estadual
              </h4>
              <p className="text-xs text-red-700">Clique em "Corrigir Dados" para trazer a agenda de volta ao formulário de edição e realizar os devidos ajustes.</p>
              
              <div className="space-y-2">
                {agendas.filter(a => a.status === "Devolvida por Pendência").map(agenda => (
                  <div key={agenda.id} className="bg-white p-4 rounded border border-red-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                    <div>
                      <p className="font-bold text-gray-800">{agenda.profissional} — {agenda.especialidade} ({agenda.vagas} vagas)</p>
                      <p className="text-red-600 mt-1"><strong>Motivo da Devolução:</strong> {agenda.justificativaErro}</p>
                    </div>
                    <button 
                      onClick={() => carregarAgendaParaCorrecao(agenda)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-1.5 px-3 rounded shadow transition shrink-0"
                    >
                      Corrigir Dados
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Cadastro / Re-envio Manual */}
            <form onSubmit={handleEnviarAgenda} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
              <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Preenchimento de Grade Manual</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-600 block mb-1">Especialidade</label>
                  <select 
                    value={formData.especialidade}
                    onChange={(e) => setFormData({...formData, ...{especialidade: e.target.value}})}
                    className="w-full border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue"
                  >
                    <option>Cardiologia</option>
                    <option>Dermatologia</option>
                    <option>Ortopedia</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 block mb-1">Profissional (Nome / CRM)</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Dr. Carlos Costa" 
                    value={formData.profissional}
                    onChange={(e) => setFormData({...formData, ...{profissional: e.target.value}})}
                    className="w-full border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 block mb-1">Data de Início da Grade</label>
                  <input 
                    type="date" 
                    value={formData.data}
                    onChange={(e) => setFormData({...formData, ...{data: e.target.value}})}
                    className="w-full border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue" 
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 block mb-1">Quantidade de Vagas</label>
                  <input 
                    type="number" 
                    min="1" 
                    placeholder="Ex: 15" 
                    value={formData.vagas}
                    onChange={(e) => setFormData({...formData, ...{vagas: e.target.value}})}
                    className="w-full border rounded p-2 text-sm bg-gray-50 focus:outline-susBlue" 
                  />
                </div>
              </div>
              <button type="submit" className="bg-susBlue hover:bg-susLightBlue text-white text-sm font-semibold py-2 px-4 rounded transition shadow">
                Enviar para Análise da Regulação
              </button>
            </form>

            {/* Upload com OCR */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Importação em Lote via Arquivo (OCR)</h3>
                <div className="border-2 border-dashed border-gray-300 hover:border-susLightBlue rounded-lg p-8 text-center cursor-pointer bg-gray-50 flex flex-col items-center justify-center space-y-2">
                  <span className="text-3xl">📁</span>
                  <p className="text-sm font-medium text-gray-700">Arraste o documento aqui ou procure nos arquivos</p>
                  <p className="text-xs text-gray-400">PDF, Excel ou CSV extraídos do prontuário interno</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <button onClick={handleFileUpload} className="w-full bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold py-2.5 rounded transition flex justify-center items-center gap-2">
                  {loadingOCR ? "Processando e realizando leitura OCR..." : "Simular Upload Inteligente de Arquivo"}
                </button>
                {ocrSucesso && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 text-green-800 text-xs rounded-md">
                    <strong>Sucesso na Extração!</strong> Nova agenda detectada por IA e embutida na fila de conferência.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VISÃO DO GESTOR ESTADUAL (UC03 + UC05 + UC06) */}
      {aba === 'gestor' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Tabela de Agendas Recebidas das Unidades */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Fila Geral de Agendas em Análise</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-500 border-b">
                  <tr>
                    <th className="p-3">Unidade Remetente</th>
                    <th className="p-3">Profissional / Área</th>
                    <th className="p-3">Vagas</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {agendas.filter(a => a.status !== "Devolvida por Pendência").map((agenda) => (
                    <tr key={agenda.id} className={`hover:bg-blue-50/50 transition cursor-pointer ${agendaSelecionada?.id === agenda.id ? 'bg-blue-50' : ''}`} onClick={() => setAgendaSelecionada(agenda)}>
                      <td className="p-3 text-xs font-semibold">{agenda.hospital}</td>
                      <td className="p-3">
                        <div className="font-bold text-gray-800">{agenda.profissional}</div>
                        <div className="text-xs text-gray-500">{agenda.especialidade}</div>
                      </td>
                      <td className="p-3 font-medium">{agenda.vagas}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-xxs font-bold ${agenda.status === 'Publicada' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                          {agenda.status}
                        </span>
                      </td>
                      <td className="p-3">
                        {agenda.status !== 'Publicada' && <button className="text-xs text-susLightBlue font-bold hover:underline">Auditar</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* UC03: Painel Lateral de Consistência Automática antes do Parecer */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Verificação Automática de Inconsistência</h3>
              {agendaSelecionada ? (
                <div className="space-y-4">
                  <div className="bg-gray-50 p-3 rounded text-xs space-y-1 border">
                    <p><strong>Médico avaliado:</strong> {agendaSelecionada.profissional}</p>
                    <p><strong>Data Proposta:</strong> {agendaSelecionada.data}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xxs font-bold text-gray-400 uppercase tracking-wider">Cruzamento de Sistemas Estaduais:</h4>
                    
                    <div className="flex items-center space-x-2 text-xs bg-green-50 p-2 rounded text-green-800 border border-green-200">
                      <span>✅</span> <span>Vínculo CNES/CRM: {agendaSelecionada.cnes}</span>
                    </div>
                    
                    <div className={`flex items-center space-x-2 text-xs p-2 rounded border ${agendaSelecionada.conflito.includes('Sim') ? 'bg-red-50 text-red-800 border-red-200' : 'bg-green-50 text-green-800 border-green-200'}`}>
                      <span>{agendaSelecionada.conflito.includes('Sim') ? '❌' : '✅'}</span>
                      <span>Duplicidade de Grade: {agendaSelecionada.conflito}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic text-center py-8">Selecione uma agenda na tabela para disparar os checks do sistema.</p>
              )}
            </div>

            {/* UC05 (Aprovar) & UC04 (Rejeitar abrindo pendência) */}
            {agendaSelecionada && agendaSelecionada.status !== 'Publicada' && (
              <div className="mt-6 pt-4 border-t grid grid-cols-2 gap-2">
                <button 
                  onClick={() => handleAprovarEPublicar(agendaSelecionada.id)}
                  className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-2.5 px-3 rounded shadow transition"
                >
                  ✔ Aprovar
                </button>
                <button 
                  onClick={() => handleRecusarComPendencia(agendaSelecionada.id)}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 px-3 rounded shadow transition"
                >
                  ✖ Apontar Pendência
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}