import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { PokemonFavorite, PokemonListItem } from '../../../interfaces';
import { SessionStorageService } from '../../services/session-storage-service';



@Component({
  selector: 'app-pokemon-preview-card',
  imports: [],
  templateUrl: './pokemon-preview-card.html',
  styleUrl: './pokemon-preview-card.css',
})
export class PokemonPreviewCard {

  @Input() pokemon!: PokemonFavorite;
  @Output() editNick = new EventEmitter<number>();
  @Output() getPokemon = new EventEmitter<number>();
  @Output() changeFavoriteStatus = new EventEmitter<PokemonFavorite>();
  
  private storageService = inject(SessionStorageService);

  showPokemon(){
    this.getPokemon.emit(this.pokemon.id);
  }

  handleEdit(){
    this.editNick.emit(this.pokemon.id);
  }

 get isFavorite():boolean{
    const pokemonFavorites = this.storageService.getPokemonStorage();
   return pokemonFavorites.some(pokemon => pokemon.id === this.pokemon.id);
  }

  handleFavoriteStatus(event:Event){
    event.preventDefault();
event.stopPropagation();
this.changeFavoriteStatus.emit(this.pokemon);
  }

  


  


}
