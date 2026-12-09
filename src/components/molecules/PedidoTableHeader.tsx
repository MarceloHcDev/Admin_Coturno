// src/components/molecules/PedidoTableHeader.tsx
import React from "react";

export const PedidoTableHeader: React.FC = () => {
  return (
    <thead className="bg-surface-page border-b border-border-default">
      <tr>
        <th
          scope="col"
          className="py-3 px-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Pedido
        </th>
        <th
          scope="col"
          className="py-3 px-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Cliente
        </th>
        <th
          scope="col"
          className="py-3 px-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Endereço de Entrega
        </th>
        <th
          scope="col"
          className="py-3 px-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Valor Total
        </th>
        <th
          scope="col"
          className="py-3 px-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Data do Pedido
        </th>
        <th
          scope="col"
          className="py-3 px-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Status do Pagamento
        </th>
        <th
          scope="col"
          className="py-3 px-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Status do Pedido
        </th>
        <th
          scope="col"
          className="py-3 px-4 text-center text-xs font-semibold text-text-muted uppercase tracking-wider whitespace-nowrap"
        >
          Detalhes/Ações
        </th>
      </tr>
    </thead>
  );
};

export default PedidoTableHeader;
