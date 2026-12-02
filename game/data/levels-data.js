// Campaign: 12 levels in 3 groves. Every route is a guaranteed solution
// and is verified operation-by-operation by the automated tests.
export const GROVES = [
  { id: "seedling", name: "Seedling Grove", tagline: "First grafts, gentle buds" },
  { id: "blossom", name: "Blossom Grove", tagline: "Thorn letters appear" },
  { id: "harvest", name: "Harvest Grove", tagline: "Long words, tight budgets" }
];

export const LEVELS = [
  { id: 1, grove: 0, name: "First Sprout", seed: "CAT", target: "BATS", par: 2, budget: 4, thorn: null,
    route: ["CAT", "BAT", "BATS"], tip: "Swap one letter, then grow an S." },
  { id: 2, grove: 0, name: "Sun Ladder", seed: "SUN", target: "RING", par: 3, budget: 5, thorn: null,
    route: ["SUN", "RUN", "RUNG", "RING"], tip: "Run first, then climb the rung." },
  { id: 3, grove: 0, name: "Leaf Deal", seed: "LEAF", target: "DEALS", par: 3, budget: 5, thorn: null,
    route: ["LEAF", "DEAF", "DEAL", "DEALS"], tip: "Two swaps and a plural." },
  { id: 4, grove: 0, name: "Free Trees", seed: "TREE", target: "FREES", par: 2, budget: 4, thorn: null,
    route: ["TREE", "FREE", "FREES"], tip: "Set the trees free." },
  { id: 5, grove: 1, name: "Plant a Place", seed: "PLANT", target: "PLACES", par: 3, budget: 5, thorn: "Z",
    route: ["PLANT", "PLANE", "PLACE", "PLACES"], tip: "Mind the thorn letter Z." },
  { id: 6, grove: 1, name: "Pine Wine", seed: "WIND", target: "PINES", par: 3, budget: 5, thorn: "Q",
    route: ["WIND", "WINE", "WINES", "PINES"], tip: "The wind smells of pine." },
  { id: 7, grove: 1, name: "Heart of Bears", seed: "HEART", target: "BEARS", par: 4, budget: 6, thorn: "Z",
    route: ["HEART", "HEARD", "HEAR", "BEAR", "BEARS"], tip: "Listen, prune, then meet the bears." },
  { id: 8, grove: 1, name: "Pear Spears", seed: "EAR", target: "SPEARS", par: 3, budget: 4, thorn: "T",
    route: ["EAR", "PEAR", "PEARS", "SPEARS"], tip: "Grow at both ends. No T allowed." },
  { id: 9, grove: 2, name: "Seed the Weeds", seed: "FEED", target: "SEEDS", par: 3, budget: 4, thorn: "A",
    route: ["FEED", "WEED", "WEEDS", "SEEDS"], tip: "Thorn A blocks easy detours." },
  { id: 10, grove: 2, name: "Bloom to Doom", seed: "BLOOM", target: "DOOMS", par: 3, budget: 4, thorn: "G",
    route: ["BLOOM", "LOOM", "DOOM", "DOOMS"], tip: "Prune the B. Thorn G bars the gloom." },
  { id: 11, grove: 2, name: "Winter Dinner", seed: "WINTER", target: "DINNERS", par: 3, budget: 4, thorn: "P",
    route: ["WINTER", "WINNER", "WINNERS", "DINNERS"], tip: "Win the winter, serve dinner." },
  { id: 12, grove: 2, name: "Flower Glow", seed: "FLOWER", target: "GLOWERS", par: 3, budget: 4, thorn: "B",
    route: ["FLOWER", "LOWER", "LOWERS", "GLOWERS"], tip: "Prune the F, grow a G. No B thorn." }
];
