// src/components/organisms/Sidebar.tsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { SidebarNavItem } from "../molecules/SidebarNavItem";
import {
  HomeIcon,
  ProductsIcon,
  OrdersIcon,
  UsersIcon,
  LogoutIcon,
  LogIcon,
  ImageIcon,
} from "../atoms/Icons";

export interface SidebarProps {
  activePage?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = (): void => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_token_expires_at");
    navigate("/login", { replace: true });
  };

  return (
    <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-pretoclaro flex flex-col justify-between py-8 select-none">
      {/* Topo: Logo e Menu */}
      <div className="space-y-8">
        <div className="px-6 flex items-center justify-between">
          <span className="text-branco font-barlow font-bold text-2xl tracking-wide">
            Coturnos & Cia
          </span>
          <button
            className="text-text-subtle hover:text-branco sm:hidden"
            aria-label="Fechar menu"
            type="button"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Links de Navegação */}
        <nav className="font-barlow flex flex-col space-y-1">
          <SidebarNavItem
            icon={HomeIcon}
            label="Dashboard"
            isActive={
              activePage === "dashboard" ||
              location.pathname === "/admin" ||
              location.pathname === "/"
            }
            onClick={() => navigate("/admin")}
          />
          <SidebarNavItem
            icon={ProductsIcon}
            label="Produtos"
            isActive={
              activePage === "produtos" ||
              location.pathname === "/admin/produtos"
            }
            onClick={() => navigate("/admin/produtos")}
          />
          <SidebarNavItem
            icon={OrdersIcon}
            label="Pedidos"
            isActive={
              activePage === "pedidos" || location.pathname === "/admin/pedidos"
            }
            onClick={() => navigate("/admin/pedidos")}
          />
          <SidebarNavItem
            icon={UsersIcon}
            label="Usuários"
            isActive={
              activePage === "usuarios" ||
              location.pathname === "/admin/usuarios"
            }
            onClick={() => navigate("/admin/usuarios")}
          />
          <SidebarNavItem
            icon={ImageIcon}
            label="Imagens da Loja"
            isActive={
              activePage === "imagens" || location.pathname === "/admin/imagens"
            }
            onClick={() => navigate("/admin/imagens")}
          />
          <SidebarNavItem
            icon={LogIcon}
            label="Logs de Eventos"
            isActive={
              activePage === "logs" || location.pathname === "/admin/logs"
            }
            onClick={() => navigate("/admin/logs")}
          />
        </nav>
      </div>

      {/* Rodapé: Botão Sair */}
      <div className="px-2">
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-text-subtle hover:bg-pretoclaro hover:text-branco rounded-lg transition-colors group"
        >
          <LogoutIcon className="w-5 h-5 text-text-subtle group-hover:text-branco" />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
