CREATE DATABASE IF NOT EXISTS LOJA
CHARACTER SET UTF8MB4
COLLATE UTF8MB4_UNICODE_CI;
USE LOJA;

CREATE TABLE IF NOT EXISTS produtos(
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE if not EXISTS usuarios(
    id int AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(200) NOT NULL,
    isadmin BOOLEAN NOT NULL DEFAULT(false)    
);

INSERT INTO produtos (nome, descricao, preco) VALUES
('Teclado', 'Teclado usb', 89.90),
('Mouse','Mouse opico',49.90),
('monitor','Monitor 24 polegadas',799.90)

