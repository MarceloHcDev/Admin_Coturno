# 🛡️ Coturnos & Cia — Painel Administrativo (Front-end ADM)

Interface web administrativa da plataforma **Coturnos & Cia**, utilizada pela equipe de gestão para administrar catálogo de produtos, estoque por numeração, pedidos, rastreio, usuários/administradores, imagens da vitrine e logs de auditoria.

---

## 🔗 Conexão com o Ecossistema

- **API consumida:** `Coturnos-Cia_Back-end_ADM` (padrão local: `http://localhost:8001/api/v1`)
- **Configuração de endpoint:** definida em `.env` pela variável `VITE_API_URL`
- **Banco de dados:** compartilhado entre os dois back-ends via `coturnos-infra` (MySQL 8.0)

---

## ✨ Funcionalidades Principais

- **Dashboard (`/admin`):** métricas de receita, lucro, pedidos, estoque, clientes, gráficos mensais e produtos mais vendidos.
- **Catálogo de Produtos (`/admin/produtos`):** cadastro, edição, ativação/inativação, preço de custo/venda, tipo de terreno, grade por numeração e upload de imagens (Cloudinary).
- **Pedidos (`/admin/pedidos`):** listagem, filtros, atualização de status e código de rastreio.
- **Usuários & Administradores (`/admin/usuarios`):** gestão de clientes e criação de novos administradores.
- **Imagens da Loja (`/admin/imagens`):** gerenciamento de banners principais, destaques e coleções exibidos na vitrine do cliente.
- **Logs de Auditoria (`/admin/logs`):** histórico de ações administrativas.

---

## 🛠️ Tecnologias Utilizadas

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (tokens centralizados em `src/App.css`)
- **React Router DOM 7**
- **Axios** (com interceptor de autenticação Bearer Token)
- **Lucide React** & **Framer Motion**

---

## 📂 Estrutura de Pastas

```text
src/
├── assets/       # Logos e ícones estáticos
├── components/   # Atomic Design (atoms, molecules, organisms) + ProtectedRoute
├── hooks/        # Hooks de listagem e gerenciamento (useProdutosCatalogo, usePedidos)
├── pages/        # Páginas principais do painel (/login, /admin/*)
├── services/     # Cliente Axios (api.ts) e serviços de pedidos
├── types/        # Tipagens TypeScript (product, order, user, adminDashboard)
├── utils/        # Alertas de estoque e sincronização de pedidos entre abas
├── App.css       # Tema e paleta de cores centralizada (@theme)
├── App.tsx       # Configuração de rotas protegidas e públicas
└── main.tsx      # Ponto de entrada da aplicação
```

---

## 🚀 Como Executar

Para instruções completas de ambiente, variáveis `.env` e comandos úteis, consulte:
👉 **[COMO_RODAR.md](./COMO_RODAR.md)**

### Quickstart

```bash
npm install
cp .env.example .env
npm run dev
```
