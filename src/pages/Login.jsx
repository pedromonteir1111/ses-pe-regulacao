import React from 'react';

export default function Login({ onLogin }) {
  // Lista de atores/perfis definidos na especificação do seu sistema
  const perfisMockados = [
    { perfil: 'gestor_estadual', nome: 'Gestor Estadual', cargo: 'Ex.: Regulador Central - GRAMB' },
    { perfil: 'unidade_executante', nome: 'Unidade Executante', cargo: 'Ex.: Faturamento e Agendas - Hospital do Câncer' },
    { perfil: 'gestor_municipal', nome: 'Gestor Municipal', cargo: 'Ex.: Secretaria de Saúde - Município Caruaru' },
    { perfil: 'administrador', nome: 'Administrador', cargo: 'Ex.: Suporte e TI - SES-PE' }
  ];

  return (
    <div className="max-w-md w-full mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-200 my-auto">
      <div className="text-center mb-6">
        <div className="inline-block bg-susBlue text-white font-black text-2xl px-4 py-2 rounded-lg mb-2">SES - PE</div>
        <h2 className="text-xl font-bold text-gray-800">Controle de Acesso Regulatório</h2>
        <p className="text-sm text-gray-500 mt-1">Selecione um perfil de ator para simular a navegação</p>
      </div>

      <div className="space-y-3">
        {perfisMockados.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onLogin(item)}
            className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-susLightBlue hover:bg-blue-50/50 transition flex justify-between items-center group"
          >
            <div>
              <p className="font-bold text-gray-800 group-hover:text-susBlue">{item.nome}</p>
              <p className="text-xs text-gray-500">{item.cargo}</p>
            </div>
            <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded capitalize group-hover:bg-susLightBlue group-hover:text-white transition">
              Entrar
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 text-center text-xs text-gray-400">
        Ambiente de Homologação
      </div>
    </div>
  );
}