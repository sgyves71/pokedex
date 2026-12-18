import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands/clicommands.js";
import { PokeAPI } from "./pokeapi.js";
import type { Pokemon } from "./Models/Pokemon.js";

export type State = {
    readline: Interface;
    commandReg: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL : string | null;
    pokedex: Record<string, Pokemon>;
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
    return { readline: createInterface({
        input: stdin,
        output: stdout,
        prompt: "",
    }),
        commandReg: getCommands(),
        nextLocationsURL: null,
        prevLocationsURL: null,
        pokeapi: new PokeAPI(300_000),
        pokedex: {}
    }
}