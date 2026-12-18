import { State } from "../state.js";

async function showMapPage(state: State, pageURL: string | null): Promise<void> {
  const locations = await state.pokeapi.fetchLocations(pageURL);
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
}

export async function commandMap(state: State): Promise<void> {
  return showMapPage(state, state.nextLocationsURL);
}

export async function commandMapPrev(state: State): Promise<void> {
  if (state.prevLocationsURL == null) {
    console.log("You're on the first page.");
    return;
  }

  return showMapPage(state, state.prevLocationsURL);
}
