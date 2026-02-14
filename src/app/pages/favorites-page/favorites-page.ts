import { Component, inject, signal } from '@angular/core';
import { PokemonPreviewCard } from '../../components/pokemon-preview-card/pokemon-preview-card';
import { SessionStorageService } from '../../services/session-storage-service';
import { PokemonFavorite } from '../../../interfaces';
import * as bootstrap from 'bootstrap';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-favorites-page',
  imports: [PokemonPreviewCard, FormsModule],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.css',
})
export class FavoritesPage {

private storageService = inject(SessionStorageService);

   pokemonFavorites = this.storageService.getPokemonStorage();
   pokemonFavorite = signal<PokemonFavorite>({
    id: 0,
    image: '',
    name: '',
   });
   alias = "";
   validationMsg = signal("");
modal!: bootstrap.Modal;

ngAfterViewInit(): void {
    const element = document.getElementById('nicknameModal');
    this.modal = new bootstrap.Modal(element!);
}


saveAlias(){
if(this.alias.length < 3)
{
this.validationMsg.set("The Nickname must have a minimum of 3 characters.");
console.log("WAKA", this.validationMsg());
  return;
}
else if(this.pokemonFavorites.some(poke => poke.alias?.toLowerCase() === this.alias.toLowerCase()))
{
  this.validationMsg.set("You have a pokemon with this nickname, try other nickname.");
  return;
}

this.pokemonFavorite.update(oldPoke => ({...oldPoke, alias: this.alias}));
this.storageService.savePokemonFavorite(this.pokemonFavorite());
this.reloadPokemonFavorites();
this.modal.hide();
}

openModal(id: number){
this.validationMsg.set('');
  const pokemon = this.pokemonFavorites.find(poke => poke.id === id);
  if(!pokemon) return;
  this.pokemonFavorite.set(pokemon);
  this.alias = pokemon.alias??'';

  this.modal.show();
}

   reloadPokemonFavorites(){
    this.pokemonFavorites = this.storageService.getPokemonStorage();
   };

     changeFavoriteStatus( pokemon: PokemonFavorite){
if(this.pokemonFavorites.some(poke => poke.id == pokemon.id))
  this.storageService.deletePokemonFavorite(pokemon);
else
  this.storageService.savePokemonFavorite(pokemon);
this.reloadPokemonFavorites();
  }

}
