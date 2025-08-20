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

  // open chord
  // const min = getNextMinFretValue(chord);
  // if (min === null) {
  //   return fingers;
  // }

  // // v0.1
  // strings.reverse().forEach((string) => {
  //   const fret = chord[string];
  //   if (fret === min) {
  //     fingers[string] = [1];
  //   } else if (fret === min + 1) {
  //     fingers[string] = [2];
  //   } else if (fret === min + 2) {
  //     fingers[string] = [3];
  //   } else if (fret === min + 3) {
  //     fingers[string] = [4];
  //   }
  // })

  // // v0.2
  // strings.reverse().forEach((string) => {
  //   const min = getNextMinFretValue(chord, [0]);
  //   const fret = chord[string];
  //   if (fret <= 0) {
  //     fingers[string] = [0];
  //   } else if (fret === min) {
  //     fingers[string] = [1];
  //   } else if (fret === min + 1) {
  //     fingers[string] = [2];
  //   } else if (fret === min + 2) {
  //     fingers[string] = [3];
  //   } else if (fret === min + 3) {
  //     fingers[string] = [4];
  //   }
  // })


  // v0.3
  // get array of fret values
  const frets: number[] = [];
  let next = getNextMinFretValue(chord, frets);
  while (next !== null) {
    frets.push(next);
    next = getNextMinFretValue(chord, frets);
  }
  // set fingers based on frets index
  strings.reverse().forEach((string) => {
    const fret = chord[string];
    if (fret === null) {
      fingers[string] = [];
    } else if (fret <= 0) {
      fingers[string] = [0];
    } else {
      fingers[string] = [frets.indexOf(fret) +1];
    }
  });

  return fingers;
}

export function getFingersFromScale(scale: IScale): IFingers {
  if (!scale) {
    return getEmptyFingers();
  }
}