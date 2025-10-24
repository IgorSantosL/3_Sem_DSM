# Atividade 5: Gerenciador de Coleção (Vinil/CD)

Este é um projeto full-stack completo desenvolvido como parte da Atividade 5. A aplicação permite o gerenciamento (CRUD - Criar, Ler, Atualizar, Deletar) de uma coleção de discos de vinil e CDs.

O projeto utiliza **TypeScript** tanto no backend (Node.js/Express) quanto no frontend, e se conecta a um banco de dados **MongoDB**.

## Tecnologias Utilizadas

* **Backend:**
    * Node.js
    * TypeScript
    * Express.js
    * Mongoose (para modelagem de dados do MongoDB)
    * `ts-node-dev` (para desenvolvimento com hot-reload)
    * `dotenv` (para gerenciamento de variáveis de ambiente)

* **Frontend:**
    * HTML5
    * CSS3
    * TypeScript (compilado para JavaScript)

* **Banco de Dados:**
    * MongoDB (gerenciado localmente via MongoDB Compass)

* **Ferramentas:**
    * `concurrently` (para rodar processos do backend e frontend simultaneamente)

## Pré-requisitos

Antes de começar, você precisará ter as seguintes ferramentas instaladas em sua máquina:
* [Node.js](https://nodejs.org/en/) (que inclui o npm)
* [MongoDB Compass](https://www.mongodb.com/try/download/compass) (ou um servidor MongoDB rodando localmente)

## Instruções de Instalação e Execução

Siga os passos abaixo para rodar o projeto localmente:

### 1. Clonar o Repositório
```bash
git clone https://github.com/IgorSantosL/3_Sem_DSM.git
cd 3_Sem_DSM/Desenvolvimento_Web_3/atividade_5
```

### 2. Instalar as Dependências
Execute o comando abaixo na raiz da pasta `atividade_5` para instalar todas as dependências do `package.json`:
```bash
npm install
```

### 3. Configurar o Banco de Dados (MongoDB)
Abra o MongoDB Compass e conecte-se ao seu banco local (geralmente `mongodb://localhost:27017`).  
Crie um novo banco de dados (Database) com o nome: **colecao_discos**  
Dentro deste banco, crie uma nova coleção (Collection) com o nome: **discos**

### 4. Configurar as Variáveis de Ambiente
Na raiz do projeto (`atividade_5`), crie um arquivo chamado `.env`  
Abra o arquivo `.env` e adicione a string de conexão do seu banco de dados:
```
MONGO_URI=mongodb://localhost:27017/colecao_discos
```

### 5. Rodar o Projeto
Após instalar tudo e configurar o `.env`, inicie o servidor de desenvolvimento com um único comando:
```bash
npm run dev
```
Este comando fará duas coisas simultaneamente:
- Iniciará o servidor do backend (`ts-node-dev`) na porta 3000.
- Começará a "assistir" os arquivos frontend (.ts) e recompilá-los automaticamente para a pasta `public`.

### 6. Acessar a Aplicação
Abra seu navegador e acesse:
```
http://localhost:3000
```

## Estrutura de Pastas
```
/atividade_5
├── .env                  # (Seu arquivo local) Variáveis de ambiente
├── .gitignore            # Arquivos ignorados pelo Git
├── frontend_src/         # Código-fonte TypeScript do Frontend
│   ├── script.ts
│   └── tsconfig.json     # Configurações do TS para o Frontend
├── public/               # Arquivos estáticos servidos ao usuário
│   ├── index.html
│   ├── style.css
│   └── script.js         # (Este arquivo é GERADO pelo compilador TS)
├── src/                  # Código-fonte TypeScript do Backend (API)
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.ts         # Ponto de entrada do Backend
├── package.json
└── tsconfig.json         # Configurações do TS para o Backend
```

## Endpoints da API
O servidor backend expõe os seguintes endpoints na rota base `/api`:

| Método | Endpoint        | Descrição                          |
|--------|------------------|------------------------------------|
| POST   | `/api/discos`    | Cria um novo disco.                |
| GET    | `/api/discos`    | Lista todos os discos.             |
| GET    | `/api/discos/:id`| Busca um disco específico pelo ID. |
| PUT    | `/api/discos/:id`| Atualiza um disco existente.       |
| DELETE | `/api/discos/:id`| Deleta um disco pelo ID.           |
