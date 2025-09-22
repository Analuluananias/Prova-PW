import Animal from "./Animal.js"

export default class Elefante extends Animal {
    constructor(nome, idade, tamanhoTromba) {
        super(nome, "Elefante", idade)
        this.tamanhoTromba = tamanhoTromba
    }

    trombar() {
        console.log(this.nome + " está trombeteando")
    }
}
