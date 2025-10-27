import {
  getTone,
  pitchDifference,
  pitchDownInSemitones
} from './pitchTones';

export type ChordValue = number | null;

export interface IChordDescription {
  "shape": string,
  "quality": string,
  "option": number,
  "first": number,
  "second": number,
  "third": number,
  "fourth": number,
  "fifth": number,
  "sixth": number,
  "missing": number[],
}

export interface IChord {
  "first": ChordValue,
  "second": ChordValue,
  "third": ChordValue,
  "fourth": ChordValue,
  "fifth": ChordValue,
  "sixth": ChordValue,
}
export type ChordString = keyof IChord;
export const strings: ChordString[] = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
export const stringsReversed: ChordString[] = [...strings].reverse();

export type stringPitch = 'e' | 'B' | 'G' | 'D' | 'A' | 'E';
export const stringPitches: stringPitch[] = ['e', 'B', 'G', 'D', 'A', 'E']

export interface IScale {
  "first": number[],
  "second": number[],
  "third": number[],
  "fourth": number[],
  "fifth": number[],
  "sixth": number[],
}
export type ScaleString = keyof IScale;

export type IScaleQuality = 'Major' | 'Minor';
export type IScalePattern = 'Chord' | 'Scale' | 'Pentatonic Scale' | '7th Arpeggio' | 'Arpeggio';

export interface IFingers {
  "first": number[],
  "second": number[],
  "third": number[],
  "fourth": number[],
  "fifth": number[],
  "sixth": number[]
}

export interface IStringValue {
  "fret": ChordValue,
  "tone"?: ChordValue
}

export interface ITab {
  "first": IStringValue,
  "second": IStringValue,
  "third": IStringValue,
  "fourth": IStringValue,
  "fifth": IStringValue,
  "sixth": IStringValue,
  "missing": number[],
}

export function getNextMinFretValue(chord: IChord, except?: number[]): number {
  let lowest = null;
  strings.forEach((string) => {
    const fret = chord[string];
    if (fret !== null && fret > 0 &&
      (lowest === null || fret < lowest) &&
      (except ? !except.includes(fret) : true)
    ) {
      lowest = fret;
    } 
  });
  return lowest;
}

function getMinOrMaxFretValue(tab: ITab, comparator: (a: number, b: number) => boolean): number| undefined {
  let minOrMax: number | undefined;
  for (const string of strings) {
    const fretValue = tab[string].fret;
    if (
      typeof fretValue === 'number' &&
      (minOrMax === undefined || comparator(fretValue, minOrMax))
    ) {
      minOrMax = fretValue;
    }
  }
  return minOrMax;
}

export function getMinFretValue(tab: ITab): number {
  return getMinOrMaxFretValue(tab, (a: number, b: number) => {
    return a < b
  })
}

export function getMaxFretValue(tab: ITab): number {
  return getMinOrMaxFretValue(tab, (a: number, b: number) => {
    return a > b
  })
}

export function getChordDiagramFretRange(tab: ITab): {min: number, max: number} {
  const diagramFretRange = 6;
  const min = getMinFretValue(tab);
  const max = getMaxFretValue(tab);
  const tabSpread = max - min + 1;

  // never show lower than open
  if (min <= 0) {
    return {min: 0, max: diagramFretRange - 1};

  // evently space if possible
  } else if (tabSpread < diagramFretRange) {
    const emptyFrets = diagramFretRange - tabSpread;
    const lowEmptyFrets = Math.ceil(emptyFrets / 2);
    const newMin = min - lowEmptyFrets < 1 ? 1 : min - lowEmptyFrets;
    const newMax = newMin + diagramFretRange - 1;

    return {min: newMin, max: newMax};

  // fall back to showing the highest frets
  } else {
    const newMin = max - (diagramFretRange - 1);
    return {min: newMin, max: max};
  }
}

// 
export function convertChordsToTabs(chords: IChordDescription[], root: string): ITab[] {
  function getStringValue(root: string, chord: IChordDescription, string: ChordString ): IStringValue {
    function getValue(input: ChordValue, offset: number | null): ChordValue {
      if (input === null || offset === null) return input;
      return input + offset;
    }
    const offset = pitchDifference(chord.shape, root);
    if (offset === null) return {fret: null, tone: null};
    const relativeFret = chord[string];
    const fret = getValue(relativeFret, offset);
    const stringPitch = getStringPitch(string);
    if (!stringPitch) return {fret: null, tone: null};
    const tone = getTone(root, fret, stringPitch)

    return {
      fret,
      tone
    };
  }

  if (root === '') return [];

  // Add variations for diminished
  const expandedChords: IChordDescription[] = [];
  chords.forEach(chord => {
    expandedChords.push(chord);
    if (chord.quality === 'diminished') {
      [3, 6, 9].forEach(offset => {
        expandedChords.push(pitchDownInSemitones(chord, offset));
      });
    }
  });

  const tabs: ITab[] = [];
    expandedChords.forEach((chord) => {
      tabs.push({
        first: getStringValue(root, chord, "first"),
        second: getStringValue(root, chord, "second"),
        third: getStringValue(root, chord, "third"),
        fourth: getStringValue(root, chord, "fourth"),
        fifth: getStringValue(root, chord, "fifth"),
        sixth: getStringValue(root, chord, "sixth"),
        missing: chord.missing,
      });
  });

  return tabs;
}

