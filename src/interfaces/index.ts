export interface PokemonListItem{
    name: string;
    url: string;
}

export interface PokemonList {
    count: number;
    next: null|string;
    previous: null|string;
    results: PokemonFavorite[];
};

export interface PokemonListApi {
    count: number;
    next: null|string;
    previous: null|string;
    results: PokemonListItem[];
};

interface PokemonStat{
    base: number;
    name: string;
}

interface PokemonAbility{
    name: string;
    isHidden: boolean;
}

export interface Pokemon{
    id: number;
    name: string;
    stats: PokemonStat[];
    weight: number;
    height: number;
    type1: string;
    type2: string|null;
    imageUrl: string;
    abilities: PokemonAbility[];


};

export interface PokemonFavorite{
    id: number;
    name: string;
    alias?: string;
    image: string;
    createdAt?: Date;
}