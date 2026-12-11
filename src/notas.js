// Array de objetos
const alunosNotas = [
    { nome: "Ana", nota: 6 },
    { nome: "Gabriel", nota: 3 },
    { nome: "Vivian", nota: 7 },
    { nome: "Pedro", nota: 8 },
    { nome: "Beatriz", nota: 5 }
];

const criancasMaternal = [
    { nome: "Livia", nota: 3 },
    { nome: "Luana", nota: 6 }
];

//Opção 1: Função tradicional com for
// function alunosAprovados(lista) {
//     const aprovados = [];

//     for (let i = 0; i < lista.length; i++) {
//         if (lista[i].nota >= 6) {
//             aprovados.push(lista[i]);
//         }
//     }
//     return aprovados;
// } 

// Opção 2: Arrow function com filter
const alunosAprovados = (lista) => {
    return lista.filter(lista => lista.nota >= 6);
}

// Execução
console.log(alunosAprovados(alunosNotas));
console.log(alunosAprovados(criancasMaternal));