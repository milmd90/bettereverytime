import { Chord, ChordAttributes } from '../models/chord.js';
import chordOptions from './chord-seeds.json' with {"type": "json"};
import { getChordOptionTones, getChordTones} from '../common.js';

const flattenChordData = (chordOptions): ChordAttributes[] => {
  function getChordsFromOption(chordOption) {
    const {shape, quality, first, second, third, fourth, fifth, sixth} = chordOption;
    const chords: ChordAttributes[] = [];

    //
    const chordOptionTones = getChordOptionTones(chordOption);

    first.forEach((firstFret) => {
      second.forEach((secondFret) => {
        third.forEach((thirdFret) => {
          fourth.forEach((fourthFret) => {
            fifth.forEach((fifthFret) => {
              sixth.forEach((sixthFret) => {
                const newChord: ChordAttributes = {
                  shape: shape,
                  quality: quality,
                  first: firstFret,
                  second: secondFret,
                  third: thirdFret,
                  fourth: fourthFret,
                  fifth: fifthFret,
                  sixth: sixthFret,
                  missing: []
                }
                const chordTones = [...getChordTones(newChord)];
                newChord.missing = [...chordOptionTones].filter((tone: number) => !chordTones.includes(tone));
                chords.push(newChord);
              })
            })
          })
        })
      })
    })

    return chords;
  }

  return chordOptions.reduce((chords, chordOption) => {
    chords.push(...getChordsFromOption(chordOption));
    return chords;
  }, []);
}

export const seedChords = async () => {
  await Chord.bulkCreate(flattenChordData(chordOptions), { individualHooks: true})
}