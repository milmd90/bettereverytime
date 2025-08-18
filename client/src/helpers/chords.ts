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
    frets[tabString] = [tab[tabString].fret];
  });
  
  return frets; 
}