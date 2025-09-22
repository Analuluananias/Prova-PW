import Professor from "./Professor.js"
import Aluno from "./Aluno.js"
import Funcionario from "./Funcionario.js"

let prof = new Professor("Carlos", "123.456.789-00", "10/02/1980", 111, "Matemática")
let aluno = new Aluno("Ana", "987.654.321-00", "05/09/2005", 222, "Informática")
let func = new Funcionario("João", "555.444.333-22", "20/08/1990", 333, "Secretário")

console.log("=== DADOS PROFESSOR ===")
console.log("Nome:", prof.nome)
console.log("CPF:", prof.cpf)
console.log("Data Nasc:", prof.dt_nasc)
console.log("RF:", prof.rf)
console.log("Disciplina:", prof.disciplina)

console.log("\n=== DADOS ALUNO ===")
console.log("Nome:", aluno.nome)
console.log("CPF:", aluno.cpf)
console.log("Data Nasc:", aluno.dt_nasc)
console.log("RA:", aluno.ra)
console.log("Curso:", aluno.curso)

console.log("\n=== DADOS FUNCIONÁRIO ===")
console.log("Nome:", func.nome)
console.log("CPF:", func.cpf)
console.log("Data Nasc:", func.dt_nasc)
console.log("RGM:", func.rgm)
console.log("Cargo:", func.cargo)
