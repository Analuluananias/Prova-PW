export default class Animal {
    constructor(nome, especie, idade) {
        this.nome = nome
        this.especie = especie
        this.idade = idade
    }

    mostrarInfo() {
        console.log("Nome:", this.nome, "| Espécie:", this.especie, "| Idade:", this.idade)
    }

    idadeHumana() {
        if (this.especie === "Leão") {
            return this.idade * 4
        } else if (this.especie === "Elefante") {
            return this.idade * 3
        } else {
            return this.idade
        }
    }
}
