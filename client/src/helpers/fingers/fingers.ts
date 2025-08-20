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
  const min = getNextMinFretValue(chord);
  if (min === null) {
    return fingers;
  }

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

  // v0.2
  strings.reverse().forEach((string) => {
    const min = getNextMinFretValue(chord, [0]);
    const fret = chord[string];
    if (fret <= 0) {
      fingers[string] = [0];
    } else if (fret === min) {
      fingers[string] = [1];
    } else if (fret === min + 1) {
      fingers[string] = [2];
    } else if (fret === min + 2) {
      fingers[string] = [3];
    } else if (fret === min + 3) {
      fingers[string] = [4];
    }
  })


    // // v0.3
    // const skips = [0];
    // while () {
  
    //   const min = getNextMinFretValue(chord, skips);
    // }
    // const fingers = [1, 2, 3, 4]
    // strings.reverse().forEach((string) => {
    //   const fret = chord[string];
    //   if (fret <= 0) {
    //     fingers[string] = [0];
    //   } else if (fret === min) {
    //     fingers[string] = [fingers.shift()];
    //   }
    // })

  return fingers;
}

export function getFingersFromScale(scale: IScale): IFingers {
  if (!scale) {
    return getEmptyFingers();
  }
}