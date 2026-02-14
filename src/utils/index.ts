export const getPokemonIdByUrl = (url:string):number => {
const id = url.slice(33).replaceAll('/', '');
return +id;
};

export const getPokemonImageById = (id: number):string => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
