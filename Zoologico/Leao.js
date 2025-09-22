import Animal from "./Animal.js"

export default class Leao extends Animal {
    constructor(nome, idade, tamanhoJuba) {
        super(nome, "Leão", idade)
        this.tamanhoJuba = tamanhoJuba
    }

    rugir() {
        console.log(this.nome + " está rugindo")
    }
}
