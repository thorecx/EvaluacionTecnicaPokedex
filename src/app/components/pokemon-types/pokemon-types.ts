import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pokemon-types',
  imports: [],
  templateUrl: './pokemon-types.html',
  styleUrl: './pokemon-types.css',
})
export class PokemonTypes {

  @Input() type1!: string; 
  @Input() type2!: string|null; 

  // COLOR MAP OF POKEMON TYPES
  typeColors: Record<string, string> = {
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D02C',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F95587',
    bug: '#A6B91A',
    rock: '#B6A136',
    ghost: '#735797',
    dragon: '#6F35FC',
    dark: '#705746',
    steel: '#B7B7CE',
    fairy: '#D685AD'
  };

  // Get color by type
  getColor(type: string | undefined): string {
    if (!type) return '#777'; 
    return this.typeColors[type.toLowerCase()] || '#777';
  }

  // Convert to UPPERCASE
  formatType(type: string | undefined): string {
    return type ? type.toUpperCase() : '';
  }
}
