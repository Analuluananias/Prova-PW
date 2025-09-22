import Corredor from "./Corredor.js";
import Nadador from "./Nadador.js";
import Pessoa from "./Pessoa.js";

// Criando objetos
const aluno = new Corredor("Ana", "123.456.789-00", "15/04/2000", 5);
aluno.matricula = "2025A01";

const prof = new Pessoa("Carlos", "987.654.321-00", "10/08/1980");
prof.cref = "CREF12345";
prof.especialidade = "Educação Física";

const func = new Pessoa("Mariana", "555.666.777-00", "20/01/1995");
func.registro = "FUNC2025";
func.funcao = "Recepcionista";

const corredor = new Corredor("João", "111.222.333-44", "12/12/1998", 10);
const nadador = new Nadador("Lucas", "444.555.666-77", "25/07/2002", 15);

// Saída formatada
console.log("=== DADOS ALUNO (Academia) ===");
console.log("Nome:", aluno.nome);
console.log("CPF:", aluno.cpf);
console.log("Data Nasc:", aluno.dt_nasc);
console.log("Matrícula:", aluno.matricula);
console.log("Modalidade:", aluno.modalidade);

console.log("\n=== DADOS PROFESSOR (Academia) ===");
console.log("Nome:", prof.nome);
console.log("CPF:", prof.cpf);
console.log("Data Nasc:", prof.dt_nasc);
console.log("CREF:", prof.cref);
console.log("Especialidade:", prof.especialidade);

console.log("\n=== DADOS FUNCIONÁRIO (Academia) ===");
console.log("Nome:", func.nome);
console.log("CPF:", func.cpf);
console.log("Data Nasc:", func.dt_nasc);
console.log("Registro:", func.registro);
console.log("Função:", func.funcao);

console.log("\n=== TESTE DE CORREDOR ===");
corredor.correr();

console.log("\n=== TESTE DE NADADOR ===");
nadador.nadar();
