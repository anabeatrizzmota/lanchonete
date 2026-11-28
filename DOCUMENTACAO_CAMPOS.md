# Documentação dos Campos — Banco de Dados da Lanchonete

Esta documentação descreve a finalidade de cada campo criado no arquivo `sql/init.sql`.

## Banco de dados

### `lanchonete`

Banco de dados principal do sistema. Armazena as informações de usuários e produtos da lanchonete.

## Tabela `usuarios`

Tabela responsável pelos dados das pessoas que podem acessar o sistema.

| Campo | Tipo | Funcionalidade |
|---|---|---|
| `id` | `INT`, chave primária, incremento automático | Identifica cada usuário de forma única. É gerado automaticamente a cada novo cadastro. |
| `nome` | `VARCHAR(100)`, obrigatório | Armazena o nome completo do usuário. Não aceita valores vazios. |
| `email` | `VARCHAR(190)`, obrigatório e único | Guarda o endereço de e-mail usado pelo usuário para identificação e login. O valor deve ser preenchido e não pode ser repetido por outro usuário. |
| `senha` | `VARCHAR(255)`, obrigatório | Guarda a senha do usuário. Por segurança, em uma implementação completa, esse campo deve armazenar a senha criptografada. |
| `created_at` | `TIMESTAMP`, valor atual por padrão | Registra automaticamente a data e a hora em que o usuário foi criado. |

### Registro inicial

- **Nome:** `Administrador`
- **E-mail:** `admin@senac.com`
- **Senha:** `123456`

A senha de exemplo está armazenada em texto simples no script. Em ambiente de produção, ela deve ser substituída por uma senha segura criptografada.

## Tabela `produtos`

Tabela responsável pelo cadastro dos itens vendidos pela lanchonete.

| Campo | Tipo | Funcionalidade |
|---|---|---|
| `id` | `INT`, chave primária, incremento automático | Identifica cada produto de forma única. É gerado automaticamente a cada novo cadastro. |
| `nome` | `VARCHAR(100)`, obrigatório | Guarda o nome comercial do produto, como “Coxinha”. Não aceita valores vazios. |
| `preco` | `DECIMAL(10,2)`, obrigatório | Armazena o preço unitário do produto. Permite até dez dígitos no total, sendo dois deles reservados às casas decimais, por exemplo `8.50`. |
| `qtd` | `INT`, obrigatório | Representa a quantidade disponível do produto no estoque. Deve ser preenchida em cada cadastro. |
| `categoria` | `VARCHAR(50)`, obrigatório | Classifica o produto em uma categoria, como “Salgado”, “Bebida” ou “Doce”. |
| `created_at` | `TIMESTAMP`, valor atual por padrão | Registra automaticamente a data e a hora em que o produto foi cadastrado. |
| `updated_at` | `TIMESTAMP`, valor atual por padrão | Indica a data e hora registrada na última atualização de informações do produto. O script atual não configura atualização automática em alterações futuras. |

### Registro inicial

- **Nome:** `Coxinha`
- **Preço:** `R$ 8,50`
- **Quantidade:** `20`
- **Categoria:** `Salgado`

## Relacionamentos

O script atual não cria relacionamentos entre as tabelas `usuarios` e `produtos`. Isso significa que não é possível identificar, por meio da estrutura atual, qual usuário cadastrou ou alterou determinado produto.

## Restrições aplicadas

- Campos definidos como `NOT NULL` não podem ficar vazios.
- O campo `usuarios.email` é único, impedindo dois usuários com o mesmo e-mail.
- Os campos `id` das duas tabelas são as chaves primárias e possuem geração automática.
- Os campos `created_at` são preenchidos automaticamente com o horário atual.

## Consultas utilizadas pelo script

- `SHOW TABLES` lista as tabelas criadas no banco.
- `DESCRIBE usuarios` mostra a estrutura da tabela de usuários.
- `DESCRIBE produtos` mostra a estrutura da tabela de produtos.
- `SELECT * FROM usuarios` exibe todos os usuários cadastrados.
- `SELECT * FROM produtos` exibe todos os produtos cadastrados.

## Funcionamento de `createPool()`

O método `createPool()` cria um conjunto reutilizável de conexões com o banco de dados, em vez de abrir uma conexão nova para cada consulta. O sistema pega uma conexão disponível do pool, executa a operação e devolve essa conexão para uso posterior.

Isso torna a aplicação mais eficiente e estável: reduz o tempo e o custo de estabelecer conexões repetidamente, evita o excesso de conexões simultâneas e melhora o desempenho em várias requisições. A abertura individual pode ser usada em tarefas pontuais, mas exige mais recursos e um controle manual cuidadoso para fechar cada conexão.
