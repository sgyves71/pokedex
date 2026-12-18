import { State } from "../state.js";

export async function commandPokedex(state: State): Promise<void> {
    console.log(`Your Pokedex...`);
    
    if(state.pokedex)
    for(const [name] of Object.entries(state.pokedex)) {
        console.log(` - ${name}`)
    }
}