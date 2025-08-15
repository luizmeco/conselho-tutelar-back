// Importa o Express e o PrismaClient
const express = require('express');
const { PrismaClient } = require('@prisma/client');

// Cria uma instância do Express e do Prisma
const app = express();
const prisma = new PrismaClient();

// Define a porta do servidor
const port = 3000;

// Habilita o uso de JSON no corpo das requisições
app.use(express.json());

// Endpoint para buscar todos os conselheiros
app.get('/conselheiros', async (req, res) => {
    try {
        // Usa o cliente Prisma para buscar todos os registros da tabela Conselheiro
        const conselheiros = await prisma.conselheiro.findMany();
        res.json(conselheiros);
    } catch (error) {
        console.error('Erro ao buscar conselheiros:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});

// Fecha a conexão com o banco de dados quando o servidor é encerrado
process.on('beforeExit', async () => {
    await prisma.$disconnect();
});
