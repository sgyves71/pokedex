import { State } from './state.js';

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(/\s+/);
}

export async function startREPL(state: State): Promise<void> {  
    console.log("Welcome to the Pokedex!");
    state.readline.prompt();
    state.readline.on("line", async (input) => {
        // Clean input and seperate
        const inputParts = splitInput(input);
        
        const command = state.commandReg[inputParts.command];
        if(command !== undefined) {
            // Route command
            await state.commandReg[inputParts.command].callback(state, inputParts.arg);
        }
        if(inputParts.command === "") {
            state.readline.prompt();
            return;
        }
        state.readline.prompt();
    })
}

function splitInput(input: string): { command: string, arg: string } {
    let parts = input.split(" ");

    return {
        command: parts[0],
        arg: parts.slice(1).join(" "),
    }
}