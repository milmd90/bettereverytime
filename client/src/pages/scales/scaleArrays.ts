import { getTransposeValue, transposeScale } from "../../helpers/scales";

export const getScale = (root: string, quality: string, pattern: string, shape: string) => {
  const baseScale = baseScales[shape]
  if (!baseScale) throw Error('Unsupported shape');

  const scale = {
    frets: transposeScale(baseScale.frets, getTransposeValue(root, quality)),
    fingers: baseScale.fingers
  }

  return scale;
}

export const baseScales = {
  'C': {
    frets: {
      'first': [2, 3, 5],
      'second': [2, 3, 5],
      'third': [2, 4],
      'fourth': [2, 4, 5],
      'fifth': [2, 4, 5],
      'sixth': [2, 3, 5]
    },
    fingers: {
      'first': [1, 2, 4],
      'second': [1, 2, 4],
      'third': [1, 3],
      'fourth': [1, 3, 4],
      'fifth': [1, 3, 4],
      'sixth': [1, 2, 4]
    }
  },
  'A': {
    frets: {
      'first': [5, 7],
      'second': [5, 7, 8],
      'third': [4, 6, 7],
      'fourth': [4, 5, 7],
      'fifth': [4, 5, 7],
      'sixth': [5, 7]
    },
    fingers: {
      'first': [1, 3],
      'second': [1, 3, 4],
      'third': [1, 3, 4],
      'fourth': [1, 2, 4],
      'fifth': [1, 2, 4],
      'sixth': [2, 4]
    }
  },
  'A/G': {
    frets: {
      'first': [7, 9, 10],
      'second': [7, 8, 10],
      'third': [6, 7, 9],
      'fourth': [5, 7, 9],
      'fifth': [5, 7, 9],
      'sixth': [5, 7, 9]
    },
    fingers: {
      'first': [1, 3, 4],
      'second': [1, 2, 4],
      'third': [1, 2, 4],
      'fourth': [1, 2, 4],
      'fifth': [1, 2, 4],
      'sixth': [1, 2, 4]
    }
  },
  'G': {
    frets: {
      'first': [7, 9, 10],
      'second': [7, 8, 10],
      'third': [6, 7, 9],
      'fourth': [7, 9],
      'fifth': [7, 9, 10],
      'sixth': [7, 9, 10]
    },
    fingers: {
      'first': [1, 3, 4],
      'second': [1, 2, 4],
      'third': [1, 2, 4],
      'fourth': [1, 3],
      'fifth': [1, 3, 4],
      'sixth': [1, 3, 4]
    }
  },
  'E': {
    frets: {
      'first': [9, 10, 12],
      'second': [10, 12],
      'third': [9, 11, 12],
      'fourth': [9, 11, 12],
      'fifth': [9, 10, 12],
      'sixth': [9, 10, 12]
    },
    fingers: {
      'first': [1, 2, 4],
      'second': [2, 4],
      'third': [1, 3, 4],
      'fourth': [1, 3, 4],
      'fifth': [1, 2, 4],
      'sixth': [1, 2, 4]
    }
  },
  'D': {
    frets: {
      'first': [12, 14, 15],
      'second': [12, 14, 15],
      'third': [11, 12, 14],
      'fourth': [11, 12, 14],
      'fifth': [10, 12, 14],
      'sixth': [10, 12, 14]
    },
    fingers: {
      'first': [1, 3, 4],
      'second': [1, 3, 4],
      'third': [1, 2, 4],
      'fourth': [1, 2, 4],
      'fifth': [1, 2, 4],
      'sixth': [1, 2, 4]
    }
  }
};