import { Injectable } from '@angular/core';
import { PokemonFavorite } from '../../interfaces';

@Injectable({
  providedIn: 'root',
})
export class SessionStorageService {

 pokemonStorageName = 'pokemonFavoritesStorage';

 getPokemonStorage(): PokemonFavorite[] {
   const rawPokemonStorage = sessionStorage.getItem(this.pokemonStorageName);
 
   if (!rawPokemonStorage) return [];
 
   const pokemonStorage: PokemonFavorite[] = JSON.parse(rawPokemonStorage);
   return pokemonStorage;
 };

setPokemonStorage(pokemonStorage: PokemonFavorite[])  {
   const stringPokemonStorage = JSON.stringify(pokemonStorage);
   sessionStorage.setItem(this.pokemonStorageName, stringPokemonStorage);
 };


   savePokemonFavorite(pokemon:PokemonFavorite){
   
   
    const pokemonFavorites = this.getPokemonStorage();
    const pokemonFavorite = pokemonFavorites.find(poke => poke.id === pokemon.id);
    if(pokemonFavorite){
      pokemonFavorite.alias = pokemon.alias;
    };

    if(pokemonFavorites.length >= 10 && !pokemonFavorite){
      alert("Number of favorite Pokémon reached, if you want to select another please deselect one of the already selected ones.");
      return;
    }


if(!pokemonFavorite)
    pokemonFavorites.push({ 
      id: pokemon.id,
      name: pokemon.name,
      image: pokemon.image,
      alias: pokemon.alias??'',
      createdAt: new Date(),
    });
    this.setPokemonStorage(pokemonFavorites);

    console.log("pokemonFavorites", pokemonFavorites);
  };

  deletePokemonFavorite(pokemon:PokemonFavorite){
     const pokemonFavorites = this.getPokemonStorage();
     this.setPokemonStorage(pokemonFavorites.filter(poke => poke.id != pokemon.id));
  }
  
}
