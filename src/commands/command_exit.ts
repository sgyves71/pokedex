import { State } from "../state.js";

export async function commandExit(state: State): Promise<void> {
  console.log("Closing the Pokedex... Goodbye!");
  state.pokeapi.CloseCache();
  state.readline.close();
  process.exit(0);
}