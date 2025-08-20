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

  test('boring chord', () => {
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
});


// Scale Tests
describe('Scale', () => {
  test('return empty fingers for no scale', () => {
    expect(getFingersFromScale(null)).toEqual(getEmptyFingers());
  });
});
