const aplicarCupom = (preco, cupom) => {

    switch (cupom) {
        case "ELSA10":
            return preco * 0.90;

        case "OLAF20":
            return preco * 0.80;

        case "ANNA50":
            if (preco >= 100) {
                return preco * 0.50;
            }
            return preco;

        default:
            return preco;
    }
};

console.log(aplicarCupom(200, "ELSA10").toFixed(2));
console.log(aplicarCupom(200, "OLAF20").toFixed(2));
console.log(aplicarCupom(80, "ANNA50").toFixed(2));
console.log(aplicarCupom(200, "ANNA50").toFixed(2));
console.log(aplicarCupom(200, "XYZ").toFixed(2));