const abbreviations = {
  // Major Abbreviations
  "M": "major",
  "ma": "major",
  "maj": "major",
  // Minor Abbreviations
  "-": "minor",
  "m": "minor",
  "mi": "minor",
  "min": "minor",

  // Major 7th Abbreviations
  "^": "major 7th",
  "M7": "major 7th",
  "ma7": "major 7th",
  "maj7": "major 7th",
  "major7": "major 7th",
  // Major 9th Abbreviations
  "^9": "major 9th",
  "M9": "major 9th",
  "ma9": "major 9th",
  "maj9": "major 9th",
  "major9": "major 9th",

  // Dominant 7th Abbreviations
  "7": "dominant 7th",
  "do": "dominant 7th",
  "dom": "dominant 7th",
  "dom7": "dominant 7th",
  "dominant7": "dominant 7th",
  // Dominant 9th Abbreviations
  "9": "dominant 9th",
  "do9": "dominant 9th",
  "dom9": "dominant 9th",


  // Minor 7th Abbreviations
  "-7": "minor 7th",
  "m7": "minor 7th",
  "mi7": "minor 7th",
  "min7": "minor 7th",
  "minor7": "minor 7th",
  // Minor 9th Abbreviations
  "-9": "minor 9th",
  "m9": "minor 9th",
  "mi9": "minor 9th",
  "min9": "minor 9th",
  "minor9": "minor 9th",

  // Major 6th Abbreviations
  "6": "major 6th",
  // Minor 6th Abbreviations
  "-6": "minor 6th",
  "m6": "minor 6th",
  "mi6": "minor 6th",
  "min6": "minor 6th",

  // Major 6/9 Abbreviations
  "6/9": "major 6/9",
  "69": "major 6/9",
  // Minor 6/9 Abbreviations
  "-6/9": "minor 6/9",
  "-69": "minor 6/9",
  "m6/9": "minor 6/9",
  "m69": "minor 6/9",
  "mi6/9": "minor 6/9",
  "mi69": "minor 6/9",
  "min6/9": "minor 6/9",
  "min69": "minor 6/9",

  // Half Diminished Abbreviations
  "7b5": "half diminished",
  "hd": "half diminished",
  "half": "half diminished",
  "halfdim": "half diminished",
  "half dim": "half diminished",
  // Diminished Abbreviations
  "di": "diminished",
  "dim": "diminished",
};

/* JSON ORDER */
// "major", 
// "major 7th", "major 9th", 
// "dominant 7th", "dominant 9th", 
// "major 7 alts"
// "major 6th", "major 6/9", 
// "minor", 
// "minor 7th", "minor 9th", 
// "minor 7 alts"
// "minor 6th", "minor 6/9",
// "half diminished", "diminished"

/* FRONTEND ORDER */
// This is the display order of chord qualities. Any not listed here, will appear last
const abbreviationOrder = [
  "major", "minor", 
  "major 7th", "dominant 7th", "minor 7th", 
  "half diminished", "diminished",
  "7#9", "7b9", "7#11", "7b13", "7#5", "7b5",
  "major 9th", "dominant 9th", "minor 9th", 
  "major 6th", "minor 6th", 
  "major 6/9", "minor 6/9",
].reverse();

export function getAllQualities(): string[] {
  return [...new Set(Object.values(abbreviations))].sort((a, b) => {
    const IndexA = abbreviationOrder.indexOf(a);
    const IndexB = abbreviationOrder.indexOf(b);
    return IndexB-IndexA;
  })
}

export function getAbbrevFromQuality(quality: string): string[] {
  return Object.keys(abbreviations).filter(abbrev => abbreviations[abbrev] === quality);
}

export function getQualityFromAbbrev(abbrev: string): string {
  if (abbrev === "") return "major";
  const lowerCaseAbbrev = ['M', 'M7', 'M9'].includes(abbrev) ? abbrev : abbrev.toLocaleLowerCase();
  // @ts-ignore
  const dictAbbrev: string = abbreviations[lowerCaseAbbrev];
  return dictAbbrev || lowerCaseAbbrev;
}