import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {  PokemonListApi } from '../../interfaces';
import { MAX_POKEMON_BY_PAGE } from '../../const';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  
  private http = inject(HttpClient);
private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

getPokemonList(page = 1): Observable<PokemonListApi>{
  const _page = page <= 0 ? 0 : page-1;
  const offset = MAX_POKEMON_BY_PAGE * _page;
  return this.http.get<PokemonListApi>(`${this.apiUrl}?offset=${offset}&limit=${MAX_POKEMON_BY_PAGE}`)
};

getPokemon(id:number): Observable<any>{
  return this.http.get<any>(`${this.apiUrl}/${id}`);
}


}
