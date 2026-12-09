// src/components/organisms/ProductTable.tsx
import React, { useState } from "react";
import ProductTableHeader from "../molecules/ProductTableHeader";
import { EditButton, DeleteButton, BoxIcon } from "../atoms/Icons";
import { getStockAlertStyle } from "../../utils/stockAlerts";

export interface Product {
  id: string | number;
  name: string;
  productType: string;
  terrainType?: string;
  brand: string;
  model: string;
  price: number | string;
  costPrice?: number | string;
  stock: number | string;
  sizes: string;
  grade?: Array<{ size: number; stock: number }>;
  color: string;
  active: "Ativo" | "Inativo" | string;
  description?: string;
  image?: string;
  images?: string[];
}

export interface ProductTableProps {
  /** Array contendo os produtos a serem exibidos */
  products: Product[];
  /** Callback acionado ao clicar no botão de edição de um produto */
  onEdit: (id: string | number) => void;
  /** Callback opcional acionado ao clicar no botão de exclusão */
  onDelete?: (id: string | number) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  onEdit,
  onDelete,
}) => {
  const [hoveredProductId, setHoveredProductId] = useState<
    string | number | null
  >(null);

  return (
    <div className="w-full min-w-0 overflow-x-auto bg-branco border border-border-strong rounded-xl shadow-sm">
      <table className="w-full border-collapse align-middle">
        <ProductTableHeader />
        <tbody className="divide-y divide-border-light text-sm text-text-heading">
          {products.map((product, index) => {
            const isLastRow =
              index >= products.length - 2 && products.length > 3;
            return (
              <tr
                key={product.id}
                className="hover:bg-surface-page/50 transition-colors"
              >
                {/* Produto */}
                <td className="py-3 px-4 flex items-center gap-3 whitespace-nowrap">
                  <div className="w-9 h-9 bg-surface-muted rounded-lg flex items-center justify-center text-text-muted shrink-0">
                    <BoxIcon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-text-primary">
                    {product.name}
                  </span>
                </td>

                {/* Tipo do Produto */}
                <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                  <div className="font-medium text-text-primary">
                    {product.productType}
                  </div>
                  {product.terrainType && (
                    <div className="text-xs text-info-text font-medium">
                      {product.terrainType}
                    </div>
                  )}
                </td>

                {/* Marca / Modelo */}
                <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                  <div className="font-medium text-text-primary">
                    {product.brand}
                  </div>
                  <div className="text-xs text-text-subtle">{product.model}</div>
                </td>

                {/* Preço */}
                <td className="py-3 px-4 font-medium text-text-primary whitespace-nowrap">
                  <div>
                    {Number(product.price || 0).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </div>
                  {product.costPrice ? (
                    <div className="text-xs text-text-subtle font-normal">
                      Custo:{" "}
                      {Number(product.costPrice).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </div>
                  ) : null}
                </td>

                {/* Estoque com Popover / Tooltip */}
                <td className="py-3 px-4 whitespace-nowrap">
                  {(() => {
                    const totalQty = Number(product.stock) || 0;
                    const totalStyle = getStockAlertStyle(totalQty, "total");
                    return (
                      <div
                        className="relative inline-block"
                        onMouseEnter={() => setHoveredProductId(product.id)}
                        onMouseLeave={() => setHoveredProductId(null)}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setHoveredProductId((prev) =>
                              prev === product.id ? null : product.id,
                            );
                          }}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium text-xs transition-all cursor-pointer ${totalStyle.badge}`}
                          title={`Estoque ${totalStyle.label.toLowerCase()} — passe o mouse ou clique para ver a grade`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${totalStyle.dot}`}
                          />
                          <span className="font-semibold">
                            {product.stock} un.
                          </span>
                        </button>

                        {/* Popover / Tooltip Flutuante */}
                        {hoveredProductId === product.id && (
                          <div
                            className={`absolute left-0 z-50 w-64 p-3 bg-branco rounded-xl shadow-xl border border-border-default text-left transition-all ${
                              isLastRow ? "bottom-full mb-2" : "top-full mt-2"
                            }`}
                          >
                            <div className="flex items-center justify-between pb-2 border-b border-border-light">
                              <span className="text-xs font-bold text-text-heading">
                                Grade por Tamanho
                              </span>
                              <span
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${totalStyle.badge}`}
                              >
                                Total: {product.stock} un.
                              </span>
                            </div>

                            {product.grade && product.grade.length > 0 ? (
                              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                                {product.grade.map((item) => {
                                  const sizeStyle = getStockAlertStyle(
                                    Number(item.stock) || 0,
                                    "size",
                                  );
                                  return (
                                    <div
                                      key={item.size}
                                      className={`flex flex-col items-center justify-center p-1.5 rounded-lg border text-center transition-colors ${sizeStyle.card}`}
                                    >
                                      <span className="text-[11px] font-bold">
                                        Nº {item.size}
                                      </span>
                                      <span
                                        className={`text-[10px] font-semibold ${sizeStyle.text}`}
                                      >
                                        {item.stock} un.
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="pt-2 text-xs text-text-muted">
                                <p className="font-medium text-text-body mb-1">
                                  Tamanhos cadastrados:
                                </p>
                                <p className="text-text-secondary bg-surface-page p-2 rounded-lg border border-border-light">
                                  {product.sizes || "Nenhum tamanho informado"}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </td>

                {/* Tamanhos */}
                <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                  {product.sizes}
                </td>

                {/* Cor */}
                <td className="py-3 px-4 text-text-secondary whitespace-nowrap">
                  {product.color}
                </td>

                {/* Status (Ativo / Inativo) */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      product.active === "Ativo"
                        ? "bg-success-bg text-success-text border border-success-border"
                        : "bg-danger-bg text-danger-text border border-danger-border"
                    }`}
                  >
                    {product.active}
                  </span>
                </td>

                {/* Ações */}
                <td className="py-3 px-4 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center gap-2">
                    <div
                      className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-border-default bg-branco hover:bg-info-bg hover:border-info-border transition-colors"
                      title="Editar produto"
                    >
                      <EditButton onClick={() => onEdit(product.id)} />
                    </div>
                    {onDelete && (
                      <div
                        className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-border-default bg-branco hover:bg-danger-bg hover:border-danger-border transition-colors"
                        title="Excluir produto"
                      >
                        <DeleteButton onClick={() => onDelete(product.id)} />
                      </div>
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

export default ProductTable;
