# Ativar o acesso com Google

O layout e a integração estão implementados. A autenticação real só fica disponível
depois de configurar o ID de cliente Google e criar a tabela de vínculos.
O projeto não fornece um ID automaticamente, pois ele pertence à conta Google Cloud da equipe.

## 1. Criar o ID público

1. Acesse https://console.cloud.google.com/auth/clients com a conta responsável pelo projeto.
2. Crie ou selecione um projeto. Configure a marca e o público do aplicativo no Google Auth Platform.
3. Crie um cliente OAuth do tipo **Aplicativo da Web**.
4. Adicione estas origens JavaScript autorizadas: http://localhost e http://localhost:3000.
5. Enquanto o aplicativo estiver em teste, adicione os e-mails permitidos na lista de usuários de teste.
6. Copie o **ID do cliente**, que termina em .apps.googleusercontent.com.

O fluxo usa a janela do Google Identity Services e não precisa de client secret nem de URL de redirecionamento.
Não publique chaves, senhas ou o conteúdo do .env.

## 2. Configurar a aplicação

Adicione no .env da raiz, sem retirar os dados de conexão existentes:

```dotenv
GOOGLE_CLIENT_ID=seu-id.apps.googleusercontent.com
```

O backend lê essa variável em execução. O navegador recebe somente o ID público e um desafio temporário,
por GET /api/usuarios/google/configuracao. Não é necessário novo build arg do Vite.

## 3. Criar a tabela no DBeaver

Abra backend/banco/vinculos-google.sql, selecione o banco atual da biblioteca e execute com Alt + X.
O script cria apenas vinculos_google se ela ainda não existir; não altera usuarios nem apaga dados.
A tabela relaciona o identificador estável da conta Google ao usuário cadastrado.
O TypeORM continua com synchronize: false. A aplicação não executa esse SQL automaticamente.

## 4. Reiniciar e conectar

Na pasta do projeto, execute docker compose up -d --build.
Caso o container existente não receba a nova variável, use docker compose up -d --force-recreate api.

1. Cadastre os dados pessoais e o endereço completos, se ainda não possui conta.
2. Entre com o e-mail e a senha da biblioteca.
3. Clique em **Conectar conta Google** e escolha o mesmo e-mail usado no cadastro.
4. Saia da conta e teste **Entrar com Google**.

O vínculo inicial exige a sessão já autenticada; não se conecta uma conta apenas por coincidência de e-mail.
Nos próximos acessos, o usuário é localizado pelo campo sub do token Google.
Os tokens têm assinatura, emissor, expiração, público e desafio verificados no servidor pela biblioteca oficial.
As sessões da biblioteca continuam em cookie HttpOnly; não são armazenadas no localStorage.

## Rotas

| Método | Rota | Uso |
|---|---|---|
| GET | /api/usuarios/google/configuracao | ID público e desafio temporário |
| POST | /api/usuarios/google/sessao | Entrar após conectar Google |
| POST | /api/usuarios/google/vinculo | Conectar Google com sessão já autenticada |

Os POSTs recebem JSON com credencial, enviada pelo SDK, e exigem a origem http://localhost:3000.
E-mails, senhas, CPF e endereço continuam obrigatórios no cadastro convencional.

Fontes oficiais: https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid
e https://developers.google.com/identity/gsi/web/guides/verify-google-id-token.
