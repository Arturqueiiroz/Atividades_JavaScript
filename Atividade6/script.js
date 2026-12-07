const poderes = [500, 3000, 9000, 9001, 150000];

const classificar = (poder) => {
    if (poder < 1000) {
        return "Terráqueo comum";
    } else if (poder <= 9000) {
        return "Guerreiro";
    } else {
        return "Mais de 9000!";
    }
};

for (let i = 0; i < poderes.length; i++) {
    const poderAtual = poderes[i];

    const classificacao = classificar(poderAtual);

    const alerta = poderAtual > 9000 ? "ALERTA" : "Sem perigo";

    console.log(`Poder ${poderAtual}: ${classificacao} | ${alerta}`);
}