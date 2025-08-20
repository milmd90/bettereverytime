import { IChord, IFingers, IScale, strings, getChordMinFretValue, getChordMaxFretValue } from "../common";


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

  const min = getChordMinFretValue(chord);
  const max = getChordMaxFretValue(chord);
  if (min === null || max === null) {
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

  // v0.1
  strings.reverse().forEach((string) => {
    const fret = chord[string];
    if (fret === min) {
      fingers[string] = [1];
    } else if (fret === min + 1) {
      fingers[string] = [2];
    } else if (fret === min + 2) {
      fingers[string] = [3];
    } else if (fret === min + 3) {
      fingers[string] = [4];
    }
  })

  //TODO v2

  return fingers;
}

export function getFingersFromScale(scale: IScale): IFingers {
  if (!scale) {
    return getEmptyFingers();
  }
}