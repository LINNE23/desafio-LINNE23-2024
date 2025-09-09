// Instalar prompt-sync antes de rodar: 
// npm install prompt-sync

const prompt = require("prompt-sync")();

// Lista de animais 
const listaAnimais = [
    { especie: "LEAO", tamanho: 3, biomas: ["SAVANA", ""], carnivoro: 1 },
    { especie: "LEOPARDO", tamanho: 2, biomas: ["SAVANA", ""], carnivoro: 1 },
    { especie: "CROCODILO", tamanho: 3, biomas: ["RIO", ""], carnivoro: 1 },
    { especie: "MACACO", tamanho: 1, biomas: ["SAVANA", "FLORESTA"], carnivoro: 0 },
    { especie: "GAZELA", tamanho: 2, biomas: ["SAVANA", ""], carnivoro: 0 },
    { especie: "HIPOPOTAMO", tamanho: 4, biomas: ["SAVANA", "RIO"], carnivoro: 0 }
];

// Lista de recintos
const recintos = [
    {
        numero: 1,
        biomas: ["SAVANA", ""],
        total: 10,
        animais: [{ especie: "MACACO", qtd: 3, tamanho: 1 }],
        qtdAnimais: 1
    },
    {
        numero: 2,
        biomas: ["FLORESTA", ""],
        total: 5,
        animais: [],
        qtdAnimais: 0
    },
    {
        numero: 3,
        biomas: ["SAVANA", "RIO"],
        total: 7,
        animais: [{ especie: "GAZELA", qtd: 1, tamanho: 2 }],
        qtdAnimais: 1
    },
    {
        numero: 4,
        biomas: ["RIO", ""],
        total: 8,
        animais: [],
        qtdAnimais: 0
    },
    {
        numero: 5,
        biomas: ["SAVANA", "FLORESTA"],
        total: 9,
        animais: [{ especie: "LEAO", qtd: 1, tamanho: 3 }],
        qtdAnimais: 1
    }
];

// Função para buscar informações do animal
function buscarAnimalInfo(especie) {
    for (let i = 0; i < listaAnimais.length; i++) {
        if (listaAnimais[i].especie === especie) {
            return listaAnimais[i];
        }
    }
    return null;
}

// Função para mostrar recintos viáveis
function mostrarRecintosViaveis(especie, qtd) {
    const info = buscarAnimalInfo(especie);

    if (!info) {
        console.log("Animal inválido!");
        return;
    }

    console.log(`\nRecintos viáveis para ${qtd} ${especie}(s):`);

    for (let i = 0; i < recintos.length; i++) {
        const r = recintos[i];

        // Verifica bioma compatível
        let biomaOk = false;
        for (let b = 0; b < 2; b++) {
            if (!info.biomas[b]) continue;
            for (let rb = 0; rb < 2; rb++) {
                if (!r.biomas[rb]) continue;
                if (info.biomas[b] === r.biomas[rb]) {
                    biomaOk = true;
                }
            }
        }
        if (!biomaOk) continue;

        let output = `Recinto ${r.numero} (${r.biomas[0]}`;
        if (r.biomas[1]) output += ` e ${r.biomas[1]}`;
        output += `), total ${r.total}`;
        console.log(output);
    }
}

// Função principal main 
function main() {
    let especie = prompt("Digite o animal: ").toUpperCase();
    let qtd = parseInt(prompt("Digite a quantidade: "), 10);

    mostrarRecintosViaveis(especie, qtd);
}

// Executa
main();
