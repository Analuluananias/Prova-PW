import Pessoa from "./Pessoa.js"

export default class Aluno extends Pessoa {
  constructor(nome, cpf, dt_nasc, ra, curso) {
    super(nome, cpf, dt_nasc)
    this.ra = ra
    this.curso = curso
  }
}
