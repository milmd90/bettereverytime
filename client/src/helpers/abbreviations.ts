const abbreviations = {
  "ma": "major",
  "maj": "major",
  "^": "major 7th",
  "M7": "major 7th",
  "ma 7": "major 7th",
  "maj7": "major 7th",
  "maj 7": "major 7th",
  "major7": "major 7th",
  "major 7": "major 7th",
  "7": "dominant 7th",
  "dominant 7": "dominant 7th",
  "dom": "dominant 7th",
  "dom7": "dominant 7th",
  "dom 7": "dominant 7th",
  "9": "dominant 9th",
  "dom9": "dominant 9th",
  "dom 9": "dominant 9th",
  "-": "minor",
  "m": "minor",
  "mi": "minor",
  "min": "minor",
  "-7": "minor 7th",
  "m7": "minor 7th",
  "m 7": "minor 7th",
  "mi 7": "minor 7th",
  "min 7": "minor 7th",
  "minor 7": "minor 7th",
  "-9": "minor 9th",
  "m9": "minor 9th",
  "m 9": "minor 9th",
  "mi 9": "minor 9th",
  "min 9": "minor 9th",
  "minor 9": "minor 9th",
  "7b5": "half diminished",
  "hd": "half diminished",
  "half": "half diminished",
  "half dim": "half diminished",
  "half-dim": "half diminished",
  "di": "diminished",
  "dim": "diminished"
};

// This is the display order of chord qualities. Any not listed here, will appear last
const abbreviationOrder = ["major", "minor", "major 7th", "dominant 7th", "minor 7th", "half diminished", "diminished", "major 9th", "dominant 9th", "minor 9th"].reverse();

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
  const lowerCaseAbbrev = abbrev === 'M7' ? abbrev : abbrev.toLocaleLowerCase();
  // @ts-ignore
  const dictAbbrev: string = abbreviations[lowerCaseAbbrev];
  return dictAbbrev || lowerCaseAbbrev;
}