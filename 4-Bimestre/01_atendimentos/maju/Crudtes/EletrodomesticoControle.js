let listaEletrodomesticos = [];
let oQueEstaFazendo = '';
let eletrodomestico = null;
bloquearAtributos(true);

function procurePorChavePrimaria(chave) {
    for (let i = 0; i < listaEletrodomesticos.length; i++) {
        if (listaEletrodomesticos[i].id == chave) {
            listaEletrodomesticos[i].posicaoNaLista = i;
            return listaEletrodomesticos[i];
        }
    }
    return null;
}

function procure() {
    const id = document.getElementById("inputId").value;
    if (isNaN(id) || !Number.isInteger(Number(id)) || id.trim() === "") {
        mostrarAviso("Precisa ser um número inteiro válido");
        document.getElementById("inputId").focus();
        return;
    }

    if (id) {
        eletrodomestico = procurePorChavePrimaria(id);
        if (eletrodomestico) {
            mostrarDadosEletrodomestico(eletrodomestico);
            visibilidadeDosBotoes('inline', 'none', 'inline', 'inline', 'none');
            mostrarAviso("Achou na lista, pode alterar ou excluir");
        } else {
            limparAtributos(); //não acha, limpa
            visibilidadeDosBotoes('inline', 'inline', 'none', 'none', 'none');
            mostrarAviso("Não achou na lista, pode inserir");
        }
    }
}

function inserir() {
    bloquearAtributos(false);
    visibilidadeDosBotoes('none', 'none', 'none', 'none', 'inline');
    oQueEstaFazendo = 'inserindo';
    mostrarAviso("INSERINDO - Digite os atributos e clique no botão salvar");
    document.getElementById("inputId").focus();
}

function alterar() {
    bloquearAtributos(false);
    // Libera os campos para edição, mas mantém o ID travado
    document.getElementById("inputId").readOnly = true;
    visibilidadeDosBotoes('none', 'none', 'none', 'none', 'inline');
    oQueEstaFazendo = 'alterando';
    mostrarAviso("ALTERANDO - Digite os atributos e clique no botão salvar");
}

function excluir() {
    bloquearAtributos(false);
    visibilidadeDosBotoes('none', 'none', 'none', 'none', 'inline');
    oQueEstaFazendo = 'excluindo';
    mostrarAviso("EXCLUINDO - clique no botão salvar para confirmar a exclusão");
}

function salvar() {
    let id;
    if (eletrodomestico == null) {
        id = parseInt(document.getElementById("inputId").value);
    } else {
        id = parseInt(eletrodomestico.id);
    }

    const tipo = document.getElementById("inputTipo").value.trim();
    const marca = document.getElementById("inputMarca").value.trim();
    const volts = parseFloat(document.getElementById("inputVolts").value);
    const consumo = parseInt(document.getElementById("inputConsumo").value);

    if (!isNaN(id) && tipo !== "" && marca !== "" && !isNaN(volts) && !isNaN(consumo)) {
        switch (oQueEstaFazendo) {
            case 'inserindo':
                let novoeletrodomestico = new Eletrodomestico(id, tipo, marca, volts, consumo, listaEletrodomesticos.length);
                listaEletrodomesticos.push(novoeletrodomestico);
                mostrarAviso("Inserido na lista");
                break;

            case 'alterando':
                let eletrodomesticoAlterado = new Eletrodomestico(id, tipo, marca, volts, consumo, eletrodomestico.posicaoNaLista);
                listaEletrodomesticos[eletrodomestico.posicaoNaLista] = eletrodomesticoAlterado;
                mostrarAviso("Alterado com sucesso");
                break;

            case 'excluindo':
                let novaLista = [];
                let novaPosicao = 0;
                for (let i = 0; i < listaEletrodomesticos.length; i++) {
                    if (listaEletrodomesticos[i].id != id) {
                        let eletrodomesticoMantido = listaEletrodomesticos[i];
                        eletrodomesticoMantido.posicaoNaLista = novaPosicao;
                        novaLista.push(eletrodomesticoMantido);
                        novaPosicao++;
                    }
                }
                listaEletrodomesticos = novaLista;
                eletrodomestico = null;
                mostrarAviso("EXCLUIDO");
                break;

            default:
                mostrarAviso("Erro na operação");
        }

        visibilidadeDosBotoes('inline', 'none', 'none', 'none', 'none');
        limparAtributos();
        listar();
        document.getElementById("inputId").focus();
    } else {
        alert("Erro: Preencha todos os campos corretamente.");
    }
}

