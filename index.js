const prompt = require("prompt-sync")();

let jogadores = [];

// Função que define o nível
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
    let nome = prompt("Digite o nome: ");
    let vitorias = Number(prompt("Digite as vitórias: "));
    let derrotas = Number(prompt("Digite as derrotas: "));

    if (
        nome.trim() === "" ||
        isNaN(vitorias) ||
        isNaN(derrotas) ||
        vitorias < 0 ||
        derrotas < 0
    ) {
        console.log("Dados inválidos.\n");
        return;
    }

    jogadores.push({ nome, vitorias, derrotas });
    console.log("Jogador cadastrado com sucesso.\n");
}

// Listar jogadores
function listarJogadores() {
    if (jogadores.length === 0) {
        console.log("Nenhum jogador cadastrado.\n");
        return;
    }

    for (let i = 0; i < jogadores.length; i++) {
        console.log(
            `${i + 1} - ${jogadores[i].nome} | Vitórias: ${jogadores[i].vitorias} | Derrotas: ${jogadores[i].derrotas}`
        );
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
        const jogador = jogadores[i];
        const saldo = jogador.vitorias - jogador.derrotas;
        const nivel = definirNivel(jogador.vitorias);

        console.log(
            `O Herói ${jogador.nome} tem de saldo de ${saldo} está no nível de ${nivel}`
        );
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
                console.log("Opção inválida.\n");
        }
    }
}

// Início do programa
menu();
