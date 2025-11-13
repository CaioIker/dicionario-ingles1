// Dados das palavras (4 páginas, 10 palavras cada)
const paginas = [
  [
    { palavra: "Hello", significado: "Olá", uso: "Usado para cumprimentar alguém." },
    { palavra: "Book", significado: "Livro", uso: "Objeto usado para leitura." },
    { palavra: "Car", significado: "Carro", uso: "Usado para transporte." },
    { palavra: "House", significado: "Casa", uso: "Lugar onde se vive." },
    { palavra: "Dog", significado: "Cachorro", uso: "Animal de estimação popular." },
    { palavra: "Cat", significado: "Gato", uso: "Outro animal de estimação comum." },
    { palavra: "Water", significado: "Água", uso: "Essencial para a vida." },
    { palavra: "Sun", significado: "Sol", uso: "Estrela que ilumina o dia." },
    { palavra: "Moon", significado: "Lua", uso: "Satélite natural da Terra." },
    { palavra: "School", significado: "Escola", uso: "Lugar de aprendizado." }
  ],
  [
    { palavra: "Friend", significado: "Amigo", uso: "Pessoa próxima de você." },
    { palavra: "Family", significado: "Família", uso: "Grupo de parentes." },
    { palavra: "Love", significado: "Amor", uso: "Sentimento de afeição." },
    { palavra: "Music", significado: "Música", uso: "Arte de combinar sons." },
    { palavra: "Food", significado: "Comida", uso: "Aquilo que comemos." },
    { palavra: "Drink", significado: "Bebida", uso: "Líquido para consumo." },
    { palavra: "Computer", significado: "Computador", uso: "Máquina usada para processar dados." },
    { palavra: "Phone", significado: "Telefone", uso: "Usado para comunicação." },
    { palavra: "Work", significado: "Trabalho", uso: "Atividade profissional." },
    { palavra: "Study", significado: "Estudar", uso: "Atividade de aprender." }
  ],
  [
    { palavra: "Run", significado: "Correr", uso: "Mover-se rapidamente com as pernas." },
    { palavra: "Walk", significado: "Andar", uso: "Mover-se a pé." },
    { palavra: "Eat", significado: "Comer", uso: "Consumir alimentos." },
    { palavra: "Sleep", significado: "Dormir", uso: "Descansar durante a noite." },
    { palavra: "Play", significado: "Brincar / Tocar", uso: "Realizar atividades recreativas ou musicais." },
    { palavra: "Talk", significado: "Conversar", uso: "Trocar palavras." },
    { palavra: "See", significado: "Ver", uso: "Usar os olhos para perceber algo." },
    { palavra: "Listen", significado: "Ouvir", uso: "Prestar atenção a sons." },
    { palavra: "Learn", significado: "Aprender", uso: "Adquirir conhecimento." },
    { palavra: "Teach", significado: "Ensinar", uso: "Transmitir conhecimento." }
  ],
  [
    { palavra: "Cold", significado: "Frio", uso: "Usado para descrever baixa temperatura." },
    { palavra: "Hot", significado: "Quente", uso: "Usado para descrever alta temperatura." },
    { palavra: "Big", significado: "Grande", uso: "De tamanho considerável." },
    { palavra: "Small", significado: "Pequeno", uso: "De tamanho reduzido." },
    { palavra: "Happy", significado: "Feliz", uso: "Sentimento de alegria." },
    { palavra: "Sad", significado: "Triste", uso: "Sentimento de infelicidade." },
    { palavra: "Fast", significado: "Rápido", uso: "Com muita velocidade." },
    { palavra: "Slow", significado: "Lento", uso: "Com pouca velocidade." },
    { palavra: "Beautiful", significado: "Bonito", uso: "Algo agradável aos olhos." },
    { palavra: "Strong", significado: "Forte", uso: "Com muita força." }
  ]
];

let paginaAtual = 0;

function mostrarDicionario() {
  const container = document.getElementById("conteudo-dicionario");
  const tabela = document.createElement("table");

  const cabecalho = `
    <tr>
      <th>Palavra</th>
      <th>Significado</th>
      <th>Quando é usada</th>
    </tr>
  `;

  const linhas = paginas[paginaAtual]
    .map(p => `<tr><td>${p.palavra}</td><td>${p.significado}</td><td>${p.uso}</td></tr>`)
    .join("");

  tabela.innerHTML = cabecalho + linhas;
  container.innerHTML = "";
  container.appendChild(tabela);

  document.getElementById("numero-pagina").textContent = `Página ${paginaAtual + 1} de ${paginas.length}`;
}

function proximaPagina() {
  if (paginaAtual < paginas.length - 1) {
    paginaAtual++;
    mostrarDicionario();
  }
}

function voltarPagina() {
  if (paginaAtual > 0) {
    paginaAtual--;
    mostrarDicionario();
  }
}

function mostrarPagina(id) {
  document.querySelectorAll(".pagina").forEach(sec => sec.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");

  if (id === "dicionario") {
    mostrarDicionario();
  }
}
