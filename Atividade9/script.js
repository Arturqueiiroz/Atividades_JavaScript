const personagens = [
    { nome: "Aang", elemento: "ar" },
    { nome: "Katara", elemento: "agua" },
    { nome: "Toph", elemento: "terra" },
    { nome: "Zuko", elemento: "fogo" },
    { nome: "Azula", elemento: "fogo" },
    { nome: "Bumi", elemento: "terra" },
    { nome: "Tenzin", elemento: "ar" }
];

const filtrarPorElemento = (lista, elemento) => {
    const resultado = [];

    for (let i = 0; i < lista.length; i++) {
        const personagem = lista[i];

        if (
            elemento.toLowerCase() === "todos" ||
            personagem.elemento.toLowerCase() === elemento.toLowerCase()
        ) {
            resultado.push(personagem.nome);
        }
    }

    return resultado;
};

const mostrar = (lista) => {
    console.log(
        lista.length === 0
            ? "Nenhum personagem encontrado."
            : lista.join(", ")
    );
};

mostrar(filtrarPorElemento(personagens, "fogo"));
mostrar(filtrarPorElemento(personagens, "agua"));
mostrar(filtrarPorElemento(personagens, "raio"));
mostrar(filtrarPorElemento(personagens, "todos"));