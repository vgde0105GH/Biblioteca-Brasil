
CREATE TABLE bibliotecas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    identificador VARCHAR(50) NOT NULL UNIQUE,
    nome VARCHAR(150) NOT NULL,
    ativa BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO bibliotecas (identificador, nome) VALUES
('porto-alegre', 'Biblioteca Porto Alegre'),
('santa-cruz', 'Biblioteca Santa Cruz'),
('curitiba', 'Biblioteca Curitiba');
