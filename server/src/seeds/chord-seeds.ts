import { Chord } from '../models/chord.js';
import chords from './chord-seeds.json' with {"type": "json"};

export const seedChords = async () => {
  await Chord.bulkCreate(chords, { individualHooks: true})
}