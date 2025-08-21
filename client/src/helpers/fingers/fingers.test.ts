import { getEmptyFingers, getFingersFromChord, getFingersFromScale } from "./fingers";


// Chord Tests
describe('Chord', () => {
  test('null chord', () => {
    expect(getFingersFromChord(null)).toEqual(getEmptyFingers());
  });

  test('empty chord', () => {
    expect(getFingersFromChord({
      'first': null,
      'second': null,
      'third': null,
      'fourth': null,
      'fifth': null,
      'sixth': null
    })).toEqual(getEmptyFingers());
  });


  test('open chord', () => {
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

  test('barre chord', () => {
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

  test('C chord', () => {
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

  test('Backwards C chord', () => {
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

  test('A chord', () => {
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

  test('G chord', () => {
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

  test('F chord', () => {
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

  test('E chord', () => {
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

  test('E half dim chord', () => {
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

  test('D chord', () => {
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

  test('D chord C Shape', () => {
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

  test('D chord C Shape', () => {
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

  test('D chord G Shape', () => {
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
});


// Scale Tests
describe('Scale', () => {
  test('return empty fingers for no scale', () => {
    expect(getFingersFromScale(null)).toEqual(getEmptyFingers());
  });
});
