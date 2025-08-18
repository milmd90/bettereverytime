import { IChord, IFingers, IScale } from "../common";



export function getChordFingers(chord: IChord): IFingers {
  if (!chord) {
    return getEmptyFingers();
  }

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