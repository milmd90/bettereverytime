import { IChord, IFingers, IScale } from "../common";



export function getChordFinger(chord: IChord): IFingers {
  if (!chord) {
    return getEmptyFingers();
  }

}

export function getScaleFinger(scale: IScale): IFingers {
  if (!scale) {
    return getEmptyFingers();
  }
}

export const getEmptyFingers = (): IFingers => {
  return {
    first: null,
    second: null,
    third: null,
    fourth: null,
    fifth: null,
    sixth: null
  };
};