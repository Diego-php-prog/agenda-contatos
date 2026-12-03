
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Rota inicial
app.get('/api', (req, res) => {
    res.json({
        mensagem: 'API Agenda de Contatos funcionando!'
    });
});

// Listar contatos
app.get('/api/contatos', async (req, res) => {
    try {
        const [contatos] = await db.query(
            'SELECT * FROM contatos ORDER BY id DESC'
        );

        res.json(contatos);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao listar contatos.'
        });
    }
});

// Cadastrar contato
app.post('/api/contatos', async (req, res) => {
    try {
        const {
            nome,
            telefone,
            email,
            endereco,
            observacoes
        } = req.body;

        if (!nome || !telefone || !email) {
            return res.status(400).json({
                mensagem: 'Preencha nome, telefone e e-mail.'
            });
        }

        const [resultado] = await db.query(
            `INSERT INTO contatos
            (nome, telefone, email, endereco, observacoes)
            VALUES (?, ?, ?, ?, ?)`,
            [
                nome,
                telefone,
                email,
                endereco || null,
                observacoes || null
            ]
        );

        res.status(201).json({
            mensagem: 'Contato cadastrado com sucesso!',
            id: resultado.insertId
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao cadastrar contato.'
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});


// Editar contato
app.put('/api/contatos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const {
            nome,
            telefone,
            email,
            endereco,
            observacoes
        } = req.body;

        if (!nome || !telefone || !email) {
            return res.status(400).json({
                mensagem: 'Preencha nome, telefone e e-mail.'
            });
        }

        const [resultado] = await db.query(
            `UPDATE contatos
             SET nome = ?, telefone = ?, email = ?,
                 endereco = ?, observacoes = ?
             WHERE id = ?`,
            [
                nome,
                telefone,
                email,
                endereco || null,
                observacoes || null,
                id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Contato não encontrado.'
            });
        }

        res.json({
            mensagem: 'Contato atualizado com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao atualizar contato.'
        });
    }
});


// Excluir contato
app.delete('/api/contatos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await db.query(
            'DELETE FROM contatos WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Contato não encontrado.'
            });
        }

        res.json({
            mensagem: 'Contato excluído com sucesso!'
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: 'Erro ao excluir contato.'
        });
    }
});

