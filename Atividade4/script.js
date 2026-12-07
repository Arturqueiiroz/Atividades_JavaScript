const totalMoedas = 250;

let vidasGanhos = 0;

for (let moeda = 1; moeda <= totalMoedas; moeda++) {
    if (moeda % 100 === 0) {
        vidasGanhos++;

        console.log(`Moeda ${moeda}: +1 vida!`);
    }
}

console.log(`Total de vidas ganhas: ${vidasGanhos}`);

const totalVidas = Math.floor(totalMoedas / 100);

console.log(`Vidas calculadas: ${totalVidas}`);