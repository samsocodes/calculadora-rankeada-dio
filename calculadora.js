function calcularRank(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas;
    let nivel;
    
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    } else {
        nivel = "Ferro";
    }
    
    return { saldoVitorias, nivel };
}

function exibirRank(vitorias, derrotas) {
    const resultado = calcularRank(vitorias, derrotas);
    console.log(`O Herói tem um saldo de ${resultado.saldoVitorias} e está no nível de ${resultado.nivel}`);
}

function testarVariosCasos() {
    const casosTeste = [
        { vitorias: 5, derrotas: 3 },
        { vitorias: 15, derrotas: 5 },
        { vitorias: 30, derrotas: 10 },
        { vitorias: 70, derrotas: 25 },
        { vitorias: 85, derrotas: 30 },
        { vitorias: 95, derrotas: 35 },
        { vitorias: 120, derrotas: 40 }
    ];
    
    console.log("=== TESTANDO VÁRIOS CASOS ===");
    
    for (let i = 0; i < casosTeste.length; i++) {
        const caso = casosTeste[i];
        const resultado = calcularRank(caso.vitorias, caso.derrotas);
        console.log(`Caso ${i + 1}: Vitórias=${caso.vitorias}, Derrotas=${caso.derrotas}`);
        console.log(`O Herói tem um saldo de ${resultado.saldoVitorias} e está no nível de ${resultado.nivel}`);
        console.log("---");
    }
}

console.log("=== CALCULADORA DE PARTIDAS RANKEADAS ===\n");

exibirRank(75, 20);
console.log("\n");

testarVariosCasos();
