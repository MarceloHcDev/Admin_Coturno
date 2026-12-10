// src/components/organisms/PedidoTable.tsx
import React from "react";
import PedidoTableHeader from "../molecules/PedidoTableHeader";
import { EditButton, BoxIcon } from "../atoms/Icons";
import {
  Pedido,
  PedidoEnvioStatus,
  PedidoCompraStatus,
} from "../../types/order";

export interface PedidoTableProps {
  /** Array contendo os pedidos a serem exibidos */
  pedidos: Pedido[];
  /** Callback acionado ao clicar no botão de edição/detalhes de um pedido */
  onEdit: (id: string | number) => void;
  /** Callback opcional acionado ao clicar no botão de exclusão/cancelamento */
  onDelete?: (id: string | number) => void;
  /** Id do pedido sendo carregado no momento */
  editingId?: string | number | null;
  /** Indicador de loading na ação de editar */
  editLoading?: boolean;
}

const statusCompraStyles: Record<PedidoCompraStatus, string> = {
  Pendente: "bg-warning-bg text-warning-text border border-warning-border",
  Aprovado: "bg-indigo-bg text-indigo-text border border-indigo-border",
  Processando: "bg-indigo-bg text-indigo-text border border-indigo-border",
  Recusado: "bg-success-bg text-success-text border border-success-border",
  Cancelado: "bg-danger-bg text-danger-text border border-danger-border",
  Reembolsado: "bg-indigo-bg text-indigo-text border border-indigo-border",
  Em_contestação: "bg-danger-bg text-danger-text border border-danger-border",
};

const statusEnvioStyles: Record<string, string> = {
  pending: "bg-warning-bg text-warning-text border border-warning-border",
  Pendente: "bg-warning-bg text-warning-text border border-warning-border",
  paid: "bg-success-bg text-success-text border border-success-border",
  Pago: "bg-success-bg text-success-text border border-success-border",
  preparing: "bg-warning-bg text-warning-text border border-warning-border",
  "Em Separação": "bg-warning-bg text-warning-text border border-warning-border",
  shipped: "bg-indigo-bg text-indigo-text border border-indigo-border",
  Enviado: "bg-indigo-bg text-indigo-text border border-indigo-border",
  delivered: "bg-success-bg text-success-text border border-success-border",
  Entregue: "bg-success-bg text-success-text border border-success-border",
  cancelled: "bg-danger-bg text-danger-text border border-danger-border",
  Cancelado: "bg-danger-bg text-danger-text border border-danger-border",
};

const normalizeStatus = (raw?: string | null): string => {
  if (!raw) return "pending";
  const s = String(raw).toLowerCase().trim();
  const map: Record<string, string> = {
    pendente: "pending",
    pending: "pending",
    pago: "paid",
    paid: "paid",
    aprovado: "paid",
    "em separação": "preparing",
    "em separacao": "preparing",
    em_separacao: "preparing",
    preparing: "preparing",
    enviado: "shipped",
    shipped: "shipped",
    entregue: "delivered",
    delivered: "delivered",
    cancelado: "cancelled",
    cancelled: "cancelled",
  };
  return map[s] || s;
};

export const PedidoTable: React.FC<PedidoTableProps> = ({
  pedidos,
  onEdit,
  editingId,
  editLoading,
}) => {
  return (
    <div className="w-full min-w-0 overflow-x-auto bg-branco border border-border-strong rounded-xl shadow-sm">
      <table className="w-full border-collapse align-middle">
        <PedidoTableHeader />
        <tbody className="divide-y divide-border-light text-sm text-text-heading">
          {pedidos.map((pedido) => {
            const currentStatus = normalizeStatus(
              pedido.status || pedido.statusEnvio,
            );

            return (
              <tr
                key={pedido.id}
                className="hover:bg-surface-page/50 transition-colors"
              >
                {/* Pedido */}
                <td className="py-3 px-4 flex items-center gap-3 whitespace-nowrap">
                  <div className="w-9 h-9 bg-surface-muted rounded-lg flex items-center justify-center text-text-muted shrink-0">
                    <BoxIcon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-text-primary">
                    #{pedido.id}
                  </span>
                </td>

                <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                  {pedido.cliente || `Cliente #${pedido.usuarioId}`}
                </td>

                {/* Endereço de Entrega (endereco_id) */}
                <td
                  className="py-3 px-4 text-text-secondary whitespace-nowrap max-w-xs truncate"
                  title={
                    pedido.endereco?.texto || pedido.endereco?.logradouro || ""
                  }
                >
                  {pedido.endereco?.texto ??
                    pedido.endereco?.logradouro ??
                    `Endereço #${pedido.enderecoId}`}
                </td>

                {/* Valor Total */}
                <td className="py-3 px-4 font-medium text-text-primary whitespace-nowrap">
                  {Number(pedido.valorTotal || 0).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </td>

                {/* Data do Pedido */}
                <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                  {new Date(pedido.dataPedido).toLocaleString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>

                {/* Status Compra */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      statusCompraStyles[
                        pedido.statusCompra as PedidoCompraStatus
                      ] ?? "bg-surface-page text-text-body border border-border-default"
                    }`}
                  >
                    {pedido.statusCompra}
                  </span>
                </td>

                {/* Status Envio (Badge) */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      statusEnvioStyles[
                        pedido.statusEnvio as PedidoEnvioStatus
                      ] ??
                      statusEnvioStyles[currentStatus] ??
                      "bg-surface-page text-text-body border border-border-default"
                    }`}
                  >
                    {pedido.statusEnvio}
                  </span>
                </td>

                {/* Ações */}
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center gap-2">
                    {editLoading && editingId === pedido.id ? (
                      <div className="w-5 h-5 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-indigo-hover border-t-transparent" />
                      </div>
                    ) : (
                      <EditButton onClick={() => onEdit(pedido.id)} />
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PedidoTable;
