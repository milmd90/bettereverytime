import { getEmptyFingers, getFingersFromChord, getFingersFromScale } from "./fingers";


// Chord Tests
describe('Chord', () => {
  test('Null Chord', () => {
    expect(getFingersFromChord(null)).toEqual(getEmptyFingers());
  });

  test('Empty Chord', () => {
    expect(getFingersFromChord({
      'first': null,
      'second': null,
      'third': null,
      'fourth': null,
      'fifth': null,
      'sixth': null
    })).toEqual(getEmptyFingers());
  });


  test('Open Chord', () => {
    expect(getFingersFromChord({
      'first': 0,
      'second': 0,
      'third': 0,
      'fourth': 0,
      'fifth': 0,
      'sixth': 0
    })).toEqual({
      'first': [0],
      'second': [0],
      'third': [0],
      'fourth': [0],
      'fifth': [0],
      'sixth': [0]
    });
  });

  test('Barre Chord', () => {
    expect(getFingersFromChord({
      'first': 1,
      'second': 1,
      'third': 1,
      'fourth': 1,
      'fifth': 1,
      'sixth': 1
    })).toEqual({
      'first': [1],
      'second': [1],
      'third': [1],
      'fourth': [1],
      'fifth': [1],
      'sixth': [1]
    });
  });

  test('A Major Chord', () => {
    expect(getFingersFromChord({
      'first': 0,
      'second': 2,
      'third': 2,
      'fourth': 2,
      'fifth': 0,
      'sixth': 0
    })).toEqual({
      'first': [0],
      'second': [1],
      'third': [1],
      'fourth': [1],
      'fifth': [0],
      'sixth': [0]
    });
  });

  test('A Major G Shape Chord', () => {
    expect(getFingersFromChord({
      'first': 5,
      'second': 2,
      'third': 2,
      'fourth': 2,
      'fifth': 0,
      'sixth': 0
    })).toEqual({
      'first': [4],
      'second': [1],
      'third': [1],
      'fourth': [1],
      'fifth': [0],
      'sixth': [0]
    });
  });

  test('A Major G Shape Chord 2', () => {
    expect(getFingersFromChord({
      'first': 5,
      'second': 5,
      'third': 2,
      'fourth': 2,
      'fifth': 0,
      'sixth': 0
    })).toEqual({
      'first': [4],
      'second': [3],
      'third': [1],
      'fourth': [1],
      'fifth': [0],
      'sixth': [0]
    });
  });

  test('A Major 7th G Shape Chord', () => {
    expect(getFingersFromChord({
      'first': 4,
      'second': 2,
      'third': 2,
      'fourth': 2,
      'fifth': null,
      'sixth': null
    }, 1)).toEqual({
      'first': [3],
      'second': [1],
      'third': [1],
      'fourth': [1],
      'fifth': [],
      'sixth': []
    });
  });

  test('A Dom7 G Shape Chord', () => {
    expect(getFingersFromChord({
      'first': 3,
      'second': 2,
      'third': 2,
      'fourth': 2,
      'fifth': null,
      'sixth': null
    }, 1)).toEqual({
      'first': [2],
      'second': [1],
      'third': [1],
      'fourth': [1],
      'fifth': [],
      'sixth': []
    });
  });

  test('C Major Chord', () => {
    expect(getFingersFromChord({
      'first': 0,
      'second': 1,
      'third': 0,
      'fourth': 2,
      'fifth': 3,
      'sixth': 0
    })).toEqual({
      'first': [0],
      'second': [1],
      'third': [0],
      'fourth': [2],
      'fifth': [3],
      'sixth': [0]
    });
  });

  test('Backwards C Major Chord', () => {
    expect(getFingersFromChord({
      'first': 0,
      'second': 3,
      'third': 0,
      'fourth': 2,
      'fifth': 1,
      'sixth': 0
    })).toEqual({
      'first': [0],
      'second': [3],
      'third': [0],
      'fourth': [2],
      'fifth': [1],
      'sixth': [0]
    });
  });

  test('D Major Chord', () => {
    expect(getFingersFromChord({
      'first': 2,
      'second': 3,
      'third': 2,
      'fourth': 0,
      'fifth': 0,
      'sixth': null
    })).toEqual({
      'first': [1],
      'second': [2],
      'third': [1],
      'fourth': [0],
      'fifth': [0],
      'sixth': []
    });
  });

  test('D Major C Shape Chord 1', () => {
    expect(getFingersFromChord({
      'first': null,
      'second': 3,
      'third': 2,
      'fourth': 4,
      'fifth': 5,
      'sixth': null
    })).toEqual({
      'first': [],
      'second': [2],
      'third': [1],
      'fourth': [3],
      'fifth': [4],
      'sixth': []
    });
  });

  test('D Major C Shape Chord 2', () => {
    expect(getFingersFromChord({
      'first': 2,
      'second': 3,
      'third': 2,
      'fourth': 4,
      'fifth': null,
      'sixth': null
    })).toEqual({
      'first': [1],
      'second': [2],
      'third': [1],
      'fourth': [3],
      'fifth': [],
      'sixth': []
    });
  });

  test('D Major G Shape Chord', () => {
    expect(getFingersFromChord({
      'first': 10,
      'second': 7,
      'third': 7,
      'fourth': 7,
      'fifth': 9,
      'sixth': 10
    })).toEqual({
      'first': [4],
      'second': [1],
      'third': [1],
      'fourth': [1],
      'fifth': [2],
      'sixth': [3]
    });
  });

  test('D# Major Chord', () => {
    expect(getFingersFromChord({
      'first':3,
      'second': 4,
      'third': 3,
      'fourth': 1,
      'fifth': 1,
      'sixth': 3
    })).toEqual({
      'first': [],
      'second': [],
      'third': [],
      'fourth': [],
      'fifth': [],
      'sixth': []
    });
  });

  test('E Major Chord', () => {
    expect(getFingersFromChord({
      'first':0,
      'second': 0,
      'third': 1,
      'fourth': 2,
      'fifth': 2,
      'sixth': 0
    }, 0)).toEqual({
      'first': [0],
      'second': [0],
      'third': [1],
      'fourth': [3],
      'fifth': [2],
      'sixth': [0]
    });
  });

  test('E 7b5 Chord', () => {
    expect(getFingersFromChord({
      'first': 3,
      'second': 3,
      'third': 3,
      'fourth': 2,
      'fifth': null,
      'sixth': null
    }, 1)).toEqual({
      'first': [2],
      'second': [2],
      'third': [2],
      'fourth': [1],
      'fifth': [],
      'sixth': []
    });
  });

  test('F Major Chord', () => {
    expect(getFingersFromChord({
      'first': 1,
      'second': 1,
      'third': 2,
      'fourth': 3,
      'fifth': 3,
      'sixth': 1
    })).toEqual({
      'first': [1],
      'second': [1],
      'third': [2],
      'fourth': [4],
      'fifth': [3],
      'sixth': [1]
    });
  });

  test('G Major Chord', () => {
    expect(getFingersFromChord({
      'first': 3,
      'second': 0,
      'third': 0,
      'fourth': 0,
      'fifth': 2,
      'sixth': 3
    })).toEqual({
      'first': [3],
      'second': [0],
      'third': [0],
      'fourth': [0],
      'fifth': [1],
      'sixth': [2]
    });
  });
});


// Scale Tests
describe('Scale', () => {
  test('return empty fingers for no scale', () => {
    expect(getFingersFromScale(null)).toEqual(getEmptyFingers());
  });
});
