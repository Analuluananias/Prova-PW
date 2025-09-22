import Pessoa from "./Pessoa.js"

export default class Professor extends Pessoa {
  constructor(nome, cpf, dt_nasc, rf, disciplina) {
    super(nome, cpf, dt_nasc)
    this.rf = rf
    this.disciplina = disciplina
  }
}
