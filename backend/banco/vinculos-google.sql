-- Execute no banco já utilizado pela biblioteca, no DBeaver (Alt + X).
-- Não altera usuarios nem apaga registros. Pode executar novamente.
CREATE TABLE IF NOT EXISTS vinculos_google (
  google_id VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin PRIMARY KEY,
  usuario_id INT UNSIGNED NOT NULL,
  UNIQUE KEY vinculos_google_usuario_unico (usuario_id),
  CONSTRAINT vinculos_google_usuario_fk FOREIGN KEY (usuario_id)
    REFERENCES usuarios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
