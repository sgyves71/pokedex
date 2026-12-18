export type ShallowLocations = {
  count: number
  next: string | null
  previous: string | null
  results: {
    name: string
    url: string
  }[]
};

export type Location = {
    id:                     number;
    name:                   string;
    game_index:             number;
    encounter_method_rates: EncounterMethodRate[];
    location:               LocationClass;
    names:                  Name[];
    pokemon_encounters:     PokemonEncounter[];
}

export type EncounterMethodRate = {
    encounter_method: LocationClass;
    version_details:  EncounterMethodRateVersionDetail[];
}

export type LocationClass = {
    name: string;
    url:  string;
}

export type EncounterMethodRateVersionDetail = {
    rate:    number;
    version: LocationClass;
}

export type Name = {
    name:     string;
    language: LocationClass;
}

export type PokemonEncounter = {
    pokemon:         LocationClass;
    version_details: PokemonEncounterVersionDetail[];
}

export type PokemonEncounterVersionDetail = {
    version:           LocationClass;
    max_chance:        number;
    encounter_details: EncounterDetail[];
}

export type EncounterDetail = {
    min_level:        number;
    max_level:        number;
    chance:           number;
    method:           LocationClass;
    condition_values: unknown[];
    pokemon_details:  null;
}
