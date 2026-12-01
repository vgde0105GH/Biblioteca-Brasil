-- Abra no DBeaver e execute na mesma conexão MySQL usada pelo backend.
-- Consultas de leitura: não cadastram, alteram ou apagam contas.
SELECT DATABASE() AS banco_atual;

SELECT id, nome, email, categoria
FROM usuarios
ORDER BY id DESC;

-- Os perfis compartilham usuarios; não precisam de tabelas separadas.
-- individual = Usuário; dev = Dev; admin = Admin; funcionario = Funcionário.
-- A categoria institucional antiga também é reconhecida como Usuário.
