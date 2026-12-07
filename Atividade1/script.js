const precoPokebols = 200;
const qtdPokebolas = 3;
const precoPocao = 300;
const qtdPocoes = 2;
const desconto = 50;

const subTotalPokebolas = precoPokebols * qtdPokebolas;
const subtotalPocoes = precoPocao * qtdPocoes;

const totalCompra = subTotalPokebolas + subtotalPocoes - desconto;

const valorParcela = totalCompra / 3;

console.log(`Pokébolas: ${subTotalPokebolas}`);
console.log(`Poções: ${subtotalPocoes}`);
console.log(`Desconto: ${desconto}`);
console.log(`Total da compra: ${totalCompra}`);
console.log(`Valor da parcela: ${valorParcela.toFixed(2)}`);
