const grid = document.getElementById("grid-filmes");
const btnBusca = document.getElementById("btn-busca");
const inputBusca = document.getElementById("input-busca");
const btnFavoritos = document.getElementById("btn-favoritos");

const API_URL = "https://ghibliapi.vercel.app/films";
let filmes = [];

function renderizarFilmes(listaDeFilmes) {
  grid.innerHTML = ``;

  if (listaDeFilmes.length === 0) {
    grid.innerHTML = `<p class="text-center text-gray-400 col-span-full mt-10">Nenhum filme encontrado com este nome.</p>`;
    return;
  }

  listaDeFilmes.forEach((filme) => {
    grid.innerHTML += `
                <div class="bg-gray-800 rounded-lg overflow-hidden shadow-lg relative group movie-card">
                    <img src="${filme.image}" alt="${filme.title}" class="w-full h-72 object-cover">
                    <div class="p-4">
                        <h3 class="text-xl font-bold mb-2">${filme.title}</h3>
                        <p class="text-gray-400 text-sm mb-4 line-clamp-3">${filme.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-yellow-500 font-bold">⭐ ${filme.rt_score}/100</span>
                            <button onclick="adicionarFavorito('${filme.id}')" class="text-xl hover:scale-110 transition-transform">
                            🤍
                            </button>
                        </div>
                    </div>
                </div>`;
  });
}

btnBusca.addEventListener("click", () => {
  const termo = inputBusca.value.toLowerCase();

  const filmesFiltrados = filmes.filter((filme) => {
    return filme.title.toLowerCase().includes(termo);
  });

  renderizarFilmes(filmesFiltrados);
});

async function carregarFilmes() {
  try {
    const resposta = await fetch(API_URL);

    filmes = await resposta.json();

    console.log("Filmes carregados:", filmes);

    renderizarFilmes(filmes);
  } catch (erro) {
    console.error(`Erro: `, erro);
  }
}

function adicionarFavorito(id) {
  const filmeEscolhido = filmes.find((filme) => filme.id === id);
  const favoritosSalvos =
    JSON.parse(localStorage.getItem("meusFavoritos")) || [];
  const filmeJaExiste = favoritosSalvos.find((filme) => filme.id === id);
  if (!filmeJaExiste) {
    favoritosSalvos.push(filmeEscolhido);

    localStorage.setItem("meusFavoritos", JSON.stringify(favoritosSalvos));

    alert(`"${filmeEscolhido.title}" foi salvo nos favoritos! 🌟`);
  } else {
    alert("Você já favoritou este filme antes!");
  }
}

btnFavoritos.addEventListener("click", () => {
  const favoritosLista =
    JSON.parse(localStorage.getItem("meusFavoritos")) || [];
  renderizarFilmes(favoritosLista);
  document.getElementById("titulo-secao").textContent = "Meus Favoritos";
});

carregarFilmes();
