-- Execute no banco MySQL do alwaysdata após usuarios.sql e sessoes-usuarios.sql.
-- Não cria banco, não apaga dados e não altera as categorias de contas existentes.
CREATE TABLE IF NOT EXISTS perfis_usuarios (
  usuario_id INT UNSIGNED PRIMARY KEY,
  bio VARCHAR(150) NOT NULL DEFAULT '',
  descricao TEXT NOT NULL,
  CONSTRAINT perfis_usuario_fk FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS livros (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(50) NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  autor VARCHAR(150) NOT NULL,
  genero VARCHAR(100) NOT NULL,
  editora VARCHAR(150) NOT NULL,
  ano INT UNSIGNED NOT NULL,
  exemplares INT UNSIGNED NOT NULL DEFAULT 1,
  capa VARCHAR(1000) NOT NULL DEFAULT '',
  descricao TEXT NOT NULL,
  UNIQUE KEY livros_codigo_unico (codigo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leituras (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT UNSIGNED NOT NULL,
  livro_id INT UNSIGNED NOT NULL,
  tipo ENUM('favorito','lido') NOT NULL,
  UNIQUE KEY leituras_usuario_livro_tipo (usuario_id, livro_id, tipo),
  CONSTRAINT leituras_usuario_fk FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  CONSTRAINT leituras_livro_fk FOREIGN KEY (livro_id) REFERENCES livros(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS emprestimos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT UNSIGNED NOT NULL,
  livro_id INT UNSIGNED NOT NULL,
  retirada DATE NOT NULL,
  devolucao DATE NOT NULL,
  situacao ENUM('solicitado','retirado','devolvido','cancelado') NOT NULL DEFAULT 'solicitado',
  nome_contato VARCHAR(150) NOT NULL,
  telefone_contato VARCHAR(11) NOT NULL,
  KEY emprestimos_livro_periodo (livro_id, situacao, retirada, devolucao),
  KEY emprestimos_usuario_situacao (usuario_id, situacao),
  CONSTRAINT emprestimos_usuario_fk FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  CONSTRAINT emprestimos_livro_fk FOREIGN KEY (livro_id) REFERENCES livros(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Se uma tabela com esses nomes já existir, confira SHOW COLUMNS antes de continuar.
-- IF NOT EXISTS não atualiza um esquema antigo. Nunca exclua uma tabela para adaptar este script.
-- Cadastre os livros pela área administrativa: não é necessário importar dados de exemplo.