function preparaListagem(vetor) {
    let texto = "";
    for (let i = 0; i < vetor.length; i++) {
        const linha = vetor[i];
        texto += linha.id + " - " + linha.tipo + " - " + linha.marca + " - " + linha.volts + " - " + linha.consumo + "<br>";
    }
    return texto;
}

function listar() {
    document.getElementById("outputSaida").innerHTML = preparaListagem(listaEletrodomesticos);
}

function cancelarOperacao() {
    limparAtributos();
    bloquearAtributos(true);
    visibilidadeDosBotoes('inline', 'none', 'none', 'none', 'none');
    eletrodomestico = null;
    mostrarAviso("Cancelou a operação");
}

function mostrarAviso(mensagem) {
    document.getElementById("divAviso").innerHTML = mensagem;
}

function mostrarDadosEletrodomestico(eletrodomestico) {
    document.getElementById("inputId").value = eletrodomestico.id;
    document.getElementById("inputTipo").value = eletrodomestico.tipo;
    document.getElementById("inputMarca").value = eletrodomestico.marca;
    document.getElementById("inputVolts").value = eletrodomestico.volts;
    document.getElementById("inputConsumo").value = eletrodomestico.consumo;
    bloquearAtributos(true);
}

function limparAtributos() {
    // document.getElementById("inputId").value = "";
    document.getElementById("inputTipo").value = "";
    document.getElementById("inputMarca").value = "";
    document.getElementById("inputVolts").value = "";
    document.getElementById("inputConsumo").value = "";
    bloquearAtributos(true);
}

function bloquearAtributos(soLeitura) {
    document.getElementById("inputId").readOnly = !soLeitura;
    document.getElementById("inputTipo").readOnly = soLeitura;
    document.getElementById("inputMarca").readOnly = soLeitura;
    document.getElementById("inputVolts").readOnly = soLeitura;
    document.getElementById("inputConsumo").readOnly = soLeitura;
}

function visibilidadeDosBotoes(btProcure, btInserir, btAlterar, btExcluir, btSalvar) {
    document.getElementById("btProcure").style.display = btProcure;
    document.getElementById("btInserir").style.display = btInserir;
    document.getElementById("btAlterar").style.display = btAlterar;
    document.getElementById("btExcluir").style.display = btExcluir;
    document.getElementById("btSalvar").style.display = btSalvar;
    document.getElementById("btCancelar").style.display = btSalvar;
    document.getElementById("inputId").focus();
}

function persistirEmLocalPermanente(arquivoDestino, conteudo) {
    const blob = new Blob([conteudo], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = arquivoDestino;
    link.click();
    URL.revokeObjectURL(link.href);
}

function abrirArquivoSalvoEmLocalPermanente() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = function (event) {
        const arquivo = event.target.files[0];
        if (arquivo) {
            converterDeCSVparaListaObjeto(arquivo);
        }
    };
    input.click();
}

function prepararESalvarCSV() {
    let tituloDoArquivoDestino = "eletrodomestico.csv";
    let textoCSV = "";
    for (let i = 0; i < listaEletrodomesticos.length; i++) {
        const linha = listaEletrodomesticos[i];
        textoCSV += linha.id + ";" + linha.tipo + ";" + linha.marca + ";" + linha.volts + ";" + linha.consumo + "\n";
    }
    persistirEmLocalPermanente(tituloDoArquivoDestino, textoCSV);
}

function converterDeCSVparaListaObjeto(arquivo) {
    const leitor = new FileReader();
    leitor.onload = function (e) {
        const conteudo = e.target.result;
        const linhas = conteudo.split('\n');
        listaEletrodomesticos = [];

        for (let i = 0; i < linhas.length; i++) {
            const linha = linhas[i].trim();
            if (linha) {
                const dados = linha.split(';');
                let novoeletrodomestico = new Eletrodomestico(
                    dados[0],
                    dados[1],
                    dados[2],
                    parseFloat(dados[3]),
                    parseInt(dados[4]),
                    i
                );
                listaEletrodomesticos.push(novoeletrodomestico);
            }
        }
        listar();
        mostrarAviso("Arquivo carregado com sucesso!");
    };
    leitor.readAsText(arquivo);
}