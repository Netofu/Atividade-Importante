# FinControl — Controle de Despesas Pessoais

## Descrição da proposta

O **FinControl** é um aplicativo mobile que ajuda o usuário a registrar e acompanhar suas despesas pessoais. O usuário cria uma conta, faz login e pode cadastrar, editar, filtrar e excluir despesas categorizadas (alimentação, transporte, lazer, saúde, outros), além de visualizar o total gasto no filtro selecionado.

O projeto é composto por **dois repositórios lógicos**: um app React Native (pasta `mobile/`) e uma API REST em Node.js (pasta `backend/`). A comunicação é feita via HTTP/JSON, e o acesso aos recursos privados é protegido por JWT.

## Tecnologias

- **Mobile:** React Native (Expo), React Navigation, Axios, AsyncStorage
- **Backend:** Node.js, Express, Zod (validação), JWT (autenticação), bcryptjs (hash de senha)
- **Banco de Dados:** SQLite com Prisma ORM
- **Linguagem:** JavaScript

## Funcionalidades atendidas

| Requisito | Onde |
|-----------|------|
| Navegação entre telas | React Navigation Stack (`App.js`) |
| Cadastro e edição | `RegisterScreen`, `ExpenseFormScreen` |
| Listagem e consulta | `ExpenseListScreen` |
| Filtros | `FilterBar` (por categoria) e API aceita `from`/`to` |
| Exclusão | Long-press na lista + endpoint `DELETE` |
| Autenticação | JWT + `AuthContext` |
| Carregamento / sucesso / erro | `ActivityIndicator`, `Alert`, mensagem de erro na lista |
| Backend com validação | Zod schemas |
| Controle de acesso | Middleware `auth.js` + filtro `userId` em todas as queries |

## Pré-requisitos

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`) ou usar `npx expo`
- Aplicativo **Expo Go** no celular (Android/iOS) **ou** emulador
- Celular e computador na **mesma rede Wi-Fi**

## Como executar

### 1) Backend

```bash
cd backend
cp .env.example .env       # ajuste JWT_SECRET se desejar
npm install
npx prisma migrate dev --name init
npm run dev
# API disponível em http://localhost:3000
```

### 2) Descobrir o IP local do computador

```bash
# Linux/macOS
ip addr | grep "inet "
# ou
ifconfig | grep "inet "

# Windows
ipconfig
```

Anote o IP da rede Wi-Fi (ex.: `192.168.0.10`).

### 3) Mobile

```bash
cd mobile
npm install
# Edite src/services/api.js e troque BASE_URL para o IP do computador
npx expo start
```

Escaneie o QR Code com o app Expo Go.

## Fluxo de teste rápido

1. Abra o app → tela de **Login**
2. Toque em **Cadastre-se** → crie um usuário
3. Volte e faça login
4. Toque em **+ Nova** → cadastre uma despesa
5. Use os chips de **categoria** para filtrar
6. Toque em uma despesa para **editar**
7. Faça **long-press** em uma despesa para **excluir**
8. Puxe a lista para baixo para **atualizar**
9. Toque em **Sair** para encerrar a sessão

## Estrutura de pastas

Veja seção 3 do documento de design.

## Endpoints da API

| Método | Rota | Descrição | Autenticação |
|--------|------|-----------|--------------|
| POST | `/api/auth/register` | Cadastro | ❌ |
| POST | `/api/auth/login` | Login (retorna JWT) | ❌ |
| GET | `/api/expenses?category=&from=&to=` | Lista filtrada + total | ✅ |
| GET | `/api/expenses/:id` | Detalhe | ✅ |
| POST | `/api/expenses` | Criar | ✅ |
| PUT | `/api/expenses/:id` | Atualizar | ✅ |
| DELETE | `/api/expenses/:id` | Excluir | ✅ |

## Possíveis erros e soluções

- **"Network Error" no app:** a `BASE_URL` está com IP errado ou o celular não está na mesma rede do computador.
- **"Token inválido":** o `JWT_SECRET` mudou entre execuções — faça logout e login novamente.
- **Erro do Prisma:** rode `npx prisma migrate dev` novamente.
