console.log('Funciona al 100');
//funcion para mostrar aleatoriamente los pokemones
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

//la llamamos aqui para que al cargar el dom muestre del 1 al 152
document.addEventListener("DOMContentLoaded", () => {
    const ramdom = getRandomInt(1, 152)
    fetchDatos(ramdom)
})

//el endpoint se consulta o por el id o nombre https://pokeapi.co/api/v2/berry/{id or name}/

const fetchDatos = async (id) => {
    try {
        //console.log(id);
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        //console.log(respuesta);
        const data = await respuesta.json();
        console.log(data);
        //ahora construimos el pokemon el objeto
        const pokemon = {
            img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`,
            imgJuego: data.sprites.front_default,
            imgCvg: data.sprites.other.dream_world.front_default,
            nombre: data.name,
            experiencia: data.base_experience,
            hp: data.stats[0].base_stat,
            ataque: data.stats[1].base_stat,
            defensa: data.stats[2].base_stat,
            especial: data.stats[3].base_stat,
        };
        pintarCard(pokemon);
    }
    
    catch (error){
        console.log(error);
    }
};

    const pintarCard = pokemon => {
    const flex = document.querySelector('.flex')
    const template = document.getElementById('card').content
    const clone = template.cloneNode(true)
    const fragment = document.createDocumentFragment()

    clone.querySelector('.card-body-img').setAttribute('src', pokemon.imgCvg)
    // clone.querySelector('.card-body-img').setAttribute('src', pokemon.imgJuego)
    clone.querySelector('.card-body-title').innerHTML = `${pokemon.nombre} <span>${pokemon.hp}hp</span>`
    clone.querySelector('.card-body-text').textContent = pokemon.experiencia + ' exp'
    clone.querySelectorAll('.card-footer-social h3')[0].textContent = pokemon.ataque + 'K'
    clone.querySelectorAll('.card-footer-social h3')[1].textContent = pokemon.especial + 'K'
    clone.querySelectorAll('.card-footer-social h3')[2].textContent = pokemon.defensa + 'K'

    fragment.appendChild(clone)
    flex.appendChild(fragment)
   };