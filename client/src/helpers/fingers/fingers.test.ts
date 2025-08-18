import { getChordFingers, getScaleFingers, getEmptyFingers } from "./fingers";


describe('Chord', () => {
  test('return empty fingers for no chord', () => {
    expect(getChordFingers(null)).toEqual(getEmptyFingers());
  });
});

describe('Scale', () => {
  test('return empty fingers for no scale', () => {
    expect(getScaleFingers(null)).toEqual(getEmptyFingers());
  });
});
