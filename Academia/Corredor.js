import Pessoa from "./Pessoa.js";

class Corredor extends Pessoa {
  constructor(nome, cpf, dt_nasc, distancia_corrido) {
    super(nome, cpf, dt_nasc);
    this.distancia_corrido = distancia_corrido;
    this.modalidade = "Corrida";
  }

  correr() {
    console.log(`${this.nome} está correndo ${this.distancia_corrido} km!`);
  }
}

export default Corredor;
