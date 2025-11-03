# 📦 Sistema de Cadastro de Pedidos

Um sistema simples e prático para cadastrar pedidos, desenvolvido no modelo **SPA (Single Page Application)** com **API Requests**.  
O projeto permite o **cadastro, atualização automática de status** e **exclusão** de pedidos após a entrega.

Este projeto foi desenvolvido como parte de uma avaliação proposta pela professora, com o objetivo de aplicar os conhecimentos adquiridos em desenvolvimento web utilizando Node.js e SPA.

---

## 🚀 Funcionalidades

- 📝 **Cadastro de pedidos** com os campos:
  - Nome  
  - Endereço  
  - Descrição  

- 📅 **Data automática:** a data do pedido é registrada automaticamente com base na data do computador do usuário.  
- 🚚 **Controle de status do pedido:**
  - Pendente → Em trânsito → Entregue  
- 🗑️ **Exclusão de pedidos:** disponível apenas quando o pedido estiver com status **"Entregue"**.  

---

## 🧠 Tecnologias Utilizadas

- **Node.js** – Linguagem principal  
- **Modelo SPA (Single Page Application)**  
- **API REST** para comunicação entre o frontend e backend  

---

## ⚙️ Como executar o projeto

### Pré-requisitos
- Node.js instalado (versão 16 ou superior)
- Gerenciador de pacotes npm (vem junto com o Node)
- MongoDB instalado

---

### Passo a passo

1. Abra dois terminais CMD

2. Em cada um dos terminais entre nas pastas
    - Um terminal na pasta 'Backend' e outro na pasta 'Frontend'
```bash
    cd Backend

    cd Frontend
```

### 🖥️ Backend

1. Acesse a pasta:
```bash
    cd Backend
```

2. Instale as dependências:
```bash
    npm install
```

3. Inicie o servidor:
```bash
    npm start
```

O backend será iniciado e ficará responsável pela API de comunicação com o frontend.
Porta que será usada 5000 e Porta no MongoDB 27017

### 💻 Frontend

1. Acesse a pasta:
```bash
    cd Frontend
```

1. Instale as dependências:
```bash
    npm install
```

1. Execute o projeto:
```bash
    npm run dev
```