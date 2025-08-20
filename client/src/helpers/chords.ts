import { IChord, ITab, IScale, strings } from "./common";

export function getScaleFromChord (tab: ITab): IScale {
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