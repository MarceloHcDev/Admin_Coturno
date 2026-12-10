import React, { useState, useEffect } from "react";
import Sidebar from "../components/organisms/Sidebar";
import SearchInput from "../components/atoms/SearchInput";
import UserTable, { UserItem } from "../components/organisms/UserTable";
import NovoAdminModal, {
  CreateAdminData,
} from "../components/organisms/NovoAdminModal";
import { api } from "../services/api";
import { Toast, ToastType } from "../components/molecules/Toast";
import ConfirmModal from "../components/molecules/ConfirmModal";
import { Users, Shield, UserPlus, RefreshCw, Lock } from "lucide-react";

export default function UsuariosGestao(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<"clientes" | "administradores">(
    "clientes",
  );
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [savingAdmin, setSavingAdmin] = useState<boolean>(false);
  const [deletingUser, setDeletingUser] = useState<UserItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [statusTargetUser, setStatusTargetUser] = useState<UserItem | null>(
    null,
  );
  const [isTogglingStatus, setIsTogglingStatus] = useState<boolean>(false);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  // Informações do administrador logado
  const [currentUser, setCurrentUser] = useState<{
    email: string;
    isSuperAdmin: boolean;
  } | null>(null);

  const showToast = (message: string, type: ToastType = "info") => {
    setToast({ message, type });
  };

  // Carrega informações do usuário logado via /auth/me
  const carregarSessao = async () => {
    try {
      const res = await api.get("/auth/me");
      const u = res.data?.data?.usuario || res.data?.data || res.data;
      const isSuper = Boolean(u?.is_super_admin || u?.isSuperAdmin);
      setCurrentUser({
        email: u?.email || "",
        isSuperAdmin: isSuper,
      });
    } catch (err) {
      console.warn("Não foi possível identificar sessão em /auth/me:", err);
    }
  };

  // Carrega lista de usuários da API real
  const carregarUsuarios = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/usuarios");
      const list = res.data?.data || [];
      setUsers(list);
    } catch (err: any) {
      console.error("Erro ao carregar usuários:", err);
      showToast(
        "Não foi possível carregar a lista de usuários da API.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarSessao();
    carregarUsuarios();
  }, []);

  // Abre modal de confirmação para alternar status (Ativo/Inativo)
  const handleToggleStatusRequest = (id: string | number) => {
    const target = users.find((u) => String(u.id) === String(id));
    if (target) {
      setStatusTargetUser(target);
    }
  };

  // Confirma alteração de status (Ativo/Inativo)
  const handleConfirmToggleStatus = async () => {
    if (!statusTargetUser) return;

    const isAtivo = statusTargetUser.status?.toLowerCase() === "ativo";

    try {
      setIsTogglingStatus(true);
      await api.patch(`/admin/usuarios/${statusTargetUser.id}/toggle-status`);
      showToast(
        isAtivo
          ? "Usuário inativado com sucesso!"
          : "Usuário reativado com sucesso!",
        "success",
      );
      // Atualiza estado local imediatamente
      setUsers((prev) =>
        prev.map((u) => {
          if (String(u.id) === String(statusTargetUser.id)) {
            const nextStatus = isAtivo ? "inativo" : "ativo";
            return { ...u, status: nextStatus };
          }
          return u;
        }),
      );
      setStatusTargetUser(null);
    } catch (err: any) {
      console.error("Erro ao alterar status:", err);
      const msg =
        err.response?.data?.message || "Falha ao alterar status do usuário.";
      showToast(msg, "error");
    } finally {
      setIsTogglingStatus(false);
    }
  };

  // Cadastro de Novo Administrador
  const handleCreateAdmin = async (data: CreateAdminData) => {
    try {
      setSavingAdmin(true);
      await api.post("/usuarios", {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        cpf: data.cpf,
        phone: data.phone,
        password: data.password,
        role: "admin",
        type: "Administrador",
      });
      showToast("Novo Administrador cadastrado com sucesso!", "success");
      setIsModalOpen(false);
      await carregarUsuarios();
    } catch (err: any) {
      console.error("Erro ao cadastrar administrador:", err);
      const msg =
        err.response?.data?.message || "Falha ao cadastrar administrador.";
      showToast(msg, "error");
    } finally {
      setSavingAdmin(false);
    }
  };

  // Exclusão lógica (Soft Delete) de Administrador
  const handleConfirmDelete = async () => {
    if (!deletingUser) return;

    try {
      setIsDeleting(true);
      await api.delete(`/usuarios/${deletingUser.id}`);
      setUsers((prev) =>
        prev.filter((u) => String(u.id) !== String(deletingUser.id)),
      );
      showToast("Administrador excluído com sucesso!", "success");
      setDeletingUser(null);
    } catch (err: any) {
      console.error("Erro ao excluir administrador:", err);
      const msg =
        err.response?.data?.message || "Falha ao excluir administrador.";
      showToast(msg, "error");
    } finally {
      setIsDeleting(false);
    }
  };

  // Separação em abas por tipo
  const clientesList = users.filter((u) => {
    const isAdm =
      u.type === "Administrador" ||
      u.role === "admin" ||
      u.role === "Administrador";
    return !isAdm;
  });

  const administradoresList = users.filter((u) => {
    const isAdm =
      u.type === "Administrador" ||
      u.role === "admin" ||
      u.role === "Administrador";
    return isAdm;
  });

  // Lista base da aba ativa
  const currentTabList =
    activeTab === "clientes" ? clientesList : administradoresList;

  // Filtro por termo de busca
  const filteredUsers = currentTabList.filter((user) => {
    const term = searchTerm.toLowerCase();
    const fullName =
      `${user.firstName || ""} ${user.lastName || ""}`.toLowerCase();
    const email = (user.email || "").toLowerCase();
    const cpf = (user.cpf || "").toLowerCase();
    const city = (user.city || "").toLowerCase();
    return (
      fullName.includes(term) ||
      email.includes(term) ||
      cpf.includes(term) ||
      city.includes(term)
    );
  });

  const isSuperAdmin = Boolean(currentUser?.isSuperAdmin);

  return (
    <div className="flex bg-surface-page min-h-screen text-text-heading">
      <Sidebar activePage="usuarios" />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <main className="flex-1 ml-64 p-6 lg:p-8 min-w-0">
        <div className="w-full max-w-[1600px] mx-auto space-y-6">
          {/* Header da Página */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-default">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-text-primary">
                  Gestão de Usuários
                </h1>
                {isSuperAdmin && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-warning-soft text-warning-text border border-warning-border">
                    Modo Super ADM
                  </span>
                )}
              </div>
              <p className="text-sm text-text-muted">
                Gerencie clientes da loja e operadores administradores do
                sistema
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={carregarUsuarios}
                disabled={loading}
                className="p-2 text-text-secondary hover:text-text-primary bg-branco border border-border-default rounded-lg shadow-2xs hover:bg-surface-page transition-colors cursor-pointer"
                title="Recarregar dados"
              >
                <RefreshCw
                  className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                />
              </button>

              {activeTab === "administradores" && isSuperAdmin && (
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-purple-hover hover:bg-purple-text text-branco font-medium text-sm rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Novo Administrador</span>
                </button>
              )}
            </div>
          </div>

          {/* Abas Superiores [ ■ Clientes ] e [ ■■ Administradores ] */}
          <div className="flex items-center gap-3 border-b border-border-default pb-px">
            <button
              type="button"
              onClick={() => {
                setActiveTab("clientes");
                setSearchTerm("");
              }}
              className={`flex items-center gap-2.5 px-5 py-3 font-semibold text-sm border-b-2 transition-all cursor-pointer ${
                activeTab === "clientes"
                  ? "border-info-hover text-info-text bg-branco/50 rounded-t-lg"
                  : "border-transparent text-text-muted hover:text-text-heading hover:border-border-strong"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Clientes</span>
              <span
                className={`ml-1 text-xs px-2 py-0.5 rounded-full font-bold ${
                  activeTab === "clientes"
                    ? "bg-info-soft text-info-text"
                    : "bg-surface-subtle text-text-secondary"
                }`}
              >
                {clientesList.length}
              </span>
            </button>

            {/* Aba Administradores visível para todos os admins, ou com badge de acesso restrito */}
            <button
              type="button"
              onClick={() => {
                setActiveTab("administradores");
                setSearchTerm("");
              }}
              className={`flex items-center gap-2.5 px-5 py-3 font-semibold text-sm border-b-2 transition-all cursor-pointer ${
                activeTab === "administradores"
                  ? "border-purple-hover text-purple-text bg-branco/50 rounded-t-lg"
                  : "border-transparent text-text-muted hover:text-text-heading hover:border-border-strong"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Administradores</span>
              <span
                className={`ml-1 text-xs px-2 py-0.5 rounded-full font-bold ${
                  activeTab === "administradores"
                    ? "bg-purple-soft text-purple-text"
                    : "bg-surface-subtle text-text-secondary"
                }`}
              >
                {administradoresList.length}
              </span>
            </button>
          </div>

          {/* Banner de permissão para operadores comuns na aba de Administradores */}
          {activeTab === "administradores" && !isSuperAdmin && (
            <div className="p-3.5 bg-purple-bg border border-purple-border rounded-xl flex items-center gap-2.5 text-xs text-purple-text">
              <Lock className="w-4 h-4 text-purple-text shrink-0" />
              <span>
                Visualização em modo somente-leitura. Apenas o{" "}
                <strong>Administrador Principal (Super ADM)</strong> pode
                cadastrar novos administradores ou alterar permissões de acesso.
              </span>
            </div>
          )}

          {/* Barra de Busca */}
          <div className="w-full">
            <SearchInput
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Buscar em ${activeTab === "clientes" ? "clientes" : "administradores"} por nome, email, CPF ou cidade...`}
            />
          </div>

          {/* Conteúdo Principal / Tabela */}
          {loading ? (
            <div className="bg-branco rounded-xl border border-border-default p-12 text-center text-text-subtle">
              <div className="w-8 h-8 border-2 border-border-strong border-t-blue-600 rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm">Carregando usuários da API...</p>
            </div>
          ) : (
            <UserTable
              users={filteredUsers}
              activeTab={activeTab}
              onToggleStatus={
                // Se for aba administradores e não for super admin, não passa ação de toggle
                activeTab === "administradores" && !isSuperAdmin
                  ? undefined
                  : handleToggleStatusRequest
              }
              onDelete={
                activeTab === "administradores" && isSuperAdmin
                  ? (user) => setDeletingUser(user)
                  : undefined
              }
              isCurrentUserSuperAdmin={isSuperAdmin}
            />
          )}
        </div>
      </main>

      {/* Modal de Criação de Administrador */}
      <NovoAdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateAdmin}
        loading={savingAdmin}
      />

      {/* Modal de Confirmação de Inativação / Reativação */}
      <ConfirmModal
        isOpen={Boolean(statusTargetUser)}
        variant={
          statusTargetUser?.status?.toLowerCase() === "ativo"
            ? "warning"
            : "success"
        }
        title={
          statusTargetUser?.status?.toLowerCase() === "ativo"
            ? "Inativar Usuário"
            : "Reativar Usuário"
        }
        message={
          statusTargetUser
            ? statusTargetUser.status?.toLowerCase() === "ativo"
              ? `Tem certeza que deseja inativar "${statusTargetUser.firstName} ${statusTargetUser.lastName}" (${statusTargetUser.email})? O acesso será bloqueado imediatamente.`
              : `Tem certeza que deseja reativar "${statusTargetUser.firstName} ${statusTargetUser.lastName}" (${statusTargetUser.email})?`
            : ""
        }
        confirmText={
          statusTargetUser?.status?.toLowerCase() === "ativo"
            ? "Sim, Inativar"
            : "Sim, Reativar"
        }
        loadingText={
          statusTargetUser?.status?.toLowerCase() === "ativo"
            ? "Inativando..."
            : "Reativando..."
        }
        cancelText="Cancelar"
        loading={isTogglingStatus}
        onConfirm={handleConfirmToggleStatus}
        onCancel={() => setStatusTargetUser(null)}
      />

      {/* Modal de Confirmação de Exclusão (Soft Delete) */}
      <ConfirmModal
        isOpen={Boolean(deletingUser)}
        title="Excluir Administrador"
        message={
          deletingUser
            ? `Tem certeza que deseja excluir o administrador "${deletingUser.firstName} ${deletingUser.lastName}" (${deletingUser.email})? O acesso será revogado imediatamente.`
            : ""
        }
        confirmText="Sim, Excluir"
        cancelText="Cancelar"
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingUser(null)}
      />
    </div>
  );
}
