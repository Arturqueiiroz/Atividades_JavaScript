const idade = 10;
const temEquipe = true;

if (idade < 12) {
    console.log(`Muito novo! Volte em ${12 - idade} ano(s).`);
} else if (idade > 17) {
    console.log(`Fora da faixa de idade!`);
} else if (!temEquipe) {
    console.log(`Você precisa de uma equipe de 3 ninjas.`);
} else {
    console.log(`Incrição aprovada!`);
}