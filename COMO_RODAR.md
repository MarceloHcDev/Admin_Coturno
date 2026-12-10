# 🚀 Como Rodar — Painel Administrativo (`Admin_Coturno`)

Guia passo a passo para configurar e executar localmente o front-end administrativo da **Coturnos & Cia**.

---

## 📋 Pré-requisitos

- **Node.js >= 18** (recomendado LTS 20+)
- **npm**
- **Back-end ADM rodando** na porta `8001` (via `coturnos-infra` ou `php artisan serve --port=8001` em `Coturnos-Cia_Back-end_ADM`).

---

## ⚙️ Passo a Passo

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente (`.env`)

```bash
cp .env.example .env
```

Conteúdo padrão do `.env`:

```dotenv
VITE_API_URL=http://localhost:8001/api/v1
```

> **Atenção:** se o Back-end ADM estiver rodando em `127.0.0.1:8001` ou em outra URL/porta, ajuste `VITE_API_URL` no `.env` e garanta que a origem do front (`http://localhost:5173` ou `http://localhost:5174`) esteja liberada em `CORS_ALLOWED_ORIGINS` no `.env` do Back-end ADM.

### 3. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Por padrão, o Vite sobe em `http://localhost:5173` (ou `http://localhost:5174` se a `5173` já estiver ocupada pelo front do cliente).

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento com HMR |
| `npm run build` | Gera o bundle de produção em `dist/` |
| `npm run lint` | Executa o ESLint no projeto |
| `npm run preview` | Visualiza localmente o build gerado em `dist/` |
