const validarSenha = (usuario, senha, confirmacao) => {
    const erros = [];

    if (senha.length < 8) {
        erros.push("A senha precisa ter pelo menos 8 caracteres.");
    }

    if (senha === usuario) {
        erros.push("A senha não pode ser igual ao usuário.");
    }

    if (senha !== confirmacao) {
        erros.push("A confirmação não confere.");
    }
    if (senha === "12345678") {
        erros.push("A senha não pode ser 12345678.");
    }

    return erros;
};

const mostrar = (erros) => {
    console.log(
        erros.length === 0
            ? "Cadastro aprovado!"
            : erros.join("\n")
    );
};

mostrar(validarSenha("luke", "luke", "luk"));

console.log("---");

mostrar(validarSenha("leia", "alderaan42", "alderaan42"));