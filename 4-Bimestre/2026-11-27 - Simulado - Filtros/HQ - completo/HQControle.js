let listaHQ = [];
let oQueEstaFazendo = '';
let hq = null;
bloquearAtributos(true);

// ==========================================
// FUNÇÕES ALGORÍTMICAS AUXILIARES (GENÉRICAS)
// ==========================================



// Verifica se uma substring (padrao) existe dentro de outra string (texto) sem usar .includes()
function contemSubstring(texto, padrao) {
    let tamTexto = texto.length;
    let tamPadrao = padrao.length;

    if (tamPadrao === 0) {
        return true;
    }
    if (tamPadrao > tamTexto) {
        return false;
    }

    for (let i = 0; i <= tamTexto - tamPadrao; i++) {
        let encontrou = true;
        for (let j = 0; j < tamPadrao; j++) {
            if (texto[i + j] !== padrao[j]) {
                encontrou = false;
                break;
            }
        }
        if (encontrou) {
            return true;
        }
    }
    return false;
}

// ==========================================
// OPERAÇÕES CRUD BÁSICAS
// ==========================================

function procurePorChavePrimaria(chave) {
    for (let i = 0; i < listaHQ.length; i++) {
        if (listaHQ[i].idHq == chave) {
            listaHQ[i].posicaoNaLista = i;
            return listaHQ[i];
        }
    }
    return null;
}

