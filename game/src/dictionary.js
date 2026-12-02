// Builds the orchard dictionary set from the four data files.
import { ORCHARD_WORDS } from "../data/dict-orchard.js";
import { HOME_WORDS } from "../data/dict-home.js";
import { PEOPLE_WORDS } from "../data/dict-people.js";
import { VERB_WORDS } from "../data/dict-verbs.js";

const ALL = [...ORCHARD_WORDS, ...HOME_WORDS, ...PEOPLE_WORDS, ...VERB_WORDS]
  .map((w) => w.toUpperCase())
  .filter((w) => w.length >= 3 && w.length <= 8);

export const DICTIONARY = new Set(ALL);
export const DICTIONARY_SIZE = DICTIONARY.size;

export function isOrchardWord(word) {
  return DICTIONARY.has(String(word || "").toUpperCase());
}
