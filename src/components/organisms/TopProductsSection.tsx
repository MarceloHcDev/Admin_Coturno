import React from "react";
import type { TopProduto } from "../../types/adminDashboard";

interface TopProductsSectionProps {
  produtos: TopProduto[];
}

export function TopProductsSection({
  produtos,
}: TopProductsSectionProps): React.JSX.Element {
  return (
    <section className="bg-branco rounded-2xl border border-border-default p-6 shadow-sm">
      <h2 className="text-base font-bold text-text-heading mb-1">
        Produtos em destaque
      </h2>

      <p className="text-xs text-text-subtle mb-6">
        Produtos retornados pelo painel administrativo
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-text-subtle border-b">
              <th className="pb-3">Produto</th>
              <th className="pb-3">Vendas</th>
              <th className="pb-3">Receita estimada</th>
            </tr>
          </thead>

          <tbody>
            {produtos.length > 0 ? (
              produtos.map((produto) => (
                <tr key={produto.id} className="border-b border-border-light">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={produto.image || produto.foto}
                        alt={produto.name}
                        className="w-12 h-12 rounded-lg object-cover bg-surface-muted"
                      />

                      <span className="font-semibold text-text-body">
                        {produto.name}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 text-text-secondary">{produto.sales}</td>

                  <td className="py-4 font-medium text-text-body">
                    {produto.revenue}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="py-8 text-center text-text-subtle">
                  Nenhum produto disponível.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
