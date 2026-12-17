-- Executar uma única vez, depois de conferir SHOW COLUMNS FROM livros/emprestimos.
-- A execução assistida confere cada coluna e não repete alterações já aplicadas.
-- Mantém ano/capa/autor e a antiga contagem de exemplares por compatibilidade.
-- A disponibilidade passa a usar exclusivamente os exemplares físicos.
ALTER TABLE livros MODIFY COLUMN titulo VARCHAR(255) NOT NULL;
ALTER TABLE livros ADD COLUMN isbn VARCHAR(20) NULL;
ALTER TABLE livros ADD COLUMN subtitulo VARCHAR(255) NULL;
ALTER TABLE livros ADD COLUMN autores JSON NULL;
ALTER TABLE livros ADD COLUMN idioma VARCHAR(10) NULL;
ALTER TABLE livros ADD COLUMN quantidade_paginas SMALLINT UNSIGNED NULL;
ALTER TABLE livros ADD UNIQUE KEY livros_isbn_unico (isbn);
ALTER TABLE emprestimos ADD COLUMN exemplar_id INT UNSIGNED NULL;
ALTER TABLE emprestimos ADD CONSTRAINT emprestimos_exemplar_fk FOREIGN KEY (exemplar_id) REFERENCES exemplares(id);
-- Registros antigos sem exemplar continuam preservados para revisão da bibliotecária.
