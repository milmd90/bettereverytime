import { Chord, ChordAttributes } from '../models/chord.js';
import chordOptions from './chord-seeds.json' with {"type": "json"};

const flattenChordData = (chordOptions): ChordAttributes[] => {
  function getChordsFromOption(chordOption) {
    const {shape, quality, first, second,  third, fourth, fifth, sixth} = chordOption;
    const chords: ChordAttributes[] = [];

    first.forEach((firstFret) => {
      second.forEach((secondFret) => {
        third.forEach((thirdFret) => {
          fourth.forEach((fourthFret) => {
            fifth.forEach((fifthFret) => {
              sixth.forEach((sixthFret) => {
                chords.push({
                  shape: shape,
                  quality: quality,
                  first: firstFret,
                  second: secondFret,
                  third: thirdFret,
                  fourth: fourthFret,
                  fifth: fifthFret,
                  sixth: sixthFret,
                })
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