function procure() {
    const idHq = document.getElementById("inputIdHq").value;
    if (isNaN(idHq) || !Number.isInteger(Number(idHq)) || idHq === "") {
        mostrarAviso("Precisa ser um número inteiro válido");
        document.getElementById("inputIdHq").focus();
        return;
    }

    if (idHq) {
        hq = procurePorChavePrimaria(idHq);
        if (hq) {
            mostrarDadosHQ(hq);
            visibilidadeDosBotoes('inline', 'none', 'inline', 'inline', 'none');
            mostrarAviso("Achou na lista, pode alterar ou excluir");
        } else {
            limparAtributos();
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
    document.getElementById("inputIdHq").focus();
}

function alterar() {
    bloquearAtributos(false);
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
    let idHq;
    if (hq == null) {
        idHq = parseInt(document.getElementById("inputIdHq").value);
    } else {
        idHq = parseInt(hq.idHq);
    }

    const tituloPrincipal = document.getElementById("inputTituloPrincipal").value;
    const editora = document.getElementById("inputEditora").value;
    const numeroEdicao = parseInt(document.getElementById("inputNumeroEdicao").value);
    const notaConservacao = parseFloat(document.getElementById("inputNotaConservacao").value);
    const precoHq = parseFloat(document.getElementById("inputPrecoHq").value);

    if (
        !isNaN(idHq) &&
        tituloPrincipal !== "" &&
        editora !== "" &&
        !isNaN(numeroEdicao) &&
        !isNaN(notaConservacao) &&
        notaConservacao >= 1.0 &&
        notaConservacao <= 10.0 &&
        !isNaN(precoHq)
    ) {
        switch (oQueEstaFazendo) {
            case 'inserindo':
                let posicaoInsercao = listaHQ.length;
                let novaHQ = new HQ(
                    idHq,
                    tituloPrincipal,
                    editora,
                    numeroEdicao,
                    notaConservacao,
                    precoHq,
                    posicaoInsercao
                );
                listaHQ[posicaoInsercao] = novaHQ;
                mostrarAviso("Inserido na lista");
                break;

            case 'alterando':
                let hqAlterada = new HQ(
                    idHq,
                    tituloPrincipal,
                    editora,
                    numeroEdicao,
                    notaConservacao,
                    precoHq,
                    hq.posicaoNaLista
                );
                listaHQ[hq.posicaoNaLista] = hqAlterada;
                mostrarAviso("Alterado com sucesso");
                break;

            case 'excluindo':
                let novaLista = [];
                let novaPosicao = 0;
                for (let i = 0; i < listaHQ.length; i++) {
                    if (listaHQ[i].idHq != idHq) {
                        let hqMantida = listaHQ[i];
                        hqMantida.posicaoNaLista = novaPosicao;
                        novaLista[novaPosicao] = hqMantida;
                        novaPosicao++;
                    }
                }
                listaHQ = novaLista;
                hq = null;
                mostrarAviso("EXCLUÍDO");
                break;

            default:
                mostrarAviso("Erro na operação");
        }

        visibilidadeDosBotoes('inline', 'none', 'none', 'none', 'none');
        limparAtributos();
        listar();
        document.getElementById("inputIdHq").focus();
    } else {
        alert("Erro: Preencha todos os campos corretamente (Nota de conservação deve ser entre 1.0 e 10.0).");
    }
}

function preparaListagem(vetor) {
    let texto = "";
    for (let i = 0; i < vetor.length; i++) {
        const linha = vetor[i];
        texto = texto + linha.idHq +
                " - " + linha.tituloPrincipal +
                " - " + linha.editora +
                " - " + linha.numeroEdicao +
                " - " + linha.notaConservacao +
                " - " + linha.precoHq + "<br>";
    }
    return texto;
}

function listar() {
    if (listaHQ.length === 0) {
        document.getElementById("outputSaida").innerHTML = "Nenhuma HQ cadastrada.";
        return;
    }
    document.getElementById("outputSaida").innerHTML = preparaListagem(listaHQ);
}

// ==========================================
// REQUISITOS EXTRAS (ALGORITMOS GENÉRICOS)
// ==========================================

// 1. Pesquisa: Busca sequencial por substring no tituloPrincipal
function pesquisarPorTitulo() {
    const termoOriginal = document.getElementById("inputPesquisaTitulo").value;
    if (termoOriginal === "") {
        mostrarAviso("Digite um título para pesquisar.");
        document.getElementById("inputPesquisaTitulo").focus();
        return;
    }

    const termoBusca = termoOriginal.toLowerCase();
    let resultados = [];
    let qtdResultados = 0;

    for (let i = 0; i < listaHQ.length; i++) {
        let tituloAtual = listaHQ[i].tituloPrincipal.toLowerCase();
        if (contemSubstring(tituloAtual, termoBusca)) {
            resultados[qtdResultados] = listaHQ[i];
            qtdResultados++;
        }
    }
    if (qtdResultados > 0) {
        document.getElementById("outputSaida").innerHTML = preparaListagem(resultados);
        mostrarAviso("Encontrada(s) " + qtdResultados + " HQ(s) com o título pesquisado.");
    } else {
        document.getElementById("outputSaida").innerHTML = "Nenhuma HQ encontrada com o título: " + termoOriginal;
        mostrarAviso("Nenhum resultado encontrado.");
    }
}

// 2. Filtro: Seleção sequencial para notaConservacao >= 9.0
function filtrarMintNearMint() {
    let filtrados = [];
    let qtdFiltrados = 0;

    for (let i = 0; i < listaHQ.length; i++) {
        if (listaHQ[i].notaConservacao >= 9.0) {
            filtrados[qtdFiltrados] = listaHQ[i];
            qtdFiltrados++;
        }
    }

    if (qtdFiltrados > 0) {
        document.getElementById("outputSaida").innerHTML = preparaListagem(filtrados);
        mostrarAviso("Exibindo HQs Mint/Near Mint (Nota >= 9.0).");
    } else {
        document.getElementById("outputSaida").innerHTML = "Nenhuma HQ em estado Mint/Near Mint (nota >= 9.0) cadastrada.";
        mostrarAviso("Filtro aplicado: 0 resultados.");
    }
}

function ordenarPorNumeroEdicao() {
    if (listaHQ.length === 0) {
        document.getElementById("outputSaida").innerHTML = "A lista está vazia.";
        return;
    }
    listaHQ = ordenarComSelection(listaHQ);   
    listar();
    mostrarAviso("Lista ordenada pelo número da edição em ordem crescente (Selection Sort).");
}

function ordenarComSelection(lista) {
    let n = lista.length;

    for (let i = 0; i < n - 1; i++) {
        let indiceMenor = i;
        for (let j = i + 1; j < n; j++) {
            if (lista[j].numeroEdicao < lista[indiceMenor].numeroEdicao) {
                indiceMenor = j;
            }
        }
        if (indiceMenor !== i) {
            let aux = lista[i];
            lista[i] = lista[indiceMenor];
            lista[indiceMenor] = aux;
        }
    }
    return lista;
}

// 4. Cálculo: Acumulador simples para Média Aritmética
function calcularMediaConservacao() {
    let n = listaHQ.length;
    if (n === 0) {
        document.getElementById("outputSaida").innerHTML = "Não há HQs cadastradas para calcular a média.";
        mostrarAviso("Lista vazia.");
        return;
    }

    let somaNotas = 0;
    for (let i = 0; i < n; i++) {
        somaNotas = somaNotas + listaHQ[i].notaConservacao;
    }

    let media = somaNotas / n;
    document.getElementById("outputSaida").innerHTML =
        "<strong>Média de Conservação da Biblioteca:</strong> " + media.toFixed(2) +
        " (Total de " + n + " HQ(s) avaliada(s))";
    mostrarAviso("Média de conservação calculada com sucesso.");
}

// ==========================================
// FUNÇÕES AUXILIARES E PERSISTÊNCIA CSV
// ==========================================

function cancelarOperacao() {
    limparAtributos();
    bloquearAtributos(true);
    visibilidadeDosBotoes('inline', 'none', 'none', 'none', 'none');
    hq = null;
    mostrarAviso("Cancelou a operação");
}

function mostrarAviso(mensagem) {
    document.getElementById("divAviso").innerHTML = mensagem;
}

function mostrarDadosHQ(hq) {
    document.getElementById("inputIdHq").value = hq.idHq;
    document.getElementById("inputTituloPrincipal").value = hq.tituloPrincipal;
    document.getElementById("inputEditora").value = hq.editora;
    document.getElementById("inputNumeroEdicao").value = hq.numeroEdicao;
    document.getElementById("inputNotaConservacao").value = hq.notaConservacao;
    document.getElementById("inputPrecoHq").value = hq.precoHq;
    bloquearAtributos(true);
}

function limparAtributos() {
    document.getElementById("inputTituloPrincipal").value = "";
    document.getElementById("inputEditora").value = "";
    document.getElementById("inputNumeroEdicao").value = "";
    document.getElementById("inputNotaConservacao").value = "";
    document.getElementById("inputPrecoHq").value = "";
    bloquearAtributos(true);
}

function bloquearAtributos(soLeitura) {
    document.getElementById("inputIdHq").readOnly = !soLeitura;
    document.getElementById("inputTituloPrincipal").readOnly = soLeitura;
    document.getElementById("inputEditora").readOnly = soLeitura;
    document.getElementById("inputNumeroEdicao").readOnly = soLeitura;
    document.getElementById("inputNotaConservacao").readOnly = soLeitura;
    document.getElementById("inputPrecoHq").readOnly = soLeitura;
}

function visibilidadeDosBotoes(btProcure, btInserir, btAlterar, btExcluir, btSalvar) {
    document.getElementById("btProcure").style.display = btProcure;
    document.getElementById("btInserir").style.display = btInserir;
    document.getElementById("btAlterar").style.display = btAlterar;
    document.getElementById("btExcluir").style.display = btExcluir;
    document.getElementById("btSalvar").style.display = btSalvar;
    document.getElementById("btCancelar").style.display = btSalvar;
    document.getElementById("inputIdHq").focus();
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
    let nomeDoArquivoDestino = "HQ.csv";
    let textoCSV = "";
    for (let i = 0; i < listaHQ.length; i++) {
        const linha = listaHQ[i];
        textoCSV = textoCSV + linha.idHq + ";" +
                   linha.tituloPrincipal + ";" +
                   linha.editora + ";" +
                   linha.numeroEdicao + ";" +
                   linha.notaConservacao + ";" +
                   linha.precoHq + "\n";
    }
    persistirEmLocalPermanente(nomeDoArquivoDestino, textoCSV);
}

function converterDeCSVparaListaObjeto(arquivo) {
    const leitor = new FileReader();
    leitor.onload = function (e) {
        const conteudo = e.target.result;
        const linhas = conteudo.split('\n');
        listaHQ = [];
        let contador = 0;

        for (let i = 0; i < linhas.length; i++) {
            const linha = linhas[i].trim();
            if (linha !== "") {
                const dados = linha.split(';');
                let novaHQ = new HQ(
                    parseInt(dados[0]),
                    dados[1],
                    dados[2],
                    parseInt(dados[3]),
                    parseFloat(dados[4]),
                    parseFloat(dados[5]),
                    contador
                );
                listaHQ[contador] = novaHQ;
                contador++;
            }
        }
        listar();
        mostrarAviso("Arquivo carregado com sucesso!");
    };
    leitor.readAsText(arquivo);
}