export class Automovel {

    #marca
    #modelo
    #ano
    
    constructor(marca,modelo,ano) {
        this.#marca = marca
        this.#modelo = modelo
        this.#ano = ano
    }    
    
    getMarca() {
        return this.#marca
    }

    setMarca() {
        this.#marca = marca
    }

    getModelo() {
        return this.#modelo
    }

    setModelo() {
        this.#modelo = modelo
    }

    getAno() {
        return this.#ano
    }

    setAno() {
        this.#ano = ano
    }
}