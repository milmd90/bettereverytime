import { IChord, ITab, IScale, strings } from "./common";

export function getScaleFromChord(chord: IChord): IScale {
  return {
    first: [chord.first],
    second: [chord.second],
    third: [chord.third],
    fourth: [chord.fourth],
    fifth: [chord.fifth],
    sixth: [chord.sixth]
  }
}

export function getChordFromTab(tab: ITab): IChord {
  const chord: IChord = {
    first: null,
    second: null,
    third: null,
    fourth: null,
    fifth: null,
    sixth: null
  };

  strings.map((string) => {
    chord[string] = tab[string].fret;
  });

  return chord;
}

export function getScaleFromTab (tab: ITab): IScale {
  const scale: IScale = {
    first: [],
    second: [],
    third: [],
    fourth: [],
    fifth: [],
    sixth: []
  };
  
  strings.map((string) => {
    scale[string] = [tab[string].fret];
  });
  
  return scale; 
}