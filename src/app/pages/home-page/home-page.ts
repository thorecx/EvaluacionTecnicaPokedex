import { AfterViewInit, Component, computed, effect, inject, signal, } from '@angular/core';
import { PokemonPreviewCard } from '../../components/pokemon-preview-card/pokemon-preview-card';
import { ApiService } from '../../services/api-service';
import { Pokemon, PokemonFavorite, PokemonList } from '../../../interfaces';
import * as bootstrap from 'bootstrap';
import { PokemonTypes } from '../../components/pokemon-types/pokemon-types';
import { getPokemonIdByUrl, getPokemonImageById } from '../../../utils';
import { SessionStorageService } from '../../services/session-storage-service';
import { Pagination } from '../../components/pagination/pagination';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home-page',
  imports: [PokemonPreviewCard, PokemonTypes, Pagination],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements AfterViewInit {

private apiService = inject(ApiService);
private storageService = inject(SessionStorageService);

pokemonList = signal<PokemonList>({
   count: 0,
  next: null,
  previous: null,
  results: [],
});

modal!: bootstrap.Modal;

ngAfterViewInit(): void {
    const element = document.getElementById('pokemonModal');
    this.modal = new bootstrap.Modal(element!);
}

openModal(){
  this.modal.show();
}

   activatedRoute = inject(ActivatedRoute);

      queryParams = toSignal(
    this.activatedRoute.queryParamMap,
    {initialValue: this.activatedRoute.snapshot.queryParamMap}
   );

   queryPage = computed(() => Number(this.queryParams()?.get('page'))||1);

      constructor(){
    effect(() => {
      const page = this.queryPage();
      this.getPokemonList();
    })
   }

getPokemonList(){
  const page = Number(this.activatedRoute.snapshot.queryParamMap.get('page'));
  this.apiService.getPokemonList(page).subscribe(response => {
const newPokemonList:PokemonList = {
...response,
results: [],
};

for(const result of response.results)
  newPokemonList.results.push({
name: result.name,
id: getPokemonIdByUrl(result.url),
image: getPokemonImageById(getPokemonIdByUrl(result.url)),
});

this.pokemonList.set(newPokemonList);

console.log("list", this.pokemonList());
})
};



pokemon = signal<Pokemon>({
  id: 0,
  name: '',
  height: 0,
  type1: '',
  type2: '',
  imageUrl: '',
  weight: 0,
  stats: [],
  abilities: [],
});
getPokemon(id:number){

  

  this.apiService.getPokemon(id).subscribe(response => {

    // Fill pokemon data in short data to better and easy use;
   const newPokemon: Partial<Pokemon> = {};
    newPokemon.id = response.id;
    newPokemon.name = response.name.toUpperCase();
    // The pokemon height is in dm not m, so i convert to m
    newPokemon.height = response.height/10;
    // The pokemon height is in dm not m, so i convert to kg
    newPokemon.weight = response.weight/10;
    newPokemon.type1 = response.types[0].type.name;
    newPokemon.type2 = response.types[1]?.type?.name??null;
    newPokemon.imageUrl = response.sprites.other['official-artwork'].front_default;
newPokemon.stats = [];
newPokemon.abilities = [];
    // Fill Stats
if(response.stats.length)
    for(const stat of response.stats){
  newPokemon.stats.push({
    base: stat.base_stat,
    name: stat.stat.name
  });
    };
   
    // Fill Abilities
    if(response.abilities.length)
      for(const ability of response.abilities){
    newPokemon.abilities.push({
      name: ability.ability.name,
      isHidden: ability.is_hidden
    })
      }

        this.pokemon.update(oldPokemon => ({...oldPokemon, ...newPokemon}));
  })
  this.modal.show();
}

     changeFavoriteStatus( pokemon: PokemonFavorite){
      const pokemonFavorites = this.storageService.getPokemonStorage();
if(pokemonFavorites.some(poke => poke.id == pokemon.id))
  this.storageService.deletePokemonFavorite(pokemon);
else
  this.storageService.savePokemonFavorite(pokemon);
  }

  ngOnInit(){
this.getPokemonList();
  }

}
