import React from "react";

export const ProductTableHeader: React.FC = () => {
  const headers: string[] = [
    "PRODUTO",
    "TIPO",
    "MARCA / MODELO",
    "PREÇO",
    "ESTOQUE",
    "TAMANHOS",
    "COR",
    "STATUS",
    "AÇÕES",
  ];

  return (
    <thead className="bg-surface-page border-b border-border-light">
      <tr>
        {headers.map((header, index) => (
          <th
            key={header}
            className={`py-3 px-4 text-xs font-semibold text-text-subtle tracking-wider whitespace-nowrap ${
              index === headers.length - 1 ? "text-center" : "text-left"
            }`}
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default ProductTableHeader;
