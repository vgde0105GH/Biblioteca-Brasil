-- 1. Cadastre sua própria conta em http://localhost:3000/cadastro.
-- 2. Selecione o banco do projeto no DBeaver.
-- 3. Coloque abaixo somente o e-mail dessa conta e execute o script com Alt + X.
-- Não coloque senha aqui. A senha continua sendo a criada pelo formulário.
-- Não cria tabela, não altera a senha e não oferece cadastro público de Dev.
SET @email_dev = '';

START TRANSACTION;
UPDATE usuarios
SET categoria = 'dev'
WHERE email = LOWER(TRIM(@email_dev))
  AND @email_dev <> ''
  AND categoria = 'individual';

-- Encerra sessões antigas para exigir um novo login após a autorização.
DELETE sessoes FROM sessoes_usuarios AS sessoes
INNER JOIN usuarios AS usuario ON usuario.id = sessoes.usuario_id
WHERE usuario.email = LOWER(TRIM(@email_dev))
  AND @email_dev <> ''
  AND usuario.categoria = 'dev';
COMMIT;

SELECT id, nome, email, categoria
FROM usuarios
WHERE email = LOWER(TRIM(@email_dev)) AND @email_dev <> '';
