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

export function getFingersFromChord(chord: IChord, numBarres?: number): IFingers {
  const fingers = getEmptyFingers();
  if (!chord) {
    return fingers;
  }

  // v0.4
  // get array of fingered fret values
  const fingerFrets: number[] = [];
  let next = getNextMinFretValue(chord, fingerFrets);
  while (next !== null) {
    fingerFrets.push(next);
    next = getNextMinFretValue(chord, fingerFrets);
  }

  // going in reverse string order, handle open and mute strings
  // slice before bc reverse modifies the original array
  const reversedStrings = strings.slice().reverse();
  reversedStrings.forEach((string) => {
    const fret = chord[string];
    // handle missing strings
    if (fret === null) {
      fingers[string] = [];
    // handle open strings
    } else if (fret <= 0) {
      fingers[string] = [0];
    }
  });

  // CORE LOGIC
  const digits = [1, 2, 3, 4];
  let badFingering = false;
  fingerFrets.forEach((fingerFret) => {
    let digit: number|null = null;
    let didBarre: boolean = false;
    reversedStrings.forEach((string) => {
      const fret = chord[string];
      if (fret === fingerFret) {
        if (!digit) {
          digit = digits.shift();
        } else if (numBarres === undefined && digit === 1) {
          didBarre = true;
        } else if (didBarre || numBarres > 0) {
          didBarre = true;
        } else {
          digit = digits.shift();
        }
        // ran out of digits
        if (digit === undefined) {
          badFingering = true;
        }
        // console.log(`${fingerFret} ${string} ${digit} `)
        fingers[string] = [digit];
      } else if (fret < fingerFret) {
        digit = null;
      }
    });
    if (didBarre && numBarres) {
      numBarres--;
    }
  });

  if (badFingering) {
    console.log('hit')
    return getEmptyFingers();
  }

  return fingers;
}

export function getFingersFromScale(scale: IScale): IFingers {
  if (!scale) {
    return getEmptyFingers();
  }
}