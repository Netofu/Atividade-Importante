# Nome: FinControl — Controle de Despesas Pessoais

# Aluno: Elias Neto

Problema resolvido: Muitas pessoas perdem o controle dos gastos mensais por não terem uma ferramenta simples e acessível. O aplicativo permite que o usuário registre suas despesas, categorize-as, consulte o total gasto por período e acompanhe seus gastos de forma organizada e segura.

Fluxo completo do usuário:

    Cadastra-se no app (nome, e-mail, senha)

    Faz login e recebe um token JWT

    Cadastra despesas (descrição, valor, categoria, data)

    Visualiza a lista de despesas com filtros por categoria e mês

    Consulta o total gasto no período filtrado

    Edita ou exclui despesas existentes

    Faz logout

Tecnologias Utilizadas
* Camada	|Tecnologia|	Justificativa
* Mobile	|React Native com Expo| Facilita configuração e testes em dispositivo físico
* Navegação	|React Navigation(Stack)|	Padrão da comunidade
* Cliente HTTP	|Axios|	Interceptors para JWT e tratamento de erros
* Armazenamento local	|AsyncStorage| Guardar o token JWT
* Backend	|Node.js + Express	Leve|, rápido e amplamente usado
* Banco de Dados	|SQLite + Prisma ORM|	Persistência sem necessidade de instalar servidor de banco
* Autenticação	|JWT + bcrypt|	Senhas criptografadas e sessão stateless
* Validação	|Zod|	Validação declarativa dos dados recebidos
