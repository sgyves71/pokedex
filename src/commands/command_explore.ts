import { State } from "../state.js";

export async function commandExplore(state: State, locName: string): Promise<void> {
    console.log(`Exploring ${locName}...`);

    const location = await state.pokeapi.fetchLocation(locName);

    console.log("Found Pokemon:");
    location.pokemon_encounters.forEach(encounter => {        
        console.log(`- ${encounter.pokemon.name}`);
    })
}