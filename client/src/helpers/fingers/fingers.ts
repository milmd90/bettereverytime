import { IChord, IFingers, IScale, strings, getNextMinFretValue } from "../common";

export const getEmptyFingers = (): IFingers => {
  return {
    first: [],
    second: [],
    third: [],
    fourth: [],
    fifth: [],
    sixth: []
  };
};

export function getFingersFromChord(chord: IChord): IFingers {
  const fingers = getEmptyFingers();
  if (!chord) {
    return fingers;
  }

  // v0.4
  // get array of fret values
  const fingerFrets: number[] = [];
  const digits = [1, 2, 3, 4];
  let next = getNextMinFretValue(chord, fingerFrets);
  while (next !== null) {
    fingerFrets.push(next);
    next = getNextMinFretValue(chord, fingerFrets);
  }

  strings.forEach((string) => {
    const fret = chord[string];
    // handle missing strings
    if (fret === null) {
      fingers[string] = [];
    // handle open strings
    } else if (fret <= 0) {
      fingers[string] = [0];
    }
  });

  // set fingers based on frets index
  // slice before bc reverse modifies the original array
  const reversedStrings = strings.slice().reverse();
  fingerFrets.forEach((fingerFret) => {
    reversedStrings.forEach((string) => {
      const fret = chord[string];
      if (fingerFret === fret && fret > 0) {
        const digit = digits.shift();
        fingers[string] = [digit];
      }
    });
  });

  return fingers;
}

export function getFingersFromScale(scale: IScale): IFingers {
  if (!scale) {
    return getEmptyFingers();
  }
}