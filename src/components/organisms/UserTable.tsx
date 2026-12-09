import React from "react";
import { UserIcon, DeleteButton } from "../atoms/Icons";
import { Power, CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

export interface UserItem {
  id: number | string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  cpf?: string;
  cep?: string;
  sreet?: string; // rua
  sreet_number?: string; // número da rua
  block?: string; // bairro
  city?: string; // cidade
  state?: string; // estado
  type?: string; // 'Administrador' | 'Cliente'
  role?: string;
  provider?: string;
  status?: string; // 'ativo' | 'inativo' | 'Ativo' | 'Inativo'
  createdAt?: string;
  isSuperAdmin?: boolean;
  is_super_admin?: boolean;
}

export interface UserTableProps {
  /** Lista de usuários a serem exibidos na tabela */
  users?: UserItem[];
  /** Indica se a tabela está exibindo Administradores ou Clientes */
  activeTab?: "clientes" | "administradores";
  /** Callback para alternar status (ativar/inativar) */
  onToggleStatus?: (id: string | number, currentStatus?: string) => void;
  /** Callback para excluir administrador (soft delete) */
  onDelete?: (user: UserItem) => void;
  /** Usuário logado é Super ADM? */
  isCurrentUserSuperAdmin?: boolean;
}

const StatusBadge: React.FC<{ status?: string }> = ({ status }) => {
  const isAtivo = status?.toLowerCase() === "ativo";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full ${
        isAtivo
          ? "bg-success-bg text-success-text border border-success-border"
          : "bg-danger-bg text-danger-text border border-danger-border"
      }`}
    >
      {isAtivo ? (
        <CheckCircle2 className="w-3 h-3 text-success" />
      ) : (
        <XCircle className="w-3 h-3 text-danger" />
      )}
      {isAtivo ? "Ativo" : "Inativo"}
    </span>
  );
};

export const UserTable: React.FC<UserTableProps> = ({
  users = [],
  activeTab = "clientes",
  onToggleStatus,
  onDelete,
}) => {
  return (
    <div className="w-full min-w-0 overflow-x-auto bg-branco border border-border-default rounded-xl shadow-xs">
      <table className="w-full border-collapse align-middle">
        <thead>
          <tr className="border-b border-border-light bg-surface-page/75 text-left">
            <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans whitespace-nowrap">
              {activeTab === "administradores" ? "Administrador" : "Cliente"}
            </th>
            <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans whitespace-nowrap">
              Contato
            </th>
            <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans whitespace-nowrap">
              CPF
            </th>
            {activeTab === "clientes" && (
              <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans whitespace-nowrap">
                Endereço
              </th>
            )}
            <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans whitespace-nowrap">
              Provedor
            </th>
            <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans whitespace-nowrap">
              Status
            </th>
            <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans whitespace-nowrap">
              Cadastrado Em
            </th>
            <th className="py-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted font-sans text-center whitespace-nowrap">
              Ações
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-light text-sm text-text-heading">
          {users.length > 0 ? (
            users.map((user) => {
              const isAtivo = user.status?.toLowerCase() === "ativo";
              const isItemSuperAdmin = Boolean(
                user.isSuperAdmin || user.is_super_admin,
              );

              return (
                <tr
                  key={user.id}
                  className="hover:bg-surface-page/60 transition-colors"
                >
                  {/* Nome + Avatar */}
                  <td className="py-3.5 px-3 flex items-center gap-3 whitespace-nowrap">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isItemSuperAdmin
                          ? "bg-warning-soft text-warning-text"
                          : activeTab === "administradores"
                            ? "bg-purple-soft text-purple-text"
                            : "bg-info-bg text-info-text"
                      }`}
                    >
                      <UserIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-text-primary">
                          {`${user.firstName || ""} ${user.lastName || ""}`.trim() ||
                            "Usuário"}
                        </span>
                        {isItemSuperAdmin && (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-bold rounded-full bg-warning-bg text-warning-text border border-warning-border">
                            <ShieldCheck className="w-3 h-3 text-warning-text" />
                            Principal
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-text-subtle">
                        ID: {user.id}
                      </div>
                    </div>
                  </td>

                  {/* Contato (Email / Telefone) */}
                  <td className="py-3.5 px-3 text-text-secondary whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-text-heading font-medium text-xs sm:text-sm">
                        {user.email}
                      </span>
                      {user.phone && (
                        <span className="text-xs text-text-subtle">
                          {user.phone}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* CPF */}
                  <td className="py-3.5 px-3 text-text-secondary whitespace-nowrap text-xs">
                    {user.cpf || "—"}
                  </td>

                  {/* Campo específico de Cliente: Endereço completo em 2 linhas */}
                  {activeTab === "clientes" && (
                    <td className="py-3.5 px-3 text-text-secondary text-xs max-w-60">
                      <div className="flex flex-col">
                        <span
                          className="text-text-body truncate"
                          title={
                            user.sreet
                              ? `${user.sreet}${user.sreet_number ? `, nº ${user.sreet_number}` : ""}`
                              : ""
                          }
                        >
                          {user.sreet
                            ? `${user.sreet}${user.sreet_number ? `, nº ${user.sreet_number}` : ""}`
                            : "—"}
                        </span>
                        {(user.city || user.state) && (
                          <span className="text-[11px] text-text-subtle">
                            {user.city && user.state
                              ? `${user.city} / ${user.state}`
                              : user.city || user.state}
                          </span>
                        )}
                      </div>
                    </td>
                  )}

                  {/* Provedor */}
                  <td className="py-3.5 px-3 text-text-secondary font-medium text-xs whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-surface-muted text-text-body">
                      {user.provider || "Local"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <StatusBadge status={user.status} />
                  </td>

                  {/* Data de Cadastro */}
                  <td className="py-3.5 px-3 text-text-secondary whitespace-nowrap text-[13px]">
                    {user.createdAt || "—"}
                  </td>

                  {/* Ações */}
                  <td className="py-3.5 px-3 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      {isItemSuperAdmin ? (
                        <span
                          className="inline-flex items-center h-8 text-[13px] font-medium text-warning-text bg-warning-bg px-3 rounded-lg border border-warning-border"
                          title="O Administrador Principal não pode ser inativado"
                        >
                          Imune
                        </span>
                      ) : (
                        <>
                          {onToggleStatus && (
                            <button
                              type="button"
                              onClick={() =>
                                onToggleStatus(user.id, user.status)
                              }
                              className={`inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-lg text-[13px] font-medium transition-colors cursor-pointer border ${
                                isAtivo
                                  ? "bg-warning-hover text-branco border-warning-hover hover:bg-warning-text shadow-2xs"
                                  : "bg-success-bg text-success-text border-success-border hover:bg-success-soft"
                              }`}
                              title={
                                isAtivo ? "Inativar acesso" : "Reativar acesso"
                              }
                            >
                              <Power className="w-3.5 h-3.5" />
                              <span>{isAtivo ? "Inativar" : "Reativar"}</span>
                            </button>
                          )}
                          {activeTab === "administradores" && onDelete && (
                            <div
                              className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-border-default bg-branco hover:bg-danger-bg hover:border-danger-border transition-colors"
                              title="Excluir administrador"
                            >
                              <DeleteButton onClick={() => onDelete(user)} />
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={activeTab === "clientes" ? 8 : 7}
                className="py-12 px-6 text-center text-sm text-text-subtle"
              >
                Nenhum{" "}
                {activeTab === "administradores" ? "administrador" : "cliente"}{" "}
                encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
