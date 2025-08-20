import { getEmptyFingers, getFingersFromChord } from "./fingers";


// V1
describe('Chord', () => {
  test('return empty fingers for null chord', () => {
    expect(getFingersFromChord(null)).toEqual(getEmptyFingers());
  });

  test('return empty fingers for empty chord', () => {
    expect(getFingersFromChord({
      'first': null,
      'second': null,
      'third': null,
      'fourth': null,
      'fifth': null,
      'sixth': null
    })).toEqual(getEmptyFingers());
  });

  test('return single finger chord', () => {
    expect(getFingersFromChord({
      'first': 1,
      'second': null,
      'third': null,
      'fourth': null,
      'fifth': null,
      'sixth': null
    })).toEqual({
      'first': [1],
      'second': [],
      'third': [],
      'fourth': [],
      'fifth': [],
      'sixth': []
    });
  });
});



// V2
describe('Scale', () => {
  test('return empty fingers for no scale', () => {
    expect(getFingersFromScale(null)).toEqual(getEmptyFingers());
  });
});
