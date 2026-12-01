const searchButton = document.getElementById('searchBtn');
const searchTextBox = document.getElementById('search');
const card = document.getElementById("pokemonCard");
const pokemonName = document.getElementById("pokemonName");
const message = document.getElementById("message");
const image = document.getElementById("pokemonImg");
const height = document.getElementById("pokemonHeight");
const weight = document.getElementById("pokemonWeight");
const type = document.getElementById("pokemonType");
const statsUl = document.getElementById("pokemonStats");

async function getPokemon(name) {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/"+name);
    if(!response.ok){
        throw new Error('Pokemon Not Found');
    }
    return await response.json();
}

searchButton.addEventListener("click", async (event) => {
  event.preventDefault();
  const searchName = searchTextBox.value.toLowerCase().trim();

  if (!searchName) {
    message.classList.add("error");
    message.textContent = "Please enter a name.";
    card.hidden = true;
    return;
  }
  message.classList.remove("error");
  message.textContent = "Loading...";
  card.hidden = true;

  try {
    const result = await getPokemon(searchName);
    pokemonName.textContent = result.name;
    height.textContent = result.height/10 + ' m';
    weight.textContent = result.weight/10 + ' kg';
    //type.textContent = result.types[0].type.name;
    type.textContent = result.types.map(t => t.type.name).join(", ");
    image.src = result.sprites.front_default;
    image.alt = result.name;
    //console.log(result.stats);
    statsUl.innerHTML = "";
    result.stats.forEach(item => {
      const li=document.createElement("li");
      li.textContent=`${item.stat.name.toUpperCase()}: ${item.base_stat}`;
      statsUl.appendChild(li);
    });
    card.hidden = false;
    message.textContent = "";
  } catch (error) {
    message.classList.add("error");
    message.textContent = error.message;
    card.hidden = true;
  }
});

searchTextBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchButton.click();
  }
});




