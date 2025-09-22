import Pessoa from "./Pessoa.js"

export default class Funcionario extends Pessoa {
  constructor(nome, cpf, dt_nasc, rgm, cargo) {
    super(nome, cpf, dt_nasc)
    this.rgm = rgm
    this.cargo = cargo
  }
}
