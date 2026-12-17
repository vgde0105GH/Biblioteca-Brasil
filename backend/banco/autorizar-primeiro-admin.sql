-- Execute conscientemente na conta responsável pelo banco.
-- Cadastre a pessoa pela tela primeiro; não defina senha neste script.
-- O valor vazio inicial não altera nenhuma conta.
SET @email_admin = '';
UPDATE usuarios
SET categoria = 'admin'
WHERE email = @email_admin
  AND @email_admin <> ''
  AND categoria IN ('individual', 'institucional');
SELECT id, nome, categoria FROM usuarios WHERE email = @email_admin;
