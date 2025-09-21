
export type ChordValue = number | null;
export interface IChord {
  "first": ChordValue,
  "second": ChordValue,
  "third": ChordValue,
  "fourth": ChordValue,
  "fifth": ChordValue,
  "sixth": ChordValue,
}
export type ChordString = keyof IChord;
export const strings: ChordString[] = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
// export const stringsReversed: ChordString[] = [...strings].reverse();

export type stringPitch = 'e' | 'B' | 'G' | 'D' | 'A' | 'E';
export const stringPitches: stringPitch[] = ['e', 'B', 'G', 'D', 'A', 'E']

export interface IChordDescription {
  "shape": string,
  "quality": string,
  "option": number,
  "first": number,
  "second": number,
  "third": number,
  "fourth": number,
  "fifth": number,
  "sixth": number
}

export const getStringName = (string: ChordString): stringPitch | null => {
  if (string === "first") return "e";	
  if (string === "second") return "B";	
  if (string === "third") return "G";	
  if (string === "fourth") return "D";	
  if (string === "fifth") return "A";	
  if (string === "sixth") return "E";	
  return null;	
}

export const getStringPitch = (string: ChordString): stringPitch | null => {
  const name = getStringName(string);
  if (name === null) return null;
  if (name === 'e') return 'E';
  return name;
}

export function getTone(root: string, fret: ChordValue, string: stringPitch): ChordValue {
  if (null === fret) return null;
  const stringTone = convertPitchToTone(string.toUpperCase());
  const rootTone = convertPitchToTone(root);
  if (null === stringTone || null === rootTone) return null;
  const result = (24 + (stringTone + fret) - rootTone) % 12;
  if (result < 0 || result > 11) {
    throw Error('invalid tone value')
  }

  return result;
}


const pitchTones = {
  "Ab": 0,
  "A": 1,
  "A#": 2,
  "Bb": 2,
  "B": 3,
  "B#": 4,
  "Cb": 3,
  "C": 4,
  "C#": 5,
  "Db": 5,
  "D": 6,
  "D#": 7,
  "Eb": 7,
  "E": 8,
  "E#": 9,
  "Fb": 8,
  "F": 9,
  "F#": 10,
  "Gb": 10,
  "G": 11,
  "G#": 0
}

export function convertPitchToTone(pitch: string): ChordValue {
  if (
    pitch === "Ab" ||
    pitch === "A" ||
    pitch === "A#" ||
    pitch === "Bb" ||
    pitch === "B" ||
    pitch === "B#" ||
    pitch === "Cb" ||
    pitch === "C" ||
    pitch === "C#" ||
    pitch === "Db" ||
    pitch === "D" ||
    pitch === "D#" ||
    pitch === "Eb" ||
    pitch === "E" ||
    pitch === "E#" ||
    pitch === "Fb" ||
    pitch === "F" ||
    pitch === "F#" ||
    pitch === "Gb" ||
    pitch === "G" ||
    pitch === "G#"
  ) {
    return pitchTones[pitch]
  }
  return null
}