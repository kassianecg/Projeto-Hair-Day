# ✂️ Hair Day

Aplicação web de agendamento de cortes de cabelo desenvolvida com JavaScript vanilla, Webpack e uma API simulada com JSON Server.

---

## 📋 Sobre o Projeto

O **Hair Day** é um sistema de agendamento para salões de cabeleireiro. Através da interface, é possível selecionar uma data, escolher um horário disponível e cadastrar o nome do cliente para criar um agendamento. Os agendamentos do dia ficam visíveis organizados por período (manhã, tarde e noite), com a opção de cancelamento individual.

---

## 🚀 Funcionalidades

- **Agendamento de horários** — selecione uma data, escolha um horário disponível e informe o nome do cliente
- **Visualização por período** — agendamentos exibidos separados por Manhã, Tarde e Noite
- **Horários indisponíveis** — horários já ocupados ou que já passaram são bloqueados automaticamente
- **Cancelamento de agendamentos** — cancele qualquer agendamento com confirmação via diálogo
- **Atualização em tempo real** — a lista de horários e agendamentos é recarregada após cada ação

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Função |
|---|---|
| JavaScript (ES Modules) | Lógica da aplicação |
| [Webpack 5](https://webpack.js.org/) | Bundler e servidor de desenvolvimento |
| [Babel](https://babeljs.io/) | Transpilação do JavaScript moderno |
| [Day.js](https://day.js.org/) | Manipulação e formatação de datas |
| [JSON Server](https://github.com/typicode/json-server) | API REST simulada (mock) |
| CSS3 | Estilização da interface |
| Google Fonts (Catamaran) | Tipografia |

---

## 📁 Estrutura do Projeto

```
Projeto-Hair-Day/
├── index.html                   # Template HTML principal
├── package.json                 # Dependências e scripts npm
├── server.json                  # Banco de dados do JSON Server
├── webpack.config.js            # Configuração do Webpack
└── src/
    ├── main.js                  # Ponto de entrada da aplicação
    ├── assets/                  # Imagens e ícones (logo, calendário, tesoura, etc.)
    ├── libs/
    │   └── dayjs.js             # Configuração e plugins do Day.js
    ├── modules/
    │   ├── page-load.js         # Inicialização da página
    │   ├── form/
    │   │   ├── date-change.js   # Atualiza horários ao mudar a data
    │   │   ├── hours-click.js   # Gerencia seleção de horário pelo usuário
    │   │   ├── hours-load.js    # Renderiza os horários disponíveis/indisponíveis
    │   │   └── submit.js        # Submissão e validação do formulário
    │   └── schedules/
    │       ├── cancel.js        # Cancelamento de agendamentos
    │       ├── load.js          # Carrega agendamentos do dia selecionado
    │       └── show.js          # Renderiza agendamentos por período (manhã/tarde/noite)
    ├── services/
    │   ├── api-config.js        # URL base da API (http://localhost:3333)
    │   ├── schedule-cancel.js   # DELETE — cancela um agendamento por ID
    │   ├── schedule-fetch-by-day.js # GET — busca agendamentos filtrando por dia
    │   └── schedule-new.js      # POST — cria um novo agendamento
    ├── styles/
    │   ├── global.css           # Estilos globais e variáveis CSS
    │   ├── form.css             # Estilos do formulário de agendamento
    │   └── schedule.css         # Estilos da lista de agendamentos
    └── utils/
        └── opening-hours.js     # Horários de funcionamento (09:00 às 21:00)
```

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) v16 ou superior
- npm (incluído com o Node.js)

---

## 🔧 Instalação e Execução

### 1. Clone o repositório

```bash
git clone https://github.com/kassianecg/Projeto-Hair-Day.git
cd Projeto-Hair-Day
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie a API (JSON Server)

Em um terminal, execute:

```bash
npm run server
```

A API ficará disponível em `http://localhost:3333`.

### 4. Inicie o servidor de desenvolvimento

Em outro terminal, execute:

```bash
npm run dev
```

A aplicação abrirá automaticamente em `http://localhost:3000`.

> **Atenção:** os dois servidores devem estar rodando simultaneamente para a aplicação funcionar corretamente.

---

## 📦 Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

---

## 🔌 API — Endpoints

A API é simulada pelo **JSON Server** usando o arquivo `server.json` como banco de dados.

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/schedules` | Retorna todos os agendamentos |
| `POST` | `/schedules` | Cria um novo agendamento |
| `DELETE` | `/schedules/:id` | Remove um agendamento pelo ID |

### Estrutura de um agendamento

```json
{
  "id": "1777426942213",
  "name": "Samuel",
  "when": "2026-04-30T15:00:00.000Z"
}
```

---

## 🕐 Horários de Funcionamento

A aplicação exibe os horários das **09:00 às 21:00**, com intervalos de 1 hora. Os horários são classificados como:

- **Disponível** — não ocupado e não está no passado
- **Indisponível** — já reservado por outro cliente ou horário já passou

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run server` | Inicia o JSON Server na porta `3333` |
| `npm run dev` | Inicia o Webpack Dev Server na porta `3000` com live reload |
| `npm run build` | Gera o build de produção na pasta `dist/` |

---

## 👩‍💻 Autora

Desenvolvido por **Kassiane Braga**.
