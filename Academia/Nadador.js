import Pessoa from "./Pessoa.js";

class Nadador extends Pessoa {
  constructor(nome, cpf, dt_nasc, voltas_na_piscina) {
    super(nome, cpf, dt_nasc);
    this.voltas_na_piscina = voltas_na_piscina;
    this.modalidade = "Natação";
  }

  nadar() {
    console.log(`${this.nome} está nadando ${this.voltas_na_piscina} voltas na piscina!`);
  }
}

export default Nadador;
