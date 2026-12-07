const totalItens = 95;
const itensPorPagina = 10;
const paginaAtual = 10;

const totalPaginas = Math.ceil(totalItens / itensPorPagina);

const primeiroItem = (paginaAtual - 1) * itensPorPagina + 1;

const ultimoItem = Math.min(paginaAtual * itensPorPagina, totalItens);

console.log(`Página ${paginaAtual} de ${totalPaginas} | Mostrando itens ${primeiroItem} a ${ultimoItem} de ${totalItens}`);