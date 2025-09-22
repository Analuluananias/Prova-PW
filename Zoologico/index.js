import Leao from "./Leao.js"
import Elefante from "./Elefante.js"

let leao1 = new Leao("Simba", 5, 30)
let leao2 = new Leao("Mufasa", 8, 40)
let elef1 = new Elefante("Dumbo", 10, 2)
let elef2 = new Elefante("Babar", 6, 1.5)

console.log("=== LEÃO 1 ===")
leao1.mostrarInfo()
console.log("Idade humana:", leao1.idadeHumana())
leao1.rugir()

console.log("\n=== LEÃO 2 ===")
leao2.mostrarInfo()
console.log("Idade humana:", leao2.idadeHumana())
leao2.rugir()

console.log("\n=== ELEFANTE 1 ===")
elef1.mostrarInfo()
console.log("Idade humana:", elef1.idadeHumana())
elef1.trombar()

console.log("\n=== ELEFANTE 2 ===")
elef2.mostrarInfo()
console.log("Idade humana:", elef2.idadeHumana())
elef2.trombar()
