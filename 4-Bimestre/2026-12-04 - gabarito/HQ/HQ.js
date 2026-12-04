class HQ {
    constructor(idHq, tituloPrincipal, editora, numeroEdicao, notaConservacao, precoHq, posicaoNaLista) {
        this.idHq = idHq;
        this.tituloPrincipal = tituloPrincipal;
        this.editora = editora;
        this.numeroEdicao = numeroEdicao;
        this.notaConservacao = notaConservacao;
        this.precoHq = precoHq;

        this.posicaoNaLista = posicaoNaLista; // atributo para facilitar a alteração e exclusão
    }
}