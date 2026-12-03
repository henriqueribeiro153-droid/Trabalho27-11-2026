create database if not exists achados_perdidos;
use achados_perdidos;

create table itens (
id int auto_increment primary key,
titulo varchar (100) not null,
decricao text,
local_encontrado varchar (100) not null,
date_encontrado date not null,
status enum('Disponivel', 'Devolvido') not null default 'Disponivel',
retirado_por varchar (100) default null
);

-- Inserindo registors iniciais para testar a leitura (Read) --
insert into itens (titulo, descricao, local_encontrado, data_emcontro) values
('Garrafa Térmica Azul', '', 'Quadra de Esportes', '2026-11-02'),
('Caderno de Cálculo', 'Capa preta, Espiral, sem nome', 'Laboráritorio 03', '2026-11-21'),
('Casaco Moletom Cinza', 'Tamanho M, encotraod na cadeira', 'Auditório', '2026-11-22');
