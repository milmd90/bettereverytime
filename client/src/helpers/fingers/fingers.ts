import { IChord, IFingers, IFingering, IScale, getMinFretValue } from "../common";


export function getChordFingers(chord: IChord): IFingers {
  if (!chord) {
    return getEmptyFingers();
  }

    // const min = getMinFretValue(tab);
    // const max = getMaxFretValue(tab);

  // Initialize fingers object
  // const fingering: IFingering = {
  //   index: [],
  //   middle: [],
  //   ring: [],
  //   pinky: [],
  // }
}

export function getScaleFingers(scale: IScale): IFingers {
  if (!scale) {
    return getEmptyFingers();
  }
}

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