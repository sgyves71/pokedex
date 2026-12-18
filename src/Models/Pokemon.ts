export type Pokemon = {
    id:                       number;
    name:                     string;
    base_experience:          number;
    height:                   number;
    is_default:               boolean;
    order:                    number;
    weight:                   number;
    abilities:                Ability[];
    past_abilities:           PastAbility[];
    forms:                    Species[];
    game_indices:             GameIndex[];
    held_items:               unknown[];
    location_area_encounters: string;
    moves:                    Move[];
    species:                  Species;
    sprites:                  Sprites;
    cries:                    Cries;
    stats:                    Stat[];
    past_stats:               PastStat[];
    types:                    Type[];
    past_types:               unknown[];
}

export type Ability = {
    is_hidden: boolean;
    slot:      number;
    ability:   Species | null;
}

export type Species = {
    name: string;
    url:  string;
}

export type Cries = {
    latest: string;
    legacy: string;
}

export type GameIndex = {
    game_index: number;
    version:    Species;
}

export type Move = {
    move:                  Species;
    version_group_details: VersionGroupDetail[];
}

export type VersionGroupDetail = {
    level_learned_at:  number;
    version_group:     Species;
    move_learn_method: Species;
    order:             number | null;
    enhancement_level: number | null;
}

export type PastAbility = {
    generation: Species;
    abilities:  Ability[];
}

export type PastStat = {
    generation: Species;
    stats:      Stat[];
}

export type Stat = {
    base_stat: number;
    effort:    number;
    stat:      Species;
}

export type GenerationViii = {
    "sword-shield":                    Sprites;
    "legends-arceus":                  Sprites;
    "brilliant-diamond-shining-pearl": Sprites;
}

export type GenerationVii = {
    icons:                           DreamWorld;
    "ultra-sun-ultra-moon":          Sprites;
    "lets-go-pikachu-lets-go-eevee": Sprites;
}

export type GenerationVi = {
    "x-y":                       Sprites;
    icons:                       DreamWorld;
    "omega-ruby-alpha-sapphire": Sprites;
}

export type GenerationV = {
    icons:         GenerationVIcons;
    "black-white": Sprites;
}

export type GenerationIx = {
    champions:        Sprites;
    "legends-za":     Sprites;
    "scarlet-violet": Sprites;
}

export type GenerationIv = {
    icons:                  AnimatedClass;
    platinum:               Sprites;
    "diamond-pearl":        Sprites;
    "heartgold-soulsilver": Sprites;
}

export type SpritesVersions = {
    "generation-i":    FluffyGenerationI;
    "generation-v":    GenerationV;
    "generation-ii":   FluffyGenerationIi;
    "generation-iv":   GenerationIv;
    "generation-ix":   GenerationIx;
    "generation-vi":   GenerationVi;
    "generation-iii":  GenerationIii;
    "generation-vii":  GenerationVii;
    "generation-viii": GenerationViii;
}

export type Other = {
    home:               HomeClass;
    showdown:           Sprites;
    dream_world:        DreamWorld;
    "official-artwork": OfficialArtwork;
}

export type Sprites = {
    other?:             Other;
    versions?:          SpritesVersions;
    back_shiny:         null | string;
    back_female:        null;
    front_shiny:        null | string;
    back_default:       null | string;
    front_female:       null;
    front_default:      null | string;
    back_shiny_female:  null;
    front_shiny_female: null;
    animated?:          SpritesAnimated;
    icons?:             HomeClass;
}

export type DreamWorld = {
    front_female:  null;
    front_default: string;
}

export type GenerationVIcons = {
    animated:      AnimatedClass;
    front_default: string;
}

export type AnimatedClass = {
    front_default: null | string;
}

export type FluffyGenerationI = {
    yellow:            RedBlue;
    "red-blue":        RedBlue;
    "red-green-japan": RedGreenJapan;
}

export type RedBlue = {
    back_gray:              string;
    front_gray:             string;
    back_default:           string;
    front_default:          string;
    back_transparent:       string;
    front_transparent:      string;
    back_transparent_gray:  string;
    front_transparent_gray: string;
    back_gbc?:              string;
    front_gbc?:             string;
}

export type RedGreenJapan = {
    back_gray:     string;
    front_gray:    string;
    back_default:  string;
    front_default: string;
}

export type FluffyGenerationIi = {
    gold:    Crystal;
    silver:  Crystal;
    crystal: Crystal;
}

export type Crystal = {
    animated?:               CrystalAnimated;
    back_shiny:              string;
    front_shiny:             string;
    back_default:            string;
    front_default:           string;
    back_transparent:        string;
    front_transparent:       string;
    back_shiny_transparent:  string;
    front_shiny_transparent: string;
}

export type CrystalAnimated = {
    front_shiny:   null | string;
    front_default: null | string;
}

export type GenerationIii = {
    icons:               AnimatedClass;
    emerald:             Emerald;
    "ruby-sapphire":     Emerald;
    "firered-leafgreen": Emerald;
}

export type Emerald = {
    animated?:     Emerald;
    back_shiny:    string;
    front_shiny:   string;
    back_default:  string;
    front_default: string;
}

export type HomeClass = {
    front_shiny?:        null | string;
    front_default:       null | string;
    front_female?:       null;
    front_shiny_female?: null;
}

export type OfficialArtwork = {
    versions:      OfficialArtworkVersions;
    front_shiny:   string;
    front_default: string;
}

export type OfficialArtworkVersions = {
    "generation-i":  PurpleGenerationI;
    "generation-ii": PurpleGenerationIi;
}

export type PurpleGenerationI = {
    "red-and-blue":  AnimatedClass;
    "red-and-green": AnimatedClass;
}

export type PurpleGenerationIi = {
    "gold-and-silver": AnimatedClass;
}

export type SpritesAnimated = {
    front_shiny:        string;
    front_female:       null;
    front_default:      string;
    front_shiny_female: null;
    back_shiny?:        string;
    back_female?:       null;
    back_default?:      string;
    back_shiny_female?: null;
}

export type Type = {
    slot: number;
    type: Species;
}
