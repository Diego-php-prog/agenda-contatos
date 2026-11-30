
const API_URL = '/api/contatos';

const formContato = document.getElementById('formContato');
const listaContatos = document.getElementById('listaContatos');
const pesquisa = document.getElementById('pesquisa');
const totalContatos = document.getElementById('totalContatos');

const contatoId = document.getElementById('contatoId');
const nome = document.getElementById('nome');
const telefone = document.getElementById('telefone');
const email = document.getElementById('email');
const endereco = document.getElementById('endereco');
const observacoes = document.getElementById('observacoes');

const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const tituloFormulario = document.getElementById('tituloFormulario');

let contatos = [];

// // // // // // // // // // // // // // // // // // // // // // // // 

async function requisicaoAPI(url, metodo = 'GET', dados = null) {

    const configuracao = {
        method: metodo,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (dados !== null) {
        configuracao.body = JSON.stringify(dados);
    }

    const resposta = await fetch(url, configuracao);

    const resultado = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
        throw new Error(
            resultado.mensagem ||
            resultado.erro ||
            'Erro ao realizar a operação.'
        );
    }

    return resultado;
}

async function carregarContatos() {

    try {

        listaContatos.innerHTML =
            '<p class="mensagem-vazia">Carregando contatos...</p>';

        contatos = await requisicaoAPI(API_URL);

        if (!Array.isArray(contatos)) {
            throw new Error('A API retornou um formato inesperado.');
        }

        renderizarContatos();

    } catch (erro) {

        listaContatos.innerHTML =
            '<p class="mensagem-vazia">Não foi possível carregar os contatos.</p>';

        console.error('Erro ao carregar contatos:', erro);

        alert('Erro ao carregar contatos: ' + erro.message);
    }
}

function renderizarContatos() {

    const termo = pesquisa.value.toLowerCase().trim();

    const contatosFiltrados = contatos.filter(contato => {

        return (
            (contato.nome || '').toLowerCase().includes(termo) ||
            (contato.telefone || '').toLowerCase().includes(termo) ||
            (contato.email || '').toLowerCase().includes(termo)
        );

    });

    totalContatos.textContent =
        `${contatos.length} ${contatos.length === 1 ? 'contato' : 'contatos'}`;

    if (contatosFiltrados.length === 0) {

        listaContatos.innerHTML = `
            <p class="mensagem-vazia">
                ${termo
                    ? 'Nenhum contato encontrado.'
                    : 'Você ainda não possui contatos cadastrados.'}
            </p>
        `;

        return;
    }

    listaContatos.innerHTML = contatosFiltrados.map(contato => `

        <article class="cartao-contato">

            <h3>${escaparHTML(contato.nome)}</h3>

            <p>
                <strong>Telefone:</strong>
                ${escaparHTML(contato.telefone)}
            </p>

            <p>
                <strong>E-mail:</strong>
                ${escaparHTML(contato.email)}
            </p>

            <p>
                <strong>Endereço:</strong>
                ${escaparHTML(contato.endereco || 'Não informado')}
            </p>

            <p>
                <strong>Observações:</strong>
                ${escaparHTML(contato.observacoes || 'Nenhuma observação')}
            </p>

            <div class="acoes-contato">

                <button
                    type="button"
                    class="btn-editar"
                    data-acao="editar"
                    data-id="${Number(contato.id)}"
                >
                    Editar
                </button>

                <button
                    type="button"
                    class="btn-excluir"
                    data-acao="excluir"
                    data-id="${Number(contato.id)}"
                >
                    Excluir
                </button>

            </div>

        </article>

    `).join('');

}

function escaparHTML(valor) {

    return String(valor ?? '').replace(/[&<>"']/g, caractere => {

        const entidades = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entidades[caractere];

    });

}

formContato.addEventListener('submit', async function(evento) {

    evento.preventDefault();

    const dados = {
        nome: nome.value.trim(),
        telefone: telefone.value.trim(),
        email: email.value.trim(),
        endereco: endereco.value.trim(),
        observacoes: observacoes.value.trim()
    };

    if (!dados.nome || !dados.telefone || !dados.email) {

        alert('Preencha todos os campos obrigatórios.');

        return;
    }

    if (!formContato.checkValidity()) {
        formContato.reportValidity();
        return;
    }

    const id = contatoId.value;

    const editando = id !== '';

    const url = editando
        ? `${API_URL}/${id}`
        : API_URL;

    const metodo = editando ? 'PUT' : 'POST';

    btnSalvar.disabled = true;
    btnSalvar.textContent = 'Salvando...';

    try {

        await requisicaoAPI(url, metodo, dados);

        alert(
            editando
                ? 'Contato atualizado com sucesso!'
                : 'Contato cadastrado com sucesso!'
        );

        limparFormulario();

        await carregarContatos();

    } catch (erro) {

        alert('Não foi possível salvar: ' + erro.message);

        console.error(erro);

    } finally {

        btnSalvar.disabled = false;
        btnSalvar.textContent = editando
            ? 'Atualizar contato'
            : 'Salvar contato';

    }

});

function editarContato(id) {

    const contato = contatos.find(item => item.id == id);

    if (!contato) {

        alert('Contato não encontrado.');

        return;
    }

    contatoId.value = contato.id;

    nome.value = contato.nome || '';
    telefone.value = contato.telefone || '';
    email.value = contato.email || '';
    endereco.value = contato.endereco || '';
    observacoes.value = contato.observacoes || '';

    tituloFormulario.textContent = 'Editar contato';

    btnSalvar.textContent = 'Atualizar contato';

    btnCancelar.hidden = false;

    formContato.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

}

async function excluirContato(id) {

    const contato = contatos.find(item => item.id == id);

    if (!contato) return;

    const confirmar = confirm(
        `Deseja realmente excluir o contato ${contato.nome}?`
    );

    if (!confirmar) return;

    try {

        await requisicaoAPI(`${API_URL}/${id}`, 'DELETE');

        alert('Contato excluído com sucesso!');

        await carregarContatos();

    } catch (erro) {

        alert('Erro ao excluir contato: ' + erro.message);

        console.error(erro);

    }

}

listaContatos.addEventListener('click', function(evento) {

    const botao = evento.target.closest('button[data-acao]');

    if (!botao) return;

    const id = botao.dataset.id;
    const acao = botao.dataset.acao;

    if (acao === 'editar') {

        editarContato(id);

    }

    if (acao === 'excluir') {

        excluirContato(id);

    }

});


function limparFormulario() {

    formContato.reset();

    contatoId.value = '';

    tituloFormulario.textContent = 'Adicionar contato';

    btnSalvar.textContent = 'Salvar contato';

    btnCancelar.hidden = true;

}

btnCancelar.addEventListener('click', limparFormulario);

pesquisa.addEventListener('input', renderizarContatos);

carregarContatos();
