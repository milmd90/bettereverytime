import { Chord } from '../models/chord.js';
import chords from './chord-seeds.json';

export const seedChords = async () => {
  await Chord.bulkCreate(chords, { individualHooks: true})
}