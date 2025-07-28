import { IScale, tabStrings } from "./common";

export function transposeScale(scale: IScale, offset: number): IScale {
  const minFret = getMinScaleFretValue(scale);
  if (minFret + offset > 12) offset -= 12;
  const newScale: IScale = {
    'first': [],
    'second': [],
    'third': [],
    'fourth': [],
    'fifth': [],
    'sixth': []
  };
  for (const tabString of tabStrings) {
    newScale[tabString] = scale[tabString].map((fret) => {
      return fret + offset;
    });
  }
  return newScale;
}

export function getMinScaleFretValue(scale: IScale): number {
  const fretValues: number[] = [];
  for (const tabString of tabStrings) {
    fretValues.push(...scale[tabString]);
  }
  return Math.min(...fretValues);
}