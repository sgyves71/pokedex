import { State } from "../state.js";

export async function commandCatch(state: State, locName: string): Promise<void> {
    console.log(`Throwing a Pokeball at ${locName}...`);

    const pokemon = await state.pokeapi.fetchPokemon(locName);

    //Generate number to figure out catch or not
    const baseXP = pokemon.base_experience;
    const catchChance = 100 / (100 + pokemon.base_experience);
    const roll = Math.random();

    if (roll < catchChance) {
        console.log(`${pokemon.name} was caught!`);
        state.pokedex[pokemon.name] = pokemon;

    } else {
        console.log(`${pokemon.name} escaped!`);
    }
}