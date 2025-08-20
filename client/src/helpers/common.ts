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
  "sixth": number
}

export interface ITab {
  "first": IStringValue,
  "second": IStringValue,
  "third": IStringValue,
  "fourth": IStringValue,
  "fifth": IStringValue,
  "sixth": IStringValue,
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
}

export function getChordMinFretValue(chord: IChord): number {
  let lowest = null;
  strings.forEach((string) => {
    const fret = chord[string];
    if (fret !== null && (lowest === null || fret < lowest)) {
      lowest = fret;
    } 
  });
  return lowest;
}

export function getChordMaxFretValue(chord: IChord): number {
  let highest = null;
  strings.forEach((string) => {
    const fret = chord[string];
    if (fret !== null && (highest === null || fret > highest)) {
      highest = fret;
    } 
  });
  return highest;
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
    return {min: 0, max: diagramFretRange};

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

export function getFretSort(tab: ITab): number {
  const frets: number[] = [];
  strings.forEach((string) => {
    const fretValue = tab[string].fret;
    if (fretValue) {
      frets.push(fretValue);
    }
  });

  return parseInt(frets.sort().join(''));
}

// 
export function convertChordsToTabs(chords: IChordDescription[], root: string): ITab[] {
  function getValue(input: ChordValue, offset: number | null): ChordValue {
    if (input === null || offset === null) return input;
    return input + offset;
  }

  function getStringValue(root: string, chord: IChordDescription, string: ChordString ): IStringValue {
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

    while (minFret < numPos) {
      for (const s of strings) {
        const f = tab[s].fret;
        if (typeof f === 'number') {
          tab[s].fret = f + 12;
        }
      }
      minFret = getMinFretValue(tab);
      if (typeof minFret !== 'number') return tab;
    }
    return tab;
  })
}

export function createChordVariations(tabArray: ITab[], quality: string): ITab[] {
  const resultsLog: string[] = [];
  const resultAray: ITab[] = [];

  const createTab = (tab: ITab, filter: boolean[]): {newTab: ITab, resultKey: string} => {
    const newTab = {
      first: filter[0] ? tab.first : emptyStringData,
      second: filter[1] ? tab.second : emptyStringData,
      third: filter[2] ? tab.third : emptyStringData,
      fourth: filter[3] ? tab.fourth : emptyStringData,
      fifth: filter[4] ? tab.fifth : emptyStringData,
      sixth: filter[5] ? tab.sixth : emptyStringData,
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

  const getNumTones = (tab: ITab) => {
    const tones: number[] = [];
    strings.forEach(string => {
      const tone = tab[string].tone;
      if (tone !== null && !tones.includes(tone)) {
        if (tone !== 7) {
          if (quality === 'diminished') {
            if (tones.length < 3) {
              tones.push(tone); 
            }
          } else {    
            tones.push(tone); 
          }
        }
      } 
    })
    return tones.length;
  }

  const createPermutations = async (tab: ITab) => {
    const numTones = getNumTones(tab);

    // Every combination
    // const filterArray: boolean[][] = [];
    // const AMOUNT_OF_VARIABLES = 6;
    // for (let i = 0; i < (1 << AMOUNT_OF_VARIABLES); i++) {
    //   let boolArr = [];
    //   for (let j = AMOUNT_OF_VARIABLES - 1; j >= 0; j--) {
    //     boolArr.push(Boolean(i & (1 << j)));
    //   }
    //   filterArray.push(boolArr);
    // }

    // Select Combinations
    const filterArray: boolean[][] = [
      // X     X     X     X     X     X 
      [true, true, true, true, true, true],
      // X     X     X     X     X       
      [true, true, true, true, true, false],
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
    filterArray.forEach((filter) => {
      const {newTab, resultKey} = createTab(tab, filter);
      const newNumTones = getNumTones(newTab);
      // upate here to allow missing tones
      if (numTones === newNumTones && !resultsLog.includes(resultKey)) {
        resultsLog.push(resultKey);
        resultAray.push(newTab);
      }
    })
  }

  tabArray.forEach((tab) => {
    createPermutations(tab);
  })
  return resultAray;
}

// //TODO
// export function getTabFromChord(chord: IChord): ITab {
//   return {
//     first: {fret: chord.first, tone: chord.first},
//     second: {fret: chord.second, tone: chord.second},
//     third: {fret: chord.third, tone: chord.third},
//     fourth: {fret: chord.fourth, tone: chord.fourth},
//     fifth: {fret: chord.fifth, tone: chord.fifth},
//     sixth: {fret: chord.sixth, tone: chord.sixth},
//   };

// }

export function sortChordsByLowest(tabArray: ITab[]): ITab[] {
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
}

export const emptyChord: IChord = {
  "first": null,
  "second": null,
  "third": null,
  "fourth": null,
  "fifth": null,
  "sixth": null,
}