# Burger & Coffee PDV

Aplicação web desenvolvida em React para simulação de gestão de comandas, pedidos e fluxo de atendimento em cafeteria/hamburgueria.

## Funcionalidades atuais
- Fluxo de autenticação com telas de Login, Registro e Recuperação de Senha (com controle de acesso via `localStorage`).
- Painel de comandas com categorias de produtos (*Hambúrgueres*, *Cafés*, *Acompanhamentos* e *Bebidas*).
- Seleção de itens, ajuste de quantidade (`+` / `-`), observação por comanda e cálculo automático de valores em BRL.
- Quadro de pedidos organizado por status (`Preparando`, `Pronto para retirada!` e `Pedido Entregue`) com avanço de etapa e remoção de comandas.
- Indicadores de comandas ativas, entregues, total de comandas e faturamento.
- Persistência local dos pedidos em `localStorage`.

## Capturas de tela

### Tela de Login
![Tela de Login](./public/screenshots/login.png)

### Tela de Registro
![Tela de Registro](./public/screenshots/registro.png)

### Painel de Comandas
![Painel de Comandas](./public/screenshots/comandas.png)

### Recuperação de Senha
![Tela Recuperação de Senha](./public/screenshots/recuperar.png)

## Tecnologias utilizadas
- React
- React Router
- JavaScript (ES6+)
- CSS
- React Icons

## Como rodar o projeto localmente
1. Clone o repositório:
   ```bash
   git clone [https://github.com/DevEduLP/burger-coffee-pdv.git](https://github.com/DevEduLP/burger-coffee-pdv.git)
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd burger-coffee-pdv
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Inicie a aplicação:
   ```bash
   npm run dev
   ```

## Próximos passos
- Integrar o front-end a uma API em **Node.js**.
- Persistir os dados em um banco de dados (como **MongoDB**), substituindo o `localStorage`.
