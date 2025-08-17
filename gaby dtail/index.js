const content = document.getElementById('content');
let page = Number(window.location.hash.replace("#", ""));
let maxpage = 0;

async function getCharacters() {
  content.innerHTML = ""; // limpa antes de renderizar
  const response = await fetch(`https://rickandmortyapi.com/api/character${isNaN(page) ? '' : '?page=' + page}`);
  const data = await response.json();
  maxpage = data.info.pages;

  const lista = document.createElement('ul');
  let characters = '';
  data.results.forEach(element => {
    characters += `
      <li onclick="showDetail(${element.id})" style="cursor:pointer;">
        <p>${element.name}</p>
        <img src="${element.image}" alt="${element.name}"/>
      </li>`;
  });
  lista.innerHTML = characters;
  content.appendChild(lista);

  let paginate = "";
  if (!page || page === 1) {
    paginate = `<button id="next" onClick="next()">Próximo</button>`;
  }
  if (page > 1 && page < maxpage) {
    paginate = `<button id="prev" onClick="prev()">Anterior</button>
                <button id="next" onClick="next()">Próximo</button>`;
  }
  if (page >= maxpage) {
    paginate = `<button id="prev" onClick="prev()">Anterior</button>`;
  }
  document.getElementById('paginate').innerHTML = paginate;
}

async function showDetail(id) {
  content.innerHTML = ""; // limpa lista
  document.getElementById('paginate').innerHTML = ""; // remove paginação

  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const character = await response.json();

  const detail = `
    <h2>${character.name}</h2>
    <img src="${character.image}" alt="${character.name}"/>
    <p><strong>Status:</strong> ${character.status}</p>
    <p><strong>Espécie:</strong> ${character.species}</p>
    <p><strong>Gênero:</strong> ${character.gender}</p>
    <p><strong>Origem:</strong> ${character.origin.name}</p>
    <button onclick="getCharacters()">Voltar</button>
  `;
  content.innerHTML = detail;
}

function next() {
  const newPage = page === 0 ? 2 : page + 1;
  window.location.hash = "#" + newPage;
  window.location.reload();
}

function prev() {
  const newPage = page === 0 ? 2 : page - 1;
  window.location.hash = "#" + newPage;
  window.location.reload();
}

getCharacters();
