# Omar 404 — Gestão Funerária

**Portfólio de Elton Santos · Frontend, integração de APIs e comunicação em tempo real**

Sistema acadêmico desenvolvido em equipe no IFPE Campus Paulista para administrar clientes, falecidos e contratos de serviços funerários, com perfis de administrador e operador.

Neste fork, apresento minhas contribuições com base no histórico Git e nas alterações de código. A documentação técnica e os créditos da equipe foram preservados.

[Meu perfil](https://github.com/Elton-dev01) · [Projeto original](https://github.com/isjustjefferson/omar-404) · [Backend](backend/README.md) · [Frontend](frontend/README.md)

**Node.js · Express · PostgreSQL · Redis · Socket.IO · React**

## Evidências e evolução em revisão

- [Demonstração registrada de login pela automação Cypress](qa/evidencias/CT04/ct04-login.cy.js.mp4) (evidência histórica da equipe).
- [Relatório de automação da semana 6](qa/evidencias/week6/relatorio-automacao.md) (inclui resultados e limitações da execução original).
- [Pull request de evolução do isolamento de eventos](https://github.com/Elton-dev01/omar-404/pull/1), desenvolvido com assistência de IA e mantido em revisão. O [pipeline de regressão](https://github.com/Elton-dev01/omar-404/actions/runs/51409213858) passou em três testes unitários, cinco testes de integração com PostgreSQL/Redis e no build do frontend. Isso não representa uma correção publicada em produção: a branch principal e a demo ainda não incorporaram o PR.

![Formulário de novo cliente durante o caso CT21](docs/portfolio/cadastro-cliente.jpg)

*Quadro da gravação Cypress CT21 da equipe (cadastro de cliente), recortado para destacar a interface antes do preenchimento dos campos. Evidência histórica; não demonstra o estado do PR em revisão.* [Vídeo original](qa/evidencias/week6/cypress/videos/ct21-cliente.cy.js.mp4).

## Minha contribuição

| Frente | Entregas registradas nos meus commits | Resultado |
| --- | --- | --- |
| Base do frontend | Configuração React/Vite, estilos, layout, navegação, páginas e recursos visuais | Estrutura inicial da interface |
| Formulários | Modais de cadastro e edição de clientes, falecidos e contratos | Fluxos de manutenção de registros |
| Cliente HTTP | Instância Axios, interceptadores e proteção de rotas no navegador | Integração das telas com a API |
| Autenticação e perfil | Login real, armazenamento do JWT, nome do usuário e integração de consulta, edição e exclusão do perfil | Uso dos dados da conta autenticada |
| Cadastros integrados | Substituição de dados simulados por operações GET, POST, PUT e DELETE | Listas e formulários conectados ao backend |
| Contratos e dashboard | Seletores de cliente e falecido, tratamento de valor monetário, indicadores e atividades recentes | Visualização de dados reais e relações entre os registros |
| Correções no backend | Carregamento de dotenv antes do Pool, consultas SQL de clientes e serviços e validação local de CPF | Correção de falhas de configuração e integração |
| Eventos no servidor | Redis publisher por variável de ambiente, ampliação dos eventos assinados e publicação em operações dos controladores | Propagação das mudanças de clientes, falecidos e contratos |
| Tempo real no frontend | Socket.IO Client, ciclo de conexão e hook useSocket com remoção de listeners | Atualização de listas e dashboard ao receber eventos |
| Ajustes de interface | Identidade visual e correção de formato de data no modal | Consistência na apresentação e edição dos dados |

## Como funciona o fluxo de atualização

~~~mermaid
flowchart LR
    F["Interface React"] -->|"HTTP • Axios"| A["API Express"]
    A --> D[("PostgreSQL")]
    A -->|"Publicação de evento"| R["Redis Pub/Sub"]
    R --> S["Subscriber do backend"]
    S -->|"Socket.IO"| F
~~~

O cadastro ou a alteração acontece pela API. Os controladores publicam eventos no Redis, o subscriber os encaminha pelo Socket.IO e as telas atualizam seus dados. O hook useSocket registra o listener e o remove quando o efeito é encerrado, ajudando a evitar inscrições acumuladas.

Esse mecanismo usa Redis Pub/Sub, sem fila persistente de eventos ou confirmação de consumo. A API HTTP continua sendo a fonte para consultar o estado dos registros. A análise do histórico não representa uma validação de disponibilidade ou de isolamento das conexões em produção.

## Evolução demonstrada pelo histórico

1. Construção da interface com páginas e dados simulados.
2. Integração do login, perfil e cadastros com os endpoints reais.
3. Correção de consultas e dos vínculos necessários ao formulário de contratos.
4. Publicação e recepção de eventos para atualizar a interface em tempo real.
5. Reutilização das inscrições por meio do hook useSocket.

O recorte anterior à personalização deste fork contém **38 commits de Elton Santos, sendo 36 alterações diretas e dois merges**. Os merges integram contribuições e preservam seus autores. Configurações Docker, pipelines, modelagem e demais funcionalidades da equipe não são atribuídas integralmente a mim.

## Rastreabilidade das contribuições

A tabela usa a autoria registrada no Git e aponta para cada alteração original. Os títulos descrevem a intenção na época. O código atual pode incluir ajustes posteriores. Em particular, o commit e9e28e5 tem título sobre contratos, mas altera a atualização do dashboard.

| Commit | Data | Alteração |
| --- | --- | --- |
| [6be1e21](https://github.com/isjustjefferson/omar-404/commit/6be1e2130ca567bcc666dcd0cc7eea7a25c4b46c) | 2026-05-04 | Vite React com dependências |
| [3bbde96](https://github.com/isjustjefferson/omar-404/commit/3bbde9629d007129d154bd239acf1d1b2a464c60) | 2026-05-04 | assets públicos e ícones |
| [4948af5](https://github.com/isjustjefferson/omar-404/commit/4948af5252e9a09ea7ce2273f24f4e5df109d0a0) | 2026-05-04 | estilos globais, layout base e roteamento client-side |
| [e423e31](https://github.com/isjustjefferson/omar-404/commit/e423e310050e415b0531d4e0fb11b945b6f85167) | 2026-05-04 | adicionar páginas com dados mockados e tabelas |
| [8f436f9](https://github.com/isjustjefferson/omar-404/commit/8f436f9637be4a1dbb540db54ea1cf7e6d7262b7) | 2026-05-04 | adição instância Axios, interceptors e proteção de rotas |
| [3a7cb56](https://github.com/isjustjefferson/omar-404/commit/3a7cb56731ef2084479e4e3bd89ab346e51a1d50) | 2026-05-04 | adicionar modais de cadastro e edição |
| [25b20d3](https://github.com/isjustjefferson/omar-404/commit/25b20d373bbfaa8948d8ebe801b17cd750a90dbb) | 2026-05-07 | update gitignore |
| [3d39cb0](https://github.com/isjustjefferson/omar-404/commit/3d39cb057e55074d9a4214e89d200011b83a977c) | 2026-05-07 | mover dotenv antes da inicialização do Pool |
| [da3aeb5](https://github.com/isjustjefferson/omar-404/commit/da3aeb50e2d25134d6d748779812012c115f32c8) | 2026-05-07 | corrigir typos nas queries SQL do Cliente |
| [506dcff](https://github.com/isjustjefferson/omar-404/commit/506dcfffb402d5867b994c2dc224f1a1f4cb34ed) | 2026-05-07 | corrigir RETURNING e simplificar criação de serviço |
| [327170a](https://github.com/isjustjefferson/omar-404/commit/327170ab191995f976be2c4f34acf78af860b30f) | 2026-05-07 | adicionar cliente_id obrigatório e JOIN com clientes |
| [7998b19](https://github.com/isjustjefferson/omar-404/commit/7998b199acec52971fd082d16944964e3c870b86) | 2026-05-07 | adicionar selects de cliente e falecido no modal de contrato |
| [449a1e5](https://github.com/isjustjefferson/omar-404/commit/449a1e56617c4bfdf74b476dab9490d719e3f9aa) | 2026-05-07 | exibir nome real do usuário logado na topbar |
| [52d0cd8](https://github.com/isjustjefferson/omar-404/commit/52d0cd82575baf57b1c610e96f2f48115f6a6d46) | 2026-05-07 | conectar login à API e salvar token JWT |
| [b1cd8a7](https://github.com/isjustjefferson/omar-404/commit/b1cd8a7129637038cda6ba17525dfc2aeccd1d37) | 2026-05-07 | conectar página de perfil ao backend |
| [92d68db](https://github.com/isjustjefferson/omar-404/commit/92d68db5427a828be980803ce31cfb97f433b356) | 2026-05-07 | conectar página de falecidos ao backend |
| [7359846](https://github.com/isjustjefferson/omar-404/commit/73598462b8136841ef8e8830c199fbae004cb7b0) | 2026-05-07 | conectar página de clientes ao backend |
| [fec40ce](https://github.com/isjustjefferson/omar-404/commit/fec40ce8288cc4b3238b4421736c1b06faf4d63b) | 2026-05-07 | conectar página de contratos ao backend |
| [e9eef7f](https://github.com/isjustjefferson/omar-404/commit/e9eef7f6fa2492cc438d5065eb742fd05797bc2d) | 2026-05-07 | conectar dashboard ao backend com estatísticas e atividades recentes |
| [e0bf4bc](https://github.com/isjustjefferson/omar-404/commit/e0bf4bcc6cde2698927baab718ce4f6065b27217) | 2026-05-07 | adicionando ícones e logotipos |
| [a11123c](https://github.com/isjustjefferson/omar-404/commit/a11123cb0111e7a38e7c9c9a2a40dc50aaf836ef) | 2026-05-07 | Merge branch 'develop' of https://github.com/isjustjefferson/omar-404 into develop |
| [0c2a15e](https://github.com/isjustjefferson/omar-404/commit/0c2a15e524528dee081133eb47ca049796cf6c9a) | 2026-05-11 | update logotipo |
| [51959a3](https://github.com/isjustjefferson/omar-404/commit/51959a37cb2eabb67ca7609654d38bf285290846) | 2026-05-12 | correção server.listen e socket.on para Socket.io funcionar |
| [a07c3fd](https://github.com/isjustjefferson/omar-404/commit/a07c3fd1b55f7bc1bbd5dce951c6d0014f645b60) | 2026-05-12 | configurar Redis publisher com variável de ambiente |
| [ed93418](https://github.com/isjustjefferson/omar-404/commit/ed93418cbce9756c9c7bf93f4809dc80ccbf1e20) | 2026-05-12 | adicionar todos os eventos no subscriber Redis |
| [afc7147](https://github.com/isjustjefferson/omar-404/commit/afc7147ce8845060a43933200a8869be226fb4f4) | 2026-05-12 | publicar eventos de cliente em tempo real |
| [4214793](https://github.com/isjustjefferson/omar-404/commit/421479348eadd5590c61aeab892ce9aed062920e) | 2026-05-12 | publicar eventos de falecido em tempo real |
| [7d91e40](https://github.com/isjustjefferson/omar-404/commit/7d91e40a2489a3316f1e46e1531f15c689608aa2) | 2026-05-12 | publicar eventos de contrato em tempo real |
| [9261b92](https://github.com/isjustjefferson/omar-404/commit/9261b92fc6a29d9b1ab8b0afb82dfd44aea9790d) | 2026-05-12 | adicionar dependência socket.io-client |
| [05c1686](https://github.com/isjustjefferson/omar-404/commit/05c16861ebcdbf9cca2dd93a60abe1244e9560b3) | 2026-05-12 | criar instância Socket.io com autoConnect false |
| [76ef86a](https://github.com/isjustjefferson/omar-404/commit/76ef86ae5a5f85a24f72e702c540dbee4e441f73) | 2026-05-12 | conectar socket após login e desconectar no logout |
| [c3996d7](https://github.com/isjustjefferson/omar-404/commit/c3996d70ab23743527af7c1c4d87c225cb39d095) | 2026-05-12 | atualizar lista de clientes em tempo real via Socket.io |
| [c5d38cc](https://github.com/isjustjefferson/omar-404/commit/c5d38cc35293a42893cbc34fa9e784a0e8d056b0) | 2026-05-12 | atualizar lista de falecidos em tempo real via Socket.io |
| [c78490c](https://github.com/isjustjefferson/omar-404/commit/c78490c586767b44a395043fdacaef882ad14252) | 2026-05-12 | atualizar lista de contratos em tempo real via Socket.io |
| [e9e28e5](https://github.com/isjustjefferson/omar-404/commit/e9e28e51a31c150d9586275613e1cf6a539ccea1) | 2026-05-12 | Atualização do dashboard por eventos de clientes, falecidos e contratos |
| [b017109](https://github.com/isjustjefferson/omar-404/commit/b017109c5f4b8969532b5cd01ebd6479eb4c7b55) | 2026-05-12 | corrigir formato de data no modal de falecidos |
| [62dec54](https://github.com/isjustjefferson/omar-404/commit/62dec543b718d26cdec281e975d26261546cb8e3) | 2026-05-12 | criar hook useSocket para escutar eventos em tempo real |
| [aad8c15](https://github.com/isjustjefferson/omar-404/commit/aad8c15063349295285d2f1d1101a02c9874b53c) | 2026-05-12 | Merge branch 'main' of https://github.com/isjustjefferson/omar-404 |

## Colaboração e escopo

O projeto é coletivo. Jefferson Silva, Elton Santos e Vinícius Castro aparecem no histórico examinado. Os nomes Jefferson e Jefferson Silva foram mantidos conforme os registros de autoria, sem contá-los automaticamente como pessoas distintas.

- [Jefferson Silva](https://github.com/isjustjefferson)
- [Elton Santos](https://github.com/Elton-dev01)
- [Vinícius Castro](https://github.com/viniscastro)

Este trabalho reúne experiência em React, JavaScript, consumo de API, PostgreSQL e integração orientada a eventos. As funcionalidades são documentadas a partir do código e dos commits. Nesta personalização não foram executados testes funcionais nem realizado deploy.

## Documentação original da equipe

## Omar-404 — Sistema de Administração de Funerária

![Node.js](https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-20232a?style=for-the-badge&logo=react&logoColor=61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=ffffff)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Backend CI](https://github.com/isjustjefferson/omar-404/actions/workflows/backend.yml/badge.svg)
![Frontend CI](https://github.com/isjustjefferson/omar-404/actions/workflows/frontend.yml/badge.svg)

Sistema de gestão funerária desenvolvido como projeto acadêmico. Permite o cadastro e gerenciamento de clientes, falecidos e contratos de serviço, com suporte a múltiplos administradores e operadores, autenticação JWT, controle de acesso por perfil e eventos em tempo real via Pub/Sub.

## Stack

| Camada | Tecnologia |
|--------|------------|
| Frontend | React 19 + Vite + React Router DOM v7 |
| Backend | Node.js + Express |
| Banco de dados (SGBD) | PostgreSQL |
| Autenticação | JWT + bcryptjs |
| Pub/Sub | Redis + Socket.io |
| Estilização | Bootstrap 5 + CSS customizado |
| Conteinerização | Docker + Docker Compose |
| Caching | Redis |

---

## Estrutura do repositório

```yaml
omar-404/
├── .github/
│   ├── workflows/
│   │   ├── backend.yml
│   │   ├── frontend.yml
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── mailer.js
│   ├── controllers/
│   │   ├── adminRegisterController.js
│   │   ├── authController.js
│   │   ├── clienteController.js
│   │   ├── falecidoController.js
│   │   ├── servicoController.js
│   │   └── usuarioController.js
│   ├── events/
│   │   ├── publisher.js
│   │   └── subscriber.js
│   ├── middlewares/
│   │   ├── auth.js
│   │   └── perfil.js
│   ├── models/
│   │   ├── Cliente.js
│   │   ├── Falecido.js
│   │   ├── Servico.js
│   │   └── Usuario.js
│   ├── utils/
│   │   └── getAdminId.js
│   │   └── cache.js
│   ├── views/
│   │   ├── adminRegisterRoutes.js
│   │   ├── authRoutes.js
│   │   ├── clienteRoutes.js
│   │   ├── falecidoRoutes.js
│   │   ├── servicoRoutes.js
│   │   └── usuarioRoutes.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
├── database/
│   ├── schema.sql
│   └── seed.sql
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ClienteModal.jsx
│   │   │   ├── ContratoModal.jsx
│   │   │   ├── FalecidoModal.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── PrivateRoute.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/
│   │   │   └── ToastContext.jsx
│   │   ├── hooks/
│   │   │   └── useSocket.js
│   │   ├── pages/
│   │   │   ├── CadastroAdmin.jsx
│   │   │   ├── Clientes.jsx
│   │   │   ├── Contratos.jsx
│   │   │   ├── Falecidos.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── Operadores.jsx
│   │   │   └── Perfil.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .gitignore
│   ├── Dockerfile
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── README.md
├── .env
└── docker-compose.yml
```

---

## Documentação
Cada parte do projeto tem seu proprio README com instrucoes detalhadas de configuracao e uso:
- **[Backend README.md](./backend/README.md)** — instalaão, variáveis de ambiente, banco de dados, endpoints e Pub/Sub
- **[Frontend README.md](./frontend/README.md)**— instalação, variáveis de ambiente, páginas e integração com Socket.io

---
## Como rodar projeto

### Com Docker (recomendado)
- Pré-requisitos: [Docker](https://www.docker.com/products/docker-desktop) instalado.
 1. Crie um arquivo `env` na raiz do projeto com a seguinte estrutura:

```env
POSTGRES_DB=nome_do_banco
POSTGRES_USER=seu_usuario_banco
POSTGRES_PASSWORD=sua_senha_banco

JWT_SECRET=um_segredo_longo_e_aleatorio

REDIS_URL=redis://redis:6379

EMAIL_USER=seu_email@gmail.com
EMAIL_PASS=sua_senha_de_app_gmail
EMAIL_FROM=Omar-404 <seu_email@gmail.com>

VITE_API_URL=http://localhost:3000
```

2. Subir todos o serviços:

```bash
docker compose up --build
```

3. Acessar:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

Para parar: `docker compose down`

Para parar e limpar o banco: `docker compose down -v`

**Atenção:** Durante alguns testes do container via WSL, percebemos que há um erro de conflito com o Redis ao rodar o projeto. É possível que seja necessário desativar o serviço em ambiente Linux com `sudo systemctl stop redis`. Caso algum erro persista, recomendamos rodar o projeto sem Docker.

---

### Sem Docker
São necessários **3 terminais** abertos simultaneamente.

#### Terminal 1 - Redis:
```bash
# Windows (WSL)
wsl
sudo service redis-server start

# Linux/macOS
sudo service redis-server start
```

#### Terminal 2 - Backend:
```bash
cd backend
npm install   # caso não tenha instalado dependências
npm run dev
```

#### Terminal 3 - Frontend:
```bash
cd backend
npm install   # caso não tenha instalado dependências
npm run dev
```

Acesse o sistema em http://localhost:5173.

---
## Funcionalidades
- Cadastro de administradores com verificação de e-mail (codigo de 6 dígitos).
- Login com JWT (expiração configurável).
- Controle de acesso por perfil: `admin` e `operador`.
- Multitenancy: cada `admin` gerencia seus próprios registros; `operadores` só visualizam dados do admin ao qual estão vinculados.
- CRUD completo de clientes, falecidos e contratos de serviço.
- Validação matemática de CPF no frontend e backend.
- Eventos em tempo real via Redis Pub/Sub + Socket.io.
- O sistema utiliza Redis como cache de listagens e resolucao de admin_id.
- TTL padrao de 60 segundos para listagens e 5 minutos para admin_id de operadores.
- O cache e invalidado automaticamente em operacoes de escrita (POST, PUT, DELETE).

---
## Eventos Pub/Sub
| Evento | Onde é disparado | Quando | 
|--------|------------------|--------|
| `usuario:logado` | `authController.login` | Ao fazer login |
| `cliente:cadastrado` | `clienteController.create` | Ao cadastrar cliente |
| `falecido:cadastrado` | `falecidoController.create` | Ao cadastrar falecido |
| `contrato:cadastrado` | `servicoController.create` | Ao cadastrar serviço |
| `contrato:atualizado` | `servicoController.update` | Ao editar serviço |
| `contrato:cancelado` | `servicoController.updateStatus` | Status do serviço vira `cancelado` |
| `sepultamento:confirmado` | `servicoController.updateStatus` | Status do serviço vira `concluido` |
| `operador:cadastrado` | `authController.registrarOperador` | Ao cadastrar operador |
| `operador:removido` | `usuarioController.deletarOperadores` | Ao remover operador |

---
## CI/CD

O projeto possui pipelines de integracao continua via GitHub Actions, executados
a cada push e pull request nas branches `main` e `develop`.

| Workflow | O que valida |
|----------|---------------|
| Backend CI | Sintaxe dos arquivos JS e inicializacao do servidor |
| Frontend CI | Lint (ESLint) e build de producao (Vite) |

---
# Colaboradores:

- **Jefferson Silva** · [LinkedIn](https://www.linkedin.com/in/jefferson-silva-1a035836b/)
· [GitHub](https://github.com/isjustjefferson)

- **Elton Santos** · [LinkedIn](https://www.linkedin.com/in/elton-santos-76a287270/)
· [GitHub](https://github.com/Elton-dev01)
