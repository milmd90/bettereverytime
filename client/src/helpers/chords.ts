import { IChord, IScale, strings } from "./common";

export function getScaleFromChord (tab: IChord): IScale {
  const scale: IScale = {
    first: [],
    second: [],
    third: [],
    fourth: [],
    fifth: [],
    sixth: []
  };
  
  strings.map((string) => {
    scale[string] = [tab[string]];
  });
  
  return scale; 
}