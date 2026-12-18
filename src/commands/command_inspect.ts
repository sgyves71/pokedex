import { State } from "../state.js";

export async function commandInspect(state: State, locName: string): Promise<void> {
    const pokemon = state.pokedex[locName];
    if(pokemon !== undefined) {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log(`Stats:`);
        pokemon.stats.forEach(stat => {
            console.log(` - ${stat.stat.name}: ${stat.base_stat}`);
        });
        console.log(`Types:`);
        pokemon.types.forEach(t => {
            console.log(` - ${t.type.name}`);
        });
    } else {
        console.log("You have not caught that pokemon yet");
    }
    
}