import { Chord, ChordAttributes } from '../models/chord.js';
import chordOptions from './chord-seeds.json' with {"type": "json"};
import { getNumChordOptionTones, getNumChordTones} from '../common.js';

const flattenChordData = (chordOptions): ChordAttributes[] => {
  function getChordsFromOption(chordOption) {
    const {shape, quality, first, second, third, fourth, fifth, sixth} = chordOption;
    const chords: ChordAttributes[] = [];

    //
    const numTones = getNumChordOptionTones(chordOption);

    first.forEach((firstFret) => {
      second.forEach((secondFret) => {
        third.forEach((thirdFret) => {
          fourth.forEach((fourthFret) => {
            fifth.forEach((fifthFret) => {
              sixth.forEach((sixthFret) => {
                const newChord = {
                  shape: shape,
                  quality: quality,
                  first: firstFret,
                  second: secondFret,
                  third: thirdFret,
                  fourth: fourthFret,
                  fifth: fifthFret,
                  sixth: sixthFret,
                }
                const numChordTones = getNumChordTones(newChord);
                // console.log({numTones, numChordTones})
                if (numTones === numChordTones) {
                  chords.push(newChord);
                }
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