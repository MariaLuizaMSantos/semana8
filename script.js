
const catalogo = [
    { id: 1, titulo: "As Branquelas", tipo: "filme", ano: 2004, generos: ["comedia"], nota: 9.0, assistido: true },
    { id: 2, titulo: "Cidade de Deus", tipo: "filme", ano: 2002, generos: ["drama", "crime"], nota: 8.5, assistido: true },
    { id: 3, titulo: "Game of Thrones", tipo: "serie", ano: 2011, generos: ["drama"], nota: 9.2, assistido: false },
    { id: 4, titulo: "Chernobyl: O filme", tipo: "filme", ano: 2021, generos: ["ação", "drama"], nota: 9.0, assistido: true },
    { id: 5, titulo: "O impossivel", tipo: "filme", ano: 2012, generos: ["drama"], nota: 8.0, assistido: false },
    { id: 6, titulo: "La Casa de Papel", tipo: "serie", ano: 2017, generos: ["drama"], nota: 8.9, assistido: true }
];

console.log("Estrutura do catálogo:", catalogo);

console.log("Título do primeiro item:", catalogo[0].titulo);
console.log("Ano do último item:", catalogo[catalogo.length - 1].ano);

const item3 = catalogo[2];
if (item3.generos[1]) {
    console.log("Segundo gênero do terceiro item:", item3.generos[1]);
} else {
    console.log("O terceiro item possui apenas um gênero.");
}

console.log("--- Listagem ---");
catalogo.forEach(item => console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`));

const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log("Títulos em maiúsculo:", titulosEmCaixaAlta);

const naoAssistidos = catalogo.filter(item => !item.assistido);
console.log(`Quantidade de não assistidos: ${naoAssistidos.length}`);

const notaAlta = catalogo.find(item => item.nota >= 9);
if (notaAlta) {
    console.log(`Destaque: ${notaAlta.titulo} com nota ${notaAlta.nota}`);
} else {
    console.log("Nenhum item com nota >= 9 encontrado.");
}

const somaNotas = catalogo.reduce((acc, item) => acc + item.nota, 0);
const mediaGeral = (somaNotas / catalogo.length).toFixed(2);

const assistidos = catalogo.filter(item => item.assistido);
const somaNotasAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0);
const mediaAssistidos = (somaNotasAssistidos / assistidos.length).toFixed(2);

console.log(`Média geral: ${mediaGeral} | Média assistidos: ${mediaAssistidos}`);

console.log("Existe item antes de 2000?", catalogo.some(item => item.ano < 2000));
console.log("Todos possuem pelo menos 1 gênero?", catalogo.every(item => item.generos.length > 0));

const output = document.getElementById("output");
const filmes = catalogo.filter(i => i.tipo === "filme").length;
const series = catalogo.filter(i => i.tipo === "serie").length;
  
const ranking = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);

output.innerHTML = `
    <p>Total de itens: ${catalogo.length}</p>
    <p>Filmes: ${filmes} | Séries: ${series}</p>
    <p>Não assistidos: ${naoAssistidos.length}</p>
    <p>Média geral: ${mediaGeral}</p>
    <h3>Top 3 Notas:</h3>
    <ul>
        ${ranking.map(i => `<li>${i.titulo} - ${i.nota}</li>`).join('')}
    </ul>
`;