import { getChordFinger, getEmptyFingers } from "./fingers";


describe('return empty', () => {
  test('return empty fingers for no chord', () => {
    expect(getChordFinger(null)).toEqual(getEmptyFingers());
  });
});

