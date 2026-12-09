// src/components/organisms/LogEventsTable.tsx
import React, { useState, ChangeEvent } from "react";

export interface LogEvent {
  id: number;
  user: string;
  action: string;
  type: string;
  timestamp: string;
}

export const LogEventsTable: React.FC = () => {
  const events: LogEvent[] = [
    {
      id: 1,
      user: "Carlos Silva",
      action: "Login no Sistema",
      type: "AUTH_LOGIN",
      timestamp: "2026-08-14 08:30:12",
    },
    {
      id: 2,
      user: "Ana Souza",
      action: "Adição de Produto: Coturno Militar X",
      type: "PRODUCT_ADD",
      timestamp: "2026-08-14 09:15:44",
    },
    {
      id: 3,
      user: "Carlos Silva",
      action: "Edição de Usuário: Permissões de Admin",
      type: "USER_EDIT",
      timestamp: "2026-08-14 10:02:19",
    },
    {
      id: 4,
      user: "Mariana Lima",
      action: "Exclusão de Produto: Coturno Standard",
      type: "PRODUCT_DELETE",
      timestamp: "2026-08-14 11:45:00",
    },
    {
      id: 5,
      user: "Ana Souza",
      action: "Logout do Sistema",
      type: "AUTH_LOGOUT",
      timestamp: "2026-08-14 12:00:22",
    },
    {
      id: 6,
      user: "Carlos Silva",
      action: "Adição de Usuário: Novo Analista",
      type: "USER_ADD",
      timestamp: "2026-08-14 13:20:00",
    },
  ];

  // Estados dos Filtros
  const [filterUser, setFilterUser] = useState<string>("");
  const [filterType, setFilterType] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  // Estado para controle de paginação
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;

  // Função de filtragem
  const handleEventSearch = events.filter((event) => {
    const matchesUser = event.user
      .toLowerCase()
      .includes(filterUser.toLowerCase());
    const matchesType = filterType === "" || event.type === filterType;
    const eventDate = event.timestamp.split(" ")[0];
    const matchesStartDate = startDate === "" || eventDate >= startDate;
    const matchesEndDate = endDate === "" || eventDate <= endDate;

    return matchesUser && matchesType && matchesStartDate && matchesEndDate;
  });

  // Lógica de paginação aplicada sobre os resultados da filtragem
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentEvents = handleEventSearch.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );
  const totalPages = Math.ceil(handleEventSearch.length / itemsPerPage);

  const getBadgeStyle = (type: string): string => {
    if (type.includes("LOGIN") || type.includes("LOGOUT"))
      return "bg-warning-soft text-warning-text";
    if (type.includes("PRODUCT")) return "bg-info-soft text-info-text";
    return "bg-purple-soft text-purple-text";
  };

  return (
    <div className="bg-branco rounded-xl shadow-sm border border-border-default overflow-hidden mt-6">
      <div className="p-6 border-b border-border-light">
        <h2 className="text-lg font-bold text-text-primary">
          Histórico de Auditoria
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Registro completo das atividades executadas pelos administradores.
        </p>

        {/* Bloco de Filtros Organizado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-surface-page p-4 rounded-lg border border-border-default">
          {/* Filtro por Login / Usuário */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-1">
              Usuário (Admin)
            </label>
            <input
              type="text"
              placeholder="Filtrar por nome..."
              value={filterUser}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setFilterUser(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full text-sm bg-branco border border-border-strong rounded-lg px-3 py-2 text-text-heading focus:outline-none focus:ring-2 focus:ring-border-focus"
            />
          </div>

          {/* Filtro por Tipo de Evento (Ação) */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-1">
              Tipo de Evento
            </label>
            <select
              value={filterType}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                setFilterType(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full text-sm bg-branco border border-border-strong rounded-lg px-3 py-2 text-text-heading focus:outline-none focus:ring-2 focus:ring-border-focus"
            >
              <option value="">Todas as Ações</option>
              <option value="AUTH_LOGIN">Login</option>
              <option value="AUTH_LOGOUT">Logout</option>
              <option value="PRODUCT_ADD">Adição de Produto</option>
              <option value="PRODUCT_EDIT">Edição de Produto</option>
              <option value="PRODUCT_DELETE">Exclusão de Produto</option>
              <option value="USER_ADD">Adição de Usuário</option>
              <option value="USER_EDIT">Edição de Usuário</option>
              <option value="USER_DELETE">Exclusão de Usuário</option>
            </select>
          </div>

          {/* Filtro de Data Inicial */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-1">
              Data Inicial
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setStartDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full text-sm bg-branco border border-border-strong rounded-lg px-3 py-2 text-text-heading focus:outline-none focus:ring-2 focus:ring-border-focus"
            />
          </div>

          {/* Filtro de Data Final */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary mb-1">
              Data Final
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setEndDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full text-sm bg-branco border border-border-strong rounded-lg px-3 py-2 text-text-heading focus:outline-none focus:ring-2 focus:ring-border-focus"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-page text-text-secondary text-xs uppercase tracking-wider font-semibold border-b border-border-default">
              <th className="py-3 px-6">Usuário (Admin)</th>
              <th className="py-3 px-6">Ação Realizada</th>
              <th className="py-3 px-6">Categoria</th>
              <th className="py-3 px-6">Data e Hora</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light text-sm text-text-body">
            {currentEvents.length > 0 ? (
              currentEvents.map((event) => (
                <tr
                  key={event.id}
                  className="hover:bg-surface-page/50 transition-colors"
                >
                  <td className="py-4 px-6 font-medium text-text-primary">
                    {event.user}
                  </td>
                  <td className="py-4 px-6">{event.action}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${getBadgeStyle(event.type)}`}
                    >
                      {event.type}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-text-muted">
                    {event.timestamp}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-8 text-center text-text-muted">
                  Nenhum registro encontrado para os filtros selecionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Controles de Paginação */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-border-light flex items-center justify-between bg-surface-page">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-4 py-2 text-sm font-medium text-text-secondary bg-branco border border-border-strong rounded-lg disabled:opacity-50 hover:bg-surface-page"
          >
            Anterior
          </button>
          <span className="text-sm text-text-secondary">
            Página {currentPage} de {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-4 py-2 text-sm font-medium text-text-secondary bg-branco border border-border-strong rounded-lg disabled:opacity-50 hover:bg-surface-page"
          >
            Próximo
          </button>
        </div>
      )}
    </div>
  );
};

export default LogEventsTable;
