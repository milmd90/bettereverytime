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

export type stringPitch = 'E' | 'A' | 'D' | 'G' | 'B' | 'e';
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

function getMinOrMaxFretValue(tab: ITab, comparator: (a: number, b: number) => boolean): number {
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
  if (minOrMax === undefined) throw Error();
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

export function removeHiddenStrings(tabArray: ITab[], hiddenStrings: string[]) {
  return tabArray.map((tab) => { 
    strings.forEach(string => {
      if (hiddenStrings.includes(string)) {
        tab[string] = {fret: null, tone: null} ;
      }
    })

    return tab;
  })
}

export function filterIncomplete(tabArray: ITab[]): ITab[] {
  return tabArray.filter((tab) => tab.missing.length === 0);
}

export function createChordVariations(tab: ITab, allowIncomplete: boolean): ITab[] {
  const createTab = (tab: ITab, filter: boolean[]): {newTab: ITab, resultKey: string} => {
    const newTab = {
      first: filter[0] ? tab.first : emptyStringData,
      second: filter[1] ? tab.second : emptyStringData,
      third: filter[2] ? tab.third : emptyStringData,
      fourth: filter[3] ? tab.fourth : emptyStringData,
      fifth: filter[4] ? tab.fifth : emptyStringData,
      sixth: filter[5] ? tab.sixth : emptyStringData,
      missing: tab.missing,
    }
    const values = [];
    values.push(newTab.first.fret == null ? 'X' : newTab.first.fret);
    values.push(newTab.second.fret == null ? 'X' : newTab.second.fret);
    values.push(newTab.third.fret == null ? 'X' : newTab.third.fret);
    values.push(newTab.fourth.fret == null ? 'X' : newTab.fourth.fret);
    values.push(newTab.fifth.fret == null ? 'X' : newTab.fifth.fret);
    values.push(newTab.sixth.fret == null ? 'X' : newTab.sixth.fret);
    const resultKey = values.join('.');

    return {newTab, resultKey}
  }

  const getTabTones = (tab: ITab) => {
    const tones: number[] = [];
    strings.forEach(string => {
      const tone = tab[string].tone;
      if (tone !== null && !tones.includes(tone)) {
        tones.push(tone); 
      } 
    })
    return tones;
  }

  const createPermutations = (tab: ITab): ITab[] => {
    const tabTones = getTabTones(tab);

    // Every combination
    // const filterArray: boolean[][] = [];
    // const AMOUNT_OF_VARIABLES = 6;
    // for (let i = 0; i < (1 << AMOUNT_OF_VARIABLES); i++) {
    //   const boolArr = [];
    //   for (let j = AMOUNT_OF_VARIABLES - 1; j >= 0; j--) {
    //     boolArr.push(Boolean(i & (1 << j)));
    //   }
    //   filterArray.push(boolArr);
    // }
    // filterArray.reverse()

    // Select Combinations
    const filterArray: boolean[][] = [
      // X     X     X     X     X     X 
      [true, true, true, true, true, true],
      // X     X     X     X     X       
      [true, true, true, true, true, false],
      // X     X     X     X           X       
      [true, true, true, true, false, true],
      //       X     X     X     X     X       
      [false, true, true, true, true, true],
      // X     X     X     X     
      [true, true, true, true, false, false],
      // X     X     X           X       
      [true, true, true, false, true, false],
      //       X     X     X     X    
      [false, true, true, true, true, false],
      //       X     X      X            X
      [false, true, true, true, false, true],
      // X     X     X       
      [true, true, true, false, false, false],
      //       X     X     X       
      [false, true, true, true, false, false],
      //              X     X     X       
      [false, false, true, true, true, false],
      //                      X     X     X       
      [false, false, false, true, true, true],
    ];

    const resultsLog: string[] = [];
    const resultAray: ITab[] = [];
    filterArray.forEach((filter) => {
      const {newTab, resultKey} = createTab(tab, filter);
      const newTabTones = getTabTones(newTab);
      const valid = allowIncomplete || (tab.missing.length === 0 && tabTones.length === newTabTones.length);
      if (valid && !resultsLog.includes(resultKey)) {
        resultAray.push(newTab);
        resultsLog.push(resultKey);
      }
    })

    return resultAray;
  }

  return createPermutations(tab);
}

export function sortChordsByLowest(tabArray: ITab[]): ITab[] {
  function getFretSort(tab: ITab): number {
    const frets: number[] = [];
    strings.forEach((string) => {
      const fretValue = tab[string].fret;
      frets.push(fretValue);
    });

    return parseInt(frets.reverse().join(''));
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
