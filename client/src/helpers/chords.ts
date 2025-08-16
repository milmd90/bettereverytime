import { IChordTab, IScale, tabStrings } from "./common";

export function getFretsFromTab (tab: IChordTab): IScale {
  const frets: IScale = {
    first: [],
    second: [],
    third: [],
    fourth: [],
    fifth: [],
    sixth: []
  };
  
  tabStrings.map((tabString) => {
    const stringFret = tab[tabString].fret;
    frets[tabString] = stringFret ? [stringFret] : [];
  });
  
  return frets; 
}