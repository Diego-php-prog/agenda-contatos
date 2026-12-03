
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurações
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Rota inicial
app.get('/api', (req, res) => {
    res.json({
        mensagem: 'API Agenda de Contatos funcionando!'
    });
});

// Listar todos os contatos
app.get('/api/contatos', async (req, res) => {
    try {
        const [contatos] = await db.query(
            'SELECT * FROM contatos ORDER BY id DESC'
        );

        res.status(200).json(contatos);
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao listar contatos',
            erro: error.message
        });
    }
});

// Contato por ID
app.get('/api/contatos/:id', async (req, res) => {
    try {
        const [contatos] = await db.query(
            'SELECT * FROM contatos WHERE id = ?',
            [req.params.id]
        );

        if (contatos.length === 0) {
            return res.status(404).json({
                mensagem: 'Contato não encontrado'
            });
        }

        res.status(200).json(contatos[0]);
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar contato',
            erro: error.message
        });
    }
});

// Cadastrar contato
app.post('/api/contatos', async (req, res) => {
    try {
        const { nome, telefone, email, endereco, observacoes } = req.body;

        if (
    !nome?.trim() ||
    !telefone?.trim() ||
    !email?.trim()
) {
    return res.status(400).json({
        mensagem: 'Preencha nome, telefone e email.'
    });
}

const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailValido.test(email.trim())) {
    return res.status(400).json({
        mensagem: 'Informe um endereço de email válido.'
    });
}

        const [resultado] = await db.query(
            `INSERT INTO contatos
            (nome, telefone, email, endereco, observacoes)
            VALUES (?, ?, ?, ?, ?)`,
            [
                nome.trim(),
                telefone.trim(),
                email.trim(),
                endereco || null,
                observacoes || null
            ]
        );

        res.status(201).json({
            mensagem: 'Contato cadastrado com sucesso!',
            id: resultado.insertId
        });
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar contato',
            erro: error.message
        });
    }
});

// Atualizar contato
app.put('/api/contatos/:id', async (req, res) => {
    try {
        const { nome, telefone, email, endereco, observacoes } = req.body;

        if (
    !nome?.trim() ||
    !telefone?.trim() ||
    !email?.trim()
) {
    return res.status(400).json({
        mensagem: 'Preencha nome, telefone e email.'
    });
}

const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailValido.test(email.trim())) {
    return res.status(400).json({
        mensagem: 'Informe um endereço de email válido.'
    });
}

        const [resultado] = await db.query(
            `UPDATE contatos
            SET nome = ?, telefone = ?, email = ?,
                endereco = ?, observacoes = ?
            WHERE id = ?`,
            [
                nome.trim(),
                telefone.trim(),
                email.trim(),
                endereco || null,
                observacoes || null,
                req.params.id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Contato não encontrado'
            });
        }

        res.status(200).json({
            mensagem: 'Contato atualizado com sucesso!'
        });
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar contato',
            erro: error.message
        });
    }
});

// Excluir contato
app.delete('/api/contatos/:id', async (req, res) => {
    try {
        const [resultado] = await db.query(
            'DELETE FROM contatos WHERE id = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Contato não encontrado'
            });
        }

        res.status(200).json({
            mensagem: 'Contato excluído com sucesso!'
        });
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir contato',
            erro: error.message
        });
    }
});

// Inicialização do servidor
async function iniciarServidor() {
    try {
        const conexao = await db.getConnection();

        console.log('Banco de dados conectado com sucesso!');

        conexao.release();

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao conectar ao banco:', error.message);
        process.exit(1);
    }
}

iniciarServidor();
