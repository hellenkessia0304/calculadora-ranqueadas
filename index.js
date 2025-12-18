const prompt = require("prompt-sync")();

let jogadores = [];

// Define o nível do jogador
function definirNivel(vitorias) {
    if (vitorias < 10) return "Ferro";
    if (vitorias <= 20) return "Bronze";
    if (vitorias <= 50) return "Prata";
    if (vitorias <= 80) return "Ouro";
    if (vitorias <= 90) return "Diamante";
    if (vitorias <= 100) return "Lendário";
    return "Imortal";
}

// Cadastrar jogador
function cadastrarJogador() {
    const nome = prompt("Digite o nome: ");
    const vitorias = Number(prompt("Digite as vitórias: "));
    const derrotas = Number(prompt("Digite as derrotas: "));

    if (!nome || isNaN(vitorias) || isNaN(derrotas) || vitorias < 0 || derrotas < 0) {
        console.log("Dados inválidos.\n");
        return;
    }

    jogadores.push({ nome, vitorias, derrotas });
    console.log(`Jogador ${nome} cadastrado com sucesso.\n`);
}

// Listar jogadores
function listarJogadores() {
    if (jogadores.length === 0) {
        console.log("Nenhum jogador cadastrado.\n");
        return;
    }

    for (let i = 0; i < jogadores.length; i++) {
        const j = jogadores[i];
        console.log(`${i + 1} - ${j.nome} | Vitórias: ${j.vitorias} | Derrotas: ${j.derrotas}`);
    }
    console.log();
}

// Calcular ranking
function calcularRanking() {
    if (jogadores.length === 0) {
        console.log("Nenhum jogador cadastrado.\n");
        return;
    }

    for (let i = 0; i < jogadores.length; i++) {
        const j = jogadores[i];
        const saldo = j.vitorias - j.derrotas;
        const nivel = definirNivel(j.vitorias);

        console.log(`O Herói ${j.nome} tem saldo de ${saldo} e está no nível ${nivel}`);
    }
    console.log();
}

// Menu principal
function menu() {
    let opcao = "";

    while (opcao !== "4") {
        console.log("1 - Cadastrar jogador");
        console.log("2 - Listar jogadores");
        console.log("3 - Calcular ranking");
        console.log("4 - Sair");

        opcao = prompt("Escolha uma opção: ");

        switch (opcao) {
            case "1":
                cadastrarJogador();
                break;
            case "2":
                listarJogadores();
                break;
            case "3":
                calcularRanking();
                break;
            case "4":
                console.log("Encerrando o programa.");
                break;
            default:
                console.log("Opção inválida.");
        }

        prompt("Pressione ENTER para continuar...");
    }
}

// Inicia o programa
menu();