export function updateChordsWithPosition(tabArray: ITab[], position: string): ITab[] {
  let numPos: number = parseInt(position);
  if (isNaN(numPos)) numPos = 0;

  return tabArray.map((startTab) => {
    const tab = JSON.parse(JSON.stringify(startTab));
    let minFret = getMinFretValue(tab);
    if (typeof minFret !== 'number') return tab;

    // prep
    if (minFret - 12 >= numPos) {
      for (const string of strings) {
        const fret = tab[string].fret;
        if (typeof fret === 'number') {
          tab[string].fret = fret - 12;
        }
      }
      minFret = getMinFretValue(tab);
    }

    // update
    while (minFret < numPos) {
      for (const string of strings) {
        const fret = tab[string].fret;
        if (typeof fret === 'number') {
          tab[string].fret = fret + 12;
        }
      }
      minFret = getMinFretValue(tab);
    }

    return tab;
  })
}

export function removeHiddenStrings(fullTab: ITab, hiddenStrings: string[]): ITab{ 
  const newTab = {...fullTab}
  const playedTones: number[] = [];
  const hiddenTones: number[] = [];
  const missingTones: number[] = [...newTab.missing];

  strings.forEach(string => {
    const stringData = newTab[string];
    const hiddenString = hiddenStrings.includes(string);
    if (!isNaN(stringData.tone)) {
      if (hiddenString) {
        hiddenTones.push(stringData.tone);
      } else {
        playedTones.push(stringData.tone);
      }
    }
    if (hiddenString) {
      newTab[string] = emptyStringData;
    }
  });

  hiddenTones.forEach((tone) => {
    if (!playedTones.includes(tone) && !missingTones.includes(tone)) {
      missingTones.push(tone);
    }
  });

  newTab.missing = missingTones;
  return newTab;
}

export function isComplete(tab) {
  return tab.missing.length === 0;
}

export function filterIncomplete(tabArray: ITab[]): ITab[] {
  return tabArray.filter(isComplete);
}

export function deduplicateTabArray(tabArray: ITab[]): ITab[] {
  const seen = [];
  return tabArray.filter((tab) => {
    const key = strings.map((string) => tab[string].fret).join('');
    const dup = seen.includes(key);
    if (!dup) seen.push(key);
    return !dup;
  });
}

export function sortChordsByLowest(tabArray: ITab[]): ITab[] {
  function getFretSort(tab: ITab): number {
    return parseInt(getTabString(tab));
  }
  
  return tabArray.sort((a: ITab, b: ITab) => {
    const minA = getFretSort(a);
    const minB = getFretSort(b);
    return minA - minB;
  });
}

export const getStringName = (string: ChordString): stringPitch | null => {
  if (string === "first") return "e";	
  if (string === "second") return "B";	
  if (string === "third") return "G";	
  if (string === "fourth") return "D";	
  if (string === "fifth") return "A";	
  if (string === "sixth") return "E";	
  return null;	
}

export const getStringPitch = (string: ChordString): stringPitch | null => {
  const name = getStringName(string);
  if (name === null) return null;
  if (name === 'e') return 'E';
  return name;
}

export const emptyStringData: IStringValue = {
  fret: null,	
  tone: null	
}	

export const emptyTab: ITab = {	
  "first": emptyStringData,	
  "second": emptyStringData,	
  "third": emptyStringData,	
  "fourth": emptyStringData,	
  "fifth": emptyStringData,	
  "sixth": emptyStringData,	
  "missing": [],
}

export function getTabString(tab: ITab): string {
  let line = '';
  stringsReversed.forEach((string) => {
    const fretVal = tab[string].fret;
    if (fretVal !== null) {
      line += String(fretVal).padStart(2, '0');
    }
  })
  return line;
}

export function getTabsFormatted(tabArray: ITab[]): string[] {
  return tabArray.map(tab => {
    return getTabString(tab);
  })
} 

export function getAdjustedShapeName(shape: string, quality: IScaleQuality): string {
  if (quality === "Major") {
    return shape;
  }

  let minorShape = '';
  if (shape === "C") {
    minorShape = "A";
  } else if (shape === "A") {
    minorShape = "G";
  } else if (shape === "A/G") {
    minorShape = "E/G";
  } else if (shape === "G") {
    minorShape = "E";
  } else if (shape === "E") {
    minorShape = "D";
  } else if (shape === "D") {
    minorShape = "C";
  } else {
    console.log({shape, quality})
    throw Error('Unsupported shape calculation');
  }
  return minorShape; 
}