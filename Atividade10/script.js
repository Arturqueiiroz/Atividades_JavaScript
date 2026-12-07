const texto = "Woody é um boneco de pano, xerife e líder do quarto de Andy.";

const resumir = (texto, limite) => {
    if (texto.length <= limite) {
        return texto;
    }
    return texto.slice(0, limite).trim() + "...";
};

console.log(resumir(texto, 20));
console.log(resumir(texto, 100));