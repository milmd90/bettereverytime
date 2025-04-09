import { seedUsers } from './user-seeds.js';
import { seedChords } from './chord-seeds.js';

export const seedAll = async (): Promise<void> => {
  try {
    await seedUsers();
    console.log('\n----- USERS SEEDED -----\n');
    
    await seedChords();
    console.log('\n----- CHORDS SEEDED -----\n');
    
    // process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    // process.exit(1);
  }
};