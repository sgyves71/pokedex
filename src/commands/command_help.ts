import { State } from "../state.js";

export async function commandHelp(state: State): Promise<void> {
  console.log("Usage:\n")
  for (const value of Object.values(state.commandReg)) {
    console.log(`${value.name}: ${value.description}`);
  }
}