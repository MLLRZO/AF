# Gestor Financeiro Pessoal

Projeto acadêmico com Angular no frontend, API REST em Node.js/Express e MongoDB com Mongoose.

## Funcionalidades
- Cadastro, listagem, edição e exclusão de receitas e despesas (CRUD).
- Categorias, data, descrição e valor.
- Filtros por tipo e categoria.
- Resumo de receitas, despesas e saldo.
- Diferenciação visual de receitas e despesas.
- Gráfico de pizza das despesas por categoria.

## Requisitos
- Node.js LTS e npm.
- MongoDB local ou conta no MongoDB Atlas.
- Angular CLI 20 (opcional, pois o projeto já contém os arquivos de configuração).

## 1. Configurar e iniciar o backend
No terminal:
```bash
cd backend
npm install
```
Copie `.env.example` para `.env` e configure `MONGODB_URI` com a string de conexão do seu MongoDB. Exemplo:
```env
MONGODB_URI=mongodb+srv://USUARIO:SENHA@cluster.mongodb.net/gestor_financeiro?retryWrites=true&w=majority
PORT=3000
```
Depois:
```bash
npm run dev
```
A API ficará em `http://localhost:3000` e os endpoints em `/api/movimentacoes`.

## 2. Iniciar o frontend
Em outro terminal:
```bash
cd frontend
npm install
npm start
```
Acesse o endereço mostrado pelo Angular CLI, normalmente `http://localhost:4200`.

## Endpoints da API
| Método | Rota | Ação |
|---|---|---|
| GET | `/api/movimentacoes` | Lista todas (aceita `?tipo=receita` e `?categoria=Alimentação`) |
| GET | `/api/movimentacoes/:id` | Busca uma movimentação |
| POST | `/api/movimentacoes` | Cadastra |
| PUT | `/api/movimentacoes/:id` | Atualiza |
| DELETE | `/api/movimentacoes/:id` | Exclui |

Exemplo de JSON para POST:
```json
{
  "descricao": "Salário",
  "tipo": "receita",
  "categoria": "Salário",
  "valor": 2500,
  "data": "2026-11-01"
}
```

## O que ainda precisa ser configurado pelo aluno
1. Criar ou acessar um banco no MongoDB Atlas (ou instalar MongoDB local).
2. Colocar a string de conexão real no arquivo `backend/.env`. Não envie esse arquivo ao GitHub.
3. Instalar dependências e testar o fluxo completo no computador.
4. Criar um repositório no GitHub e enviar o projeto.
5. Preparar e realizar a apresentação em aula, que é obrigatória segundo o enunciado.

## Observação
O projeto foi montado como base completa de implementação, mas precisa ser executado e testado no ambiente em que será apresentado, com a conexão real do MongoDB.
