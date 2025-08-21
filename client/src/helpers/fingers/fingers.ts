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

  // allow first finger barre
  const digits = [1, 2, 3, 4];
  const fingerFret = fingerFrets.shift();
  let barre: boolean|null = null;
  let digit: number|null = null;
  reversedStrings.forEach((string) => {
    const fret = chord[string];
    
    if (fingerFret === fret) {
      if (barre === null) {
        barre = true;
        digit = digits.shift();
      } else if (barre === true) {
        // do nothing, continue barre
      } else if (barre === false) {
        digit = digits.shift();
      }
      console.log(`${string} ${fret} ${digit} ${barre}`);
      fingers[string] = [digit];
    } else if (barre && fret < fingerFret) {
      barre = false;
    }
  });

  // set fingers based on frets index
  fingerFrets.forEach((fingerFret) => {
    reversedStrings.forEach((string) => {
      const fret = chord[string];
      if (fingerFret === fret) {
        const digit = digits.shift();
        fingers[string] = [digit];
        console.log(`${string} ${fret} ${digit} ${barre}`);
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