
console.log('Iniciando teste do banco...');

const db = require('./database');

async function testarConexao() {
    let conexao;

    try {
        console.log('Tentando conectar ao TiDB Cloud...');

        conexao = await db.getConnection();

        console.log('Conexão realizada com sucesso!');

        const [resultado] = await conexao.query(
            'SELECT DATABASE() AS banco'
        );

        console.log('Banco conectado:', resultado[0].banco);

    } catch (erro) {
        console.error('ERRO:', erro.message);

    } finally {
        if (conexao) conexao.release();
        await db.end();
    }
}

testarConexao();
