import { IScale, tabStrings } from "./common";
import { pitchDifference } from '../helpers/pitchTones';

export function transposeScale(scale: IScale, offset: number): IScale {
  const minFret = getMinScaleFretValue(scale);
  if (minFret + offset >= 12) offset -= 12;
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

export function getTransposeValue(key: string, quality: string): number {
  const value = pitchDifference('D', key);
  return quality.includes('Minor') ? value + 3 : value;
}

export function getShapeName(shape: string, scale: string): string {
  if (scale === "Major") {
    return `${shape} ${scale} Shape`;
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
    throw Error('Unsupported shape calculation');
  }
  return `${minorShape} ${scale} Shape`; 
}