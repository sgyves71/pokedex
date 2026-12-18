import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapPrev } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "../state.js";
import { commandInspect } from "./command_inspect.js";



export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
        name: "help",
        description: "Displays a help message",
        callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Gets Next Pokemon Locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Gets Previous Pokemon Locations",
      callback: commandMapPrev,
    },
    explore: {
      name: "explore",
      description: "Used to explore areas",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Attempt to catch a Pokemon",
      callback: commandCatch,
    },
    pokedex: {
      name: "pokedex",
      description: "Shows pokemon in the pokedex",
      callback: commandPokedex,
    },
    inspect: {
      name: "inspect",
      description: "Shows stats on a pokemon",
      callback: commandInspect,
    }
  };
}