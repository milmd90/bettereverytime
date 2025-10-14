import { IScale, IScalePattern, IScaleQuality, strings } from "./common";
import { pitchDifference } from '../helpers/pitchTones';

const baseScales = {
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

const fingeringAdjustments = {};
// const fingeringAdjustments ={
//   'Major': {
//     'Pentatonic Scale': {
//       'A/G': {
//         'third': [null, 1, 3],
//         'fourth': [null, 1, 3],
//       },
//       'G': {
//         'third': [null, 1, 3],
//       }
//     },
//     '7th Arpeggio': {
//       'A': {
//         'first': [2],
//         'second': [null, 4],
//       },
//       'A/G': {
//         'third': [null, 1],
//         'fourth': [null, 1],
//       },
//        'G': {
//         'third': [null, 1],
//       },
//       'D': {
//         'third': [1, null, 3],
//       }
//     },
//     'Arpeggio': {
//       'A': {
//         'first': [2],
//         'second': [null, 4],
//       },
//       'A/G': {
//         'third': [null, 1],
//         'fourth': [null, 1],
//       },
//       'G': {
//         'third': [null, 1],
//         'fourth': [1],
//       },
//       'D': {
//         'third': [1, null, 3],
//       }
//     },
//   },
//   'Minor': {
//     'Pentatonic Scale': {
//       'E/G': {
//         'third': [null, 1, 3],
//         'fourth': [null, 1, 3],
//       },
//       'E': {
//         'third': [null, 1, 3],
//       }
//     },
//     '7th Arpeggio': {
//       'G': {
//         'first': [null, 4],
//         'second': [null, 4],
//       },
//       'E/G': {
//         'third': [null, 1],
//         'fourth': [null, null, 3],
//       },
//       'E': {
//         'third': [null, 1],
//       },
//       'C': {
//         'second': [2, null, 4],
//       }
//     },
//     'Arpeggio': {
//       'G': {
//         'first': [null, 4],
//         'second': [null, 4]
//       },
//       'E/G': {
//         'third': [null, 1]
//       },
//       'E': {
//         'third': [null, 1]
//       },
//       'C': {
//         'second': [2, null, 4],
//       }
//     },
//   }
// };

export const getScale = (root: string, quality: IScaleQuality, pattern: IScalePattern, shape: string) => {
  const baseScale = baseScales[shape];
  if (!baseScale) throw Error('Unsupported shape');

  const scale = {
    frets: transposeScale(baseScale.frets, getTransposeValue(root, quality)),
    fingers: Object.assign({}, baseScale.fingers, getFingeringAdjustments(quality, pattern, shape))
  }

  return scale;
}

function getFingeringAdjustments(quality: IScaleQuality, pattern: IScalePattern, shape: string) {
  const qualityAdjArr = fingeringAdjustments[quality];
  if (!qualityAdjArr) return {};
  const patternAdjArr = qualityAdjArr[pattern];
  if (!patternAdjArr) return {};
  const shapeAdjArr = patternAdjArr[getAdjustedShapeName(shape, quality)];

  return shapeAdjArr || {};
}

function transposeScale(scale: IScale, offset: number): IScale {
  const minFret = getMinScaleFretValue(scale);
  if (minFret + offset >= 12) offset -= 12;
  const newScale: IScale = {
    'first': [],
    'second': [],
    'third': [],
    'fourth': [],
    'fifth': [],
    'sixth': []
  };
  for (const string of strings) {
    newScale[string] = scale[string].map((fret) => {
      return fret + offset;
    });
  }
  return newScale;
}

function getMinScaleFretValue(scale: IScale): number {
  const fretValues: number[] = [];
  for (const string of strings) {
    fretValues.push(...scale[string]);
  }
  return Math.min(...fretValues);
}

function getTransposeValue(key: string, quality: IScaleQuality): number {
  const value = pitchDifference('D', key);
  return quality.includes('Minor') ? value + 3 : value;
}

function getAdjustedShapeName(shape: string, quality: IScaleQuality): string {
  if (quality === "Major") {
    return shape;
  }

  let minorShape = '';
  if (shape === "C") {
    minorShape = "A";
  } else if (shape === "A") {
    minorShape = "G";
  } else if (shape === "A/G") {
    minorShape = "E/G";
  } else if (shape === "G") {
    minorShape = "E";
  } else if (shape === "E") {
    minorShape = "D";
  } else if (shape === "D") {
    minorShape = "C";
  } else {
    console.log({shape, quality})
    throw Error('Unsupported shape calculation');
  }
  return minorShape; 
}

export function getScaleLabel(shape: string, quality: IScaleQuality): string {
  return `${getAdjustedShapeName(shape, quality)} ${quality} Shape`; 
}