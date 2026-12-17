-- Ampliação do inventário: títulos são compartilhados entre as bibliotecas.
-- Execute após acervo-leituras-emprestimos.sql. Não apaga ou move registros.
CREATE TABLE IF NOT EXISTS bibliotecas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  identificador VARCHAR(50) NOT NULL,
  nome VARCHAR(150) NOT NULL,
  ativa BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE KEY bibliotecas_identificador_unico (identificador)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS acervo_livros (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  biblioteca_id INT UNSIGNED NOT NULL,
  livro_id INT UNSIGNED NOT NULL,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE KEY acervo_biblioteca_livro_unico (biblioteca_id,livro_id),
  CONSTRAINT acervo_biblioteca_fk FOREIGN KEY (biblioteca_id) REFERENCES bibliotecas(id),
  CONSTRAINT acervo_livro_fk FOREIGN KEY (livro_id) REFERENCES livros(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS exemplares (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  acervo_livro_id INT UNSIGNED NOT NULL,
  codigo_patrimonio VARCHAR(50) NOT NULL,
  andar SMALLINT UNSIGNED NOT NULL,
  estante SMALLINT UNSIGNED NOT NULL,
  prateleira SMALLINT UNSIGNED NOT NULL,
  estado_conservacao ENUM('novo','bom','regular','danificado') NOT NULL,
  situacao ENUM('disponivel','emprestado','reservado','manutencao') NOT NULL DEFAULT 'disponivel',
  observacao TEXT NOT NULL,
  UNIQUE KEY exemplares_patrimonio_unico (codigo_patrimonio),
  CONSTRAINT exemplares_acervo_fk FOREIGN KEY (acervo_livro_id) REFERENCES acervo_livros(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
