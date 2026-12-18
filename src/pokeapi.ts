import type { Location, ShallowLocations } from "./Models/Location.js";
import type { Pokemon } from "./Models/Pokemon.js";
import { PokeCache } from "./pokecache.js";

export type * from "./Models/Location.js";
export type * from "./Models/Pokemon.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #pokeCache: PokeCache;

  constructor(cacheInterval: number) {
    this.#pokeCache = new PokeCache(cacheInterval);
  }

  async #fetchCached<T>(url: string): Promise<T> {
    const entry = this.#pokeCache.get(url);
    if (entry !== undefined) {
      return entry.val as T;
    }

    const response = await fetch(url);
    const val = await response.json() as T;
    this.#pokeCache.add(url, { createdAt: Date.now(), val });
    return val;
  }

  async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    return this.#fetchCached<ShallowLocations>(url);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    try {
      const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
      return await this.#fetchCached<Location>(url);
    } catch {
      console.log("Area not found");
      throw Error("Not gonna happen");
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    return this.#fetchCached<Pokemon>(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);
  }

  async CloseCache() {
    this.#pokeCache.stopReapLoop();
  }
}
