import React, {
  ChangeEvent,
  FormEvent,
  useMemo,
  useEffect,
  useState,
  useRef,
} from "react";
import {
  ProductFormData,
  AVAILABLE_SIZES,
} from "../../hooks/useProdutosCatalogo";
import { getStockAlertStyle } from "../../utils/stockAlerts";
import { StockAlertLegend } from "../atoms/StockAlertLegend";

export interface ProductFormProps {
  formMode: "create" | "edit";
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
  selectedFiles: File[];
  existingImages?: string[];
  topMarcas?: string[];
  topTipos?: string[];
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onRemoveFile: (index: number) => void;
  onRemoveExistingImage?: (index: number) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  saving: boolean;
}

const PRODUCT_TYPE_GROUPS = [
  {
    label: "Coturnos e Sapatos",
    items: ["Coturnos Militares", "Sapatos Sociais"],
  },
  {
    label: "Acessórios",
    items: [
      "Cintos e Coldres",
      "Mochilas",
      "Meias Térmicas",
      "Bonés e Chapéus",
    ],
  },
];

export const ProductForm: React.FC<ProductFormProps> = ({
  formMode,
  formData,
  setFormData,
  selectedFiles,
  existingImages = [],
  topMarcas = [],
  topTipos: _topTipos = [],
  onFileChange,
  onRemoveFile,
  onRemoveExistingImage,
  onSubmit,
  onCancel,
  saving,
}) => {
  // Gera URLs de preview em memória para cada arquivo selecionado
  const previewUrls = useMemo(() => {
    return selectedFiles.map((file) => URL.createObjectURL(file));
  }, [selectedFiles]);

  // Libera a memória quando os arquivos mudam ou o componente desmonta
  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const totalFotosAtivas =
    (formMode === "edit" ? existingImages.length : 0) + selectedFiles.length;
  const slotsRestantes = Math.max(0, 6 - totalFotosAtivas);

  const [bulkQuantity, setBulkQuantity] = useState<string>("5");
  const [activePopup, setActivePopup] = useState<
    "tipo" | "terreno" | "marca" | null
  >(null);

  const tipoRef = useRef<HTMLDivElement>(null);
  const terrenoRef = useRef<HTMLDivElement>(null);
  const marcaRef = useRef<HTMLDivElement>(null);

  // Fecha o popup somente quando o usuário clica fora do campo correspondente
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        activePopup === "tipo" &&
        tipoRef.current &&
        !tipoRef.current.contains(target)
      ) {
        setActivePopup(null);
      } else if (
        activePopup === "terreno" &&
        terrenoRef.current &&
        !terrenoRef.current.contains(target)
      ) {
        setActivePopup(null);
      } else if (
        activePopup === "marca" &&
        marcaRef.current &&
        !marcaRef.current.contains(target)
      ) {
        setActivePopup(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activePopup]);

  // Calcula o total de estoque a partir da grade
  const totalGradeStock = useMemo(() => {
    if (!formData.grade) return 0;
    return Object.values(formData.grade).reduce(
      (acc, val) => acc + (Number(val) || 0),
      0,
    );
  }, [formData.grade]);

  const handleSizeStockChange = (size: number, qty: number) => {
    const updatedGrade = { ...(formData.grade || {}), [size]: qty };
    const total = Object.values(updatedGrade).reduce(
      (acc, val) => acc + (Number(val) || 0),
      0,
    );
    const activeSizes = Object.entries(updatedGrade)
      .filter(([_, q]) => Number(q) > 0)
      .map(([s]) => s)
      .join(", ");

    setFormData((prev) => ({
      ...prev,
      grade: updatedGrade,
      stock: total,
      sizes: activeSizes,
    }));
  };

  const handleApplyToAll = (qty: number) => {
    const updatedGrade: Record<number, number> = {};
    AVAILABLE_SIZES.forEach((s) => (updatedGrade[s] = qty));
    const total = qty * AVAILABLE_SIZES.length;
    const activeSizes = qty > 0 ? AVAILABLE_SIZES.join(", ") : "";

    setFormData((prev) => ({
      ...prev,
      grade: updatedGrade,
      stock: total,
      sizes: activeSizes,
    }));
  };

  const handleApplyDefault37to44 = (qty: number = 5) => {
    const updatedGrade: Record<number, number> = {};
    AVAILABLE_SIZES.forEach((s) => {
      updatedGrade[s] = s >= 37 && s <= 44 ? qty : 0;
    });
    const total = qty * 8;
    const activeSizes = "37, 38, 39, 40, 41, 42, 43, 44";

    setFormData((prev) => ({
      ...prev,
      grade: updatedGrade,
      stock: total,
      sizes: activeSizes,
    }));
  };

  const handleClearAll = () => {
    handleApplyToAll(0);
  };

  return (
    <div className="w-full bg-branco p-6 rounded-xl border border-border-light shadow-sm space-y-6">
      <h2 className="text-xl font-bold text-text-primary">
        {formMode === "edit" ? "Editar Produto" : "Cadastrar Novo Produto"}
      </h2>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Nome do Produto */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-text-secondary">
              Nome do Produto
            </label>
            <input
              type="text"
              placeholder="Ex: Coturno Tático Militar"
              className="p-2 border border-border-default rounded-lg focus:outline-none focus:border-info text-text-primary"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          {/* Tipo do Produto */}
          <div ref={tipoRef} className="flex flex-col space-y-1 relative">
            <label className="text-sm font-medium text-text-secondary">
              Tipo do produto
            </label>
            <input
              type="text"
              value={formData.productType}
              onChange={() => {}}
              required
              tabIndex={-1}
              aria-hidden="true"
              className="sr-only"
            />
            <button
              type="button"
              onClick={() =>
                setActivePopup((prev) => (prev === "tipo" ? null : "tipo"))
              }
              className={`w-full p-2 border rounded-lg bg-branco text-left flex items-center justify-between transition-colors cursor-pointer focus:outline-none ${
                activePopup === "tipo"
                  ? "border-info ring-2 ring-info/15"
                  : "border-border-default hover:border-border-strong"
              }`}
            >
              <span
                className={
                  formData.productType
                    ? "text-text-primary font-medium"
                    : "text-text-subtle"
                }
              >
                {formData.productType || "Selecione o tipo do produto..."}
              </span>
              <svg
                className={`w-4 h-4 text-text-subtle transition-transform duration-150 ${
                  activePopup === "tipo" ? "rotate-180 text-info-text" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {activePopup === "tipo" && (
              <div className="absolute top-full left-0 mt-1 z-30 w-full min-w-64 p-3 bg-branco rounded-xl shadow-xl border border-border-default space-y-3">
                {PRODUCT_TYPE_GROUPS.map((group) => (
                  <div key={group.label}>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-text-subtle mb-1.5">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tipo) => {
                        const isSelected = formData.productType === tipo;
                        return (
                          <button
                            key={tipo}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                productType: tipo,
                              }));
                              setActivePopup(null);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                              isSelected
                                ? "bg-info-hover text-branco border-info-hover font-semibold shadow-xs"
                                : "bg-surface-page hover:bg-info-bg hover:text-info-text text-text-body border-border-default"
                            }`}
                          >
                            {tipo}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tipo de Terreno */}
          <div ref={terrenoRef} className="flex flex-col space-y-1 relative">
            <label className="text-sm font-medium text-text-secondary">
              Tipo de Terreno
            </label>
            <input
              type="text"
              placeholder="Selecione ou digite o terreno..."
              className="p-2 border border-border-default rounded-lg focus:outline-none focus:border-info text-text-primary bg-branco"
              value={formData.terrainType}
              onFocus={() => setActivePopup("terreno")}
              onClick={() => setActivePopup("terreno")}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  terrainType: e.target.value,
                })
              }
            />
            {activePopup === "terreno" && (
              <div className="absolute top-full left-0 mt-1 z-30 w-full min-w-60 p-2.5 bg-branco rounded-xl shadow-xl border border-border-default animate-in fade-in duration-100">
                <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-border-light">
                  <span className="text-[11px] font-bold text-text-body">
                    Opções de Terreno:
                  </span>
                  <span className="text-[10px] text-info-text font-medium">
                    Clique para selecionar ou digite
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Multiterreno",
                    "Tático/Militar",
                    "Urbano/Asfalto",
                    "Trilha/Lama",
                  ].map((terreno) => (
                    <button
                      key={terreno}
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          terrainType: terreno,
                        }));
                        setActivePopup(null);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                        formData.terrainType?.toLowerCase() ===
                        terreno.toLowerCase()
                          ? "bg-info-hover text-branco border-info-hover font-semibold shadow-xs"
                          : "bg-surface-page hover:bg-info-bg hover:text-info-text text-text-body border-border-default"
                      }`}
                    >
                      {terreno}
                    </button>
                  ))}
                </div>
                <div className="pt-2 mt-2 border-t border-border-light text-[10px] text-text-subtle">
                  💡 Clique em uma opção acima ou digite livremente no campo.
                </div>
              </div>
            )}
          </div>

          {/* Modelo */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-text-secondary">Modelo</label>
            <input
              type="text"
              placeholder="Ex: Combat X"
              className="p-2 border border-border-default rounded-lg focus:outline-none focus:border-info text-text-primary"
              value={formData.model}
              onChange={(e) =>
                setFormData({ ...formData, model: e.target.value })
              }
            />
          </div>

          {/* Marca */}
          <div ref={marcaRef} className="flex flex-col space-y-1 relative">
            <label className="text-sm font-medium text-text-secondary">Marca</label>
            <input
              type="text"
              placeholder="Selecione ou digite a marca..."
              className="p-2 border border-border-default rounded-lg focus:outline-none focus:border-info text-text-primary bg-branco"
              value={formData.brand}
              onFocus={() => setActivePopup("marca")}
              onClick={() => setActivePopup("marca")}
              onChange={(e) =>
                setFormData({ ...formData, brand: e.target.value })
              }
              required
            />
            {activePopup === "marca" && topMarcas && topMarcas.length > 0 && (
              <div className="absolute top-full left-0 mt-1 z-30 w-full min-w-60 p-2.5 bg-branco rounded-xl shadow-xl border border-border-default animate-in fade-in duration-100">
                <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-border-light">
                  <span className="text-[11px] font-bold text-text-body">
                    Mais frequentes:
                  </span>
                  <span className="text-[10px] text-info-text font-medium">
                    Clique para selecionar ou digite
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {topMarcas.map((marca) => (
                    <button
                      key={marca}
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, brand: marca }));
                        setActivePopup(null);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                        formData.brand?.toLowerCase() === marca.toLowerCase()
                          ? "bg-info-hover text-branco border-info-hover font-semibold shadow-xs"
                          : "bg-surface-page hover:bg-info-bg hover:text-info-text text-text-body border-border-default"
                      }`}
                    >
                      {marca}
                    </button>
                  ))}
                </div>
                <div className="pt-2 mt-2 border-t border-border-light text-[10px] text-text-subtle">
                  💡 Clique em uma opção acima ou digite livremente no campo.
                </div>
              </div>
            )}
          </div>

          {/* Preço de Venda */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-text-secondary">
              Preço de Venda (R$)
            </label>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              className="p-2 border border-border-default rounded-lg focus:outline-none focus:border-info text-text-primary"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              required
            />
          </div>

          {/* Preço de Custo */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-text-secondary">
              Preço de Custo (R$)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`p-2 border rounded-lg focus:outline-none text-text-primary ${
                formData.costPrice !== "" &&
                Number(formData.price) > 0 &&
                Number(formData.costPrice) >= Number(formData.price)
                  ? "border-danger focus:border-danger bg-danger-bg/40"
                  : "border-border-default focus:border-info"
              }`}
              value={formData.costPrice}
              onChange={(e) =>
                setFormData({ ...formData, costPrice: e.target.value })
              }
            />
            {formData.costPrice !== "" &&
              Number(formData.price) > 0 &&
              Number(formData.costPrice) >= Number(formData.price) && (
                <span className="text-xs text-danger-hover font-medium">
                  O preço de custo deve ser menor que o preço de venda.
                </span>
              )}
          </div>

          {/* Cor */}
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-text-secondary">
              Cor Predominante
            </label>
            <input
              type="text"
              placeholder="Ex: Preto"
              className="p-2 border border-border-default rounded-lg focus:outline-none focus:border-info text-text-primary"
              value={formData.color}
              onChange={(e) =>
                setFormData({ ...formData, color: e.target.value })
              }
              required
            />
          </div>
        </div>

        {/* Grade de Numeração e Estoque por Tamanho (35 ao 46) */}
        <div className="flex flex-col space-y-3 p-4 bg-surface-page/80 border border-border-default/80 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <label className="text-sm font-bold text-text-heading">
                  Grade de Numeração e Estoque por Tamanho (35 ao 46)
                </label>
                {(() => {
                  const totalStyle = getStockAlertStyle(
                    totalGradeStock,
                    "total",
                  );
                  return (
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full border ${totalStyle.badge}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${totalStyle.dot}`}
                      />
                      Total: {totalGradeStock} pares
                    </span>
                  );
                })()}
              </div>
              <p className="text-xs text-text-muted mt-0.5">
                Defina a quantidade exata para cada numeração. Os tamanhos com
                quantidade maior que zero serão exibidos na loja.
              </p>
            </div>

            {/* Ações rápidas */}
            <div className="flex items-center flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleApplyDefault37to44(5)}
                className="px-2.5 py-1.5 bg-branco hover:bg-surface-muted text-text-body border border-border-default rounded-lg font-medium transition-colors cursor-pointer"
                title="Aplica 5 unidades nos tamanhos de 37 a 44 e zera os outros"
              >
                Padrão (37 ao 44)
              </button>

              <div className="flex items-center bg-branco border border-border-default rounded-lg overflow-hidden">
                <input
                  type="number"
                  min="0"
                  placeholder="Qtd"
                  className="w-12 px-1.5 py-1 text-center text-text-heading outline-none text-xs"
                  value={bulkQuantity}
                  onChange={(e) => setBulkQuantity(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => {
                    const q = Math.max(0, parseInt(bulkQuantity || "0", 10));
                    handleApplyToAll(q);
                  }}
                  className="px-2.5 py-1 bg-surface-muted hover:bg-surface-subtle text-text-body font-medium border-l border-border-default transition-colors cursor-pointer"
                >
                  Aplicar a Todos
                </button>
              </div>

              <button
                type="button"
                onClick={handleClearAll}
                className="px-2 py-1.5 text-danger-text hover:bg-danger-bg rounded-lg font-medium transition-colors cursor-pointer"
              >
                Zerar
              </button>
            </div>
          </div>

          {/* Grid com os 12 tamanhos */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2 pt-1">
            {AVAILABLE_SIZES.map((size) => {
              const qty = formData.grade?.[size] ?? 0;
              const sizeStyle = getStockAlertStyle(qty, "size");
              return (
                <div
                  key={size}
                  className={`flex flex-col items-center justify-between p-2 rounded-lg border transition-all ${sizeStyle.card}`}
                >
                  <span className={`text-xs font-bold ${sizeStyle.text}`}>
                    Nº {size}
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="9999"
                    className="w-full text-center mt-1 p-1 text-sm font-semibold border border-border-default rounded focus:border-info focus:outline-none text-text-primary bg-branco"
                    value={qty === 0 ? "" : qty}
                    placeholder="0"
                    onChange={(e) => {
                      const val = Math.max(
                        0,
                        parseInt(e.target.value || "0", 10),
                      );
                      handleSizeStockChange(size, isNaN(val) ? 0 : val);
                    }}
                  />
                  <span
                    className={`text-[10px] font-medium mt-0.5 ${sizeStyle.text}`}
                  >
                    {qty} un.
                  </span>
                </div>
              );
            })}
          </div>
          <div className="pt-1 border-t border-border-default/70">
            <StockAlertLegend scope="both" />
          </div>
        </div>

        {/* Descrição */}
        <div className="flex flex-col space-y-1">
          <label className="text-sm font-medium text-text-secondary">
            Descrição
          </label>
          <textarea
            rows={3}
            placeholder="Digite os detalhes e especificações do produto..."
            className="p-2 border border-border-default rounded-lg focus:outline-none focus:border-info text-text-primary"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>

        {/* Status do Produto */}
        <div className="flex flex-col space-y-1">
          <label className="text-sm font-medium text-text-secondary">
            Status do Produto
          </label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, active: "Ativo" })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border cursor-pointer ${
                formData.active === "Ativo"
                  ? "bg-success-hover text-branco border-success-hover shadow-sm"
                  : "bg-branco text-text-body border-border-default hover:bg-surface-page"
              }`}
            >
              Ativo
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, active: "Inativo" })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border cursor-pointer ${
                formData.active === "Inativo"
                  ? "bg-danger-hover text-branco border-danger-hover shadow-sm"
                  : "bg-branco text-text-body border-border-default hover:bg-surface-page"
              }`}
            >
              Inativo
            </button>
          </div>
        </div>

        {/* Seção de Fotos do Produto com Validação Visual */}
        <div className="space-y-4 pt-2">
          {/* Status Geral de Fotos */}
          <div className="flex items-center justify-between pb-1 border-b border-border-light">
            <div>
              <span className="text-sm font-bold text-text-heading">
                Fotos do Produto
              </span>
              <span className="text-xs text-text-subtle ml-2">
                (Mínimo 2, Máximo 6 fotos)
              </span>
            </div>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                totalFotosAtivas >= 2 && totalFotosAtivas <= 6
                  ? "bg-success-bg text-success-text border-success-border"
                  : "bg-warning-bg text-warning-text border-warning-border"
              }`}
            >
              {totalFotosAtivas} de 6 fotos{" "}
              {totalFotosAtivas < 2 && "(faltam fotos)"}
            </span>
          </div>

          {/* Fotos Atuais do Banco (se em edição) */}
          {formMode === "edit" && existingImages.length > 0 && (
            <div className="flex flex-col space-y-2 p-4 bg-surface-page border border-border-default rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-text-body">
                  Fotos Atuais Cadastradas ({existingImages.length})
                </span>
                <span className="text-xs text-text-muted">
                  Clique no <span className="font-bold text-danger-hover">×</span>{" "}
                  para remover fotos do banco
                </span>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                {existingImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="relative group rounded-xl overflow-hidden border border-border-default bg-branco shadow-xs w-24 h-24 flex flex-col items-center justify-center shrink-0 transition-transform hover:scale-102"
                  >
                    <img
                      src={imgUrl}
                      alt={`Foto atual #${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0 inset-x-0 bg-surface-dark/70 text-[10px] text-branco text-center py-0.5 font-semibold">
                      #{idx + 1} Atual
                    </span>
                    {onRemoveExistingImage && (
                      <button
                        type="button"
                        onClick={() => onRemoveExistingImage(idx)}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-surface-dark/80 hover:bg-danger-hover text-branco flex items-center justify-center text-xs font-bold transition-colors cursor-pointer shadow-sm"
                        title="Remover esta foto do produto"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Adição de Novas Fotos */}
          <div className="flex flex-col space-y-2">
            <div className="flex items-center space-x-3">
              <label
                className={`border font-medium px-4 py-2 rounded-lg transition-colors text-sm flex items-center justify-center gap-1.5 ${
                  slotsRestantes > 0
                    ? "cursor-pointer bg-surface-muted hover:bg-surface-subtle text-text-body border-border-default"
                    : "cursor-not-allowed bg-surface-muted text-text-subtle border-border-default opacity-60"
                }`}
              >
                <span className="font-bold">+</span>
                <span>
                  {selectedFiles.length === 0
                    ? formMode === "edit"
                      ? `Adicionar Mais Fotos (${slotsRestantes} vaga${slotsRestantes === 1 ? "" : "s"})`
                      : "Adicionar Imagem"
                    : `Adicionar Mais (${slotsRestantes} vaga${slotsRestantes === 1 ? "" : "s"})`}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={slotsRestantes <= 0}
                  className="hidden"
                  onChange={onFileChange}
                />
              </label>

              <span className="text-xs text-text-muted">
                {slotsRestantes > 0
                  ? `Você ainda pode selecionar mais ${slotsRestantes} foto(s) para completar.`
                  : "Limite máximo de 6 fotos atingido."}
              </span>
            </div>

            {/* Mini Thumbnails Visuais das Novas Fotos Selecionadas */}
            {selectedFiles.length > 0 && (
              <div className="space-y-1 pt-1">
                <span className="text-xs font-semibold text-text-secondary">
                  Novas fotos adicionadas para envio ({selectedFiles.length}):
                </span>
                <div className="flex flex-wrap gap-3 pt-1">
                  {selectedFiles.map((file, idx) => (
                    <div
                      key={`${file.name}-${idx}`}
                      className="relative group flex flex-col items-center bg-branco border border-border-default hover:border-info rounded-xl p-1.5 shadow-xs transition-all w-28 shrink-0"
                    >
                      <div className="w-full h-24 rounded-lg overflow-hidden bg-surface-muted relative">
                        <img
                          src={previewUrls[idx]}
                          alt={file.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1 left-1 bg-info-hover text-branco font-bold text-[10px] px-1.5 py-0.5 rounded shadow-xs">
                          Nova #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveFile(idx)}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-surface-dark/70 hover:bg-danger-hover text-branco flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                          title="Remover esta foto"
                        >
                          ×
                        </button>
                      </div>
                      <span
                        className="text-[11px] text-text-secondary truncate w-full text-center mt-1.5 px-0.5"
                        title={file.name}
                      >
                        {file.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex space-x-3 pt-4 border-t border-border-light">
          <button
            type="submit"
            disabled={saving || totalFotosAtivas < 2 || totalFotosAtivas > 6}
            className="px-4 py-2 bg-info-hover hover:bg-info-text text-branco font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {saving
              ? "Salvando..."
              : formMode === "edit"
                ? "Atualizar produto"
                : "Cadastrar Produto"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-surface-subtle hover:bg-surface-hover text-text-body font-medium rounded-lg transition-colors cursor-pointer"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
