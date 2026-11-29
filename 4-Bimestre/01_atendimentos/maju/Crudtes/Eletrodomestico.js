class Eletrodomestico {
    constructor(id, tipo, marca, volts, consumo, posicaoNaLista) {
        this.id = id;
        this.tipo = tipo;
        this.marca = marca;
        this.volts = volts;
        this.consumo = consumo;
        this.posicaoNaLista = posicaoNaLista; //atributo para facilitar a alteração e exclusão 
    }
}