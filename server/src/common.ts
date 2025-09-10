import {strings, getStringPitch, getTone, IChordDescription} from './copied.js'

export function getChordOptionTones (chordOption): Set<number> {
  function getStringTones(root: string, chord: IChordDescription, string): number[] {
    const stringPitch = getStringPitch(string);
    if (stringPitch === null) return [];
    return chord[string].map(fret => getTone(root, fret, stringPitch))
  }

  const nums: number[] = [];
  strings.forEach(string => {
    nums.push(...getStringTones(chordOption.shape, chordOption, string))
  })

  return new Set(nums);
}

export function getChordTones (chord): Set<number> {
  function getStringTone(root: string, chord: IChordDescription, string): number | null {
    const stringPitch = getStringPitch(string);
    if (stringPitch === null) return null;
    return getTone(root, chord[string], stringPitch);
  }

  const nums: number[] = [];
  strings.forEach(string => {
    const tone = getStringTone(chord.shape, chord, string);
    tone !== null && nums.push(tone);
  })

  return new Set(nums);
}
