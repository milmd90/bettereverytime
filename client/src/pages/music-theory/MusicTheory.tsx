import '../../components/lessons/lessons.css';
import { getSectionHeader } from '../../helpers/lessons';

function MusicTheory(): React.ReactElement {
  const getMusicTheoryHeader = (title: string, section?: string) => {
    return getSectionHeader(title, 'music-theory', (section || title));
  }

  return (
    <div id='music-theory' className="lesson page center">
      <h2>Music Theory</h2>
      <div className='column narrow'>
        <div className='item left'>
          {getMusicTheoryHeader('Sound')}  
          <p>
            Sound is the perceived experience of acoustic vibrations.
            This is a complicated definition for a simple experience.
            We passively hear sound as a result of compression waves traveling through the air.
            When we hear a sound caused by vibrations at a stable frequency, we perceive the sound as having a pitch.
            Pitch is the quality of a sound produced by vibrations at a specific frequency.
            Slow vibrations are perceived as a low tone and faster vibrations are perceived as sounding higher.
            By labeling some of these frequencies with letters, we can more easily communicate and analyze patterns in pitches.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Pitch')} 
          <p>
            Pitches are named using letters, A, B, C, D, E, F, and G.
            Starting at A and continuing through G, each pitch is perceived as higher than the last.
            After G, higher pitches are labeled starting over with A.
            The pitches labeled A through G are referred to as the natural tones.
            In addition to these 7 pitches, there are other pitches we can write using flats (♭) or sharps (#).
            Flats and sharps are referred to as accidentals.
            For convinience, ♭ is often written as b.
            We will discuss accidentals more shortly.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Notes')} 
          <p>
            Notes are written representations of musical sounds.
            Every note specifies the pitch and duration of a sound.
            However, it is common for people to say note when they mean pitch.
            I might use the term note when I mean pitch if it is clear in context.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Octaves')} 
          <p>
            You might be asking, why do pitch names start again with A after G?
            The reason is that in our perception, two pitches will sound very similar when one is exactly twice the frequency of the other.
            While they are different pitches, we often consider them interchangeable.
            For this reason each pitch name (ex F) represents multiple frequencies.
            The technical way to say this is that each name represents a "pitch class".
            To specify a single frequency, we also need to include the octave number by adding a number after the letter (ex F3).
            This is usually unnecessary information and is omitted.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Intervals')} 
          <p>
            An interval is the distance between two pitches.
            The smallest interval in Western music is called a half-step.
            Accidentals (sharps and flats) adjust a note's pitch by a half-step by a half-step.
            Writing a sharp (#) after a note specifies a pitch one half-step higher.
            Writing a flat (b) after a note specifies a pitch one half-step lower.
          </p>
          <p>
            The next smallest interval is a whole step. 2 half-steps is equal to a whole step.
            The distance between most natural tones (A, B, C, D, …) is a whole step.
            The exceptions, however, are the distances between E and F and B and C.
            Both of these intervals are only half-steps.
            Laid out evenly:
          </p>
          <img src='/images/diagrams/half-steps.png' alt='chromatic scale' />
          <p>
            The piano is a good way to visualize this pattern.
            All of the natural tones are played with white keys.
            Black keys play notes with accidentals.
            Every key on the piano plays a pitch one half-step from the two beside it.
            Since E and F and B and C are only a half-step apart, there is no black key in between those keys on the piano.
            This pattern probably seems odd, but will make sense when we discuss the major scale.
          </p>
          <img src='/images/diagrams/keyboard.png' alt='keyboard' />
          <p>
            If you start on any note and count the half steps to the next note with the same name, you will count 12 half-steps.
            This means that there are 12 half-steps in an octave.
            Since each named pitch is a half-step away from the next, there are 12 different pitch classes.
          </p>
          <p>
            So far, we've discussed 3 different intervals: half step, whole step, and octave.
            There are many other interval names, but we will discuss these later.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Harmonic Equivalence')} 
          <p>
            You might notice that pitches with accidentals each have two names.
            For instance, one pitch above is labeled both C# and Db.
            Depending on the key, it makes more sense to refer to this pitch by one name or the other.
            Two notes with different names but the same pitch are said to be "harmonically equivalent".
            The reason why the same pitch might need different names will become more clear once we start discussing keys and scales.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Chromatic Scale')} 
          <p>
            Simply put, a scale is a pattern of pitches.
            We define scales as the series of intervals it takes to get from one pitch to the next.
            While discussing pitch, we inadvertently discussed one scale already: the chromatic scale.
            In the chromatic scale, every interval is a half-step.
            Since every pitch in Western music is a half-step away, the chromatic scale includes every pitch.
          </p>
          <img src='/images/diagrams/chromatic-scale.png' alt='chromatic scale' />
          <p>
            Since a scale is defined as a series of intervals, we can apply this pattern to any starting pitch.
            Since I started on a C we could refer to this scale as the C chromatic scale.
            However, since the pitches included in the scale will be the same regardless of starting pitch, it is often just referred to as the chromatic scale.
            Scales end on the same pitch they started with since the pattern repeats at octaves.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Major Scale')}  
          <p>
            Modern Western music is built around a scale called the major scale.
            The series of intervals that make the major scale is W W H W W W H (W=whole step; H=half step).
            I encourage you to play these pitches if you can and I expect that the pattern will sound very familiar.
            This is because most Western music is based around this pattern.
            In fact, the pattern is so fundamental to Western music theory, it is reflected in the pitch names themselves.
            Starting on a C, the intervals of the natural tones are the same as the major scale.
            Therefore, if you start on a C and play all the white keys up to the next C, you have played a C major scale.
          </p>
          <img src='/images/diagrams/keyboard-with-intervals.png' alt='keyboard with intervals' />
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('More Intervals')} 
          <p>
            Every Western interval can be written as a multiple of half steps.
            We have learned that 2 half steps is (not surprisingly) a whole step.
            We have also learned that 12 half steps is an octave.
            However, there are many other common intervals whose names will make more sense now that we've learned the major scale.
          </p>
          <img src='/images/diagrams/intervals.png' alt='more intervals' />
          <p>
            Above is a diagram of every interval between half step and octave plotted against both the C chromatic and C major scales.
            Notice, how these interval names relate to the major scale?
            The intervals between the first and subsequent notes of the major scale are all names either "major" or "perfect".
            All of the other intervals are named either "minor" or "tritone".
            Additionally, each of the notes in the major scale have intervals named based off of their order in the scale.
          </p>
          <p>
            There is a perfectly good explaination for why these intervals are named as they are.
            But for now, let's take them at face value. 
            One thing to note, however, is that when an interval name is made from combining a quality and a degree (ex: "perfect fifth")
              people sometime omit the qualifier when it's clear in context (ex: "fifth").
            This is because when playing in a key, you are only going to have one note of each degree.
          </p>
          <p>
            Every interval has different names that can be helpful in different contexts.
            You aready know a few synonyms!
            A half step is the same as a minor second and is also commonly called a semitone.
            A whole step is the same as a major second.
            There are even more, but for now we have enough information to move forward.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Sheet Music')} 
          <p>
            Before we get too far ahead of ourselves, it's helpful to discuss how music is written.
            Traditionally, music is written down as "sheet music".
            Notes are written on a staff (or stave if you're British).
            The staff has 5 lines with spaces in between.
            Each line and space is used to represent a natural tone (pitch without an accidental).
          </p>
          <p> 
            The composer writes notes on the staff to tell the musician what to play.
            Where the notes are placed depends on the "clef" or symbol at the far left of the staff.
            Ledger lines can also be added to show notes above or below the staff.
            You can write any pitch with any clef, but most intruments have a preferred clef so that most notes lay on the staff.
          </p>
          <img src='/images/diagrams/sheet-music.png' alt='sheet-music' />
          <p>
            While reading sheet music is still a useful skill, there are many other ways people read and write music.
            For instance, guitar players often prefer to read "tabs" which more resemble the fretboard of a guitar.
            For now, I will only explain musical notation as it is helpful to the lesson. 
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Key')} 
          <p>
            The concepts of keys and scales are very closely related.
            Each scale defines a key with the same name.
            While scales are several pitches played in a sequence, keys are the set of all the pitches in a particular scale.
            For example, the pitches in the C major scale define the key of C major.
            While the order of pitches is important when playing a scale, a key does not have any order.
            Since all the white keys are in the C major scale, if you play random white keys, you are in the key of C major.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Why C major?')} 
          <p>
            The key used most often when discussing music theory, is C major.
            This is not because C major is different from other keys musically.
            It is only because the only key without accidentals, which makes it easier to discuss.
            However, C is just one of the 12 different pitches in the chromatic scale.
          </p>
          <p>
            Since there are 12 options for the first pitch, there are 12 different major scales.
            Likewise, there are 12 different major keys,
              each with a unique combination of 7 of the 12 chromatic pitches.
            Another way to say that is that starting on a pitch other than C and playing the 
              major scale will include pitches with accidentals.
          </p>
          <p>
            While I might favor using C major when explaining concepts,
              I encourage you to challenge yourself to think about these concepts again in another key!
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Exploring other keys')} 
          <div className='row'>
            <div className='column'>
              <p>
                Let's step out of our comfort zone and explore another key!
                If we wanted to play in the key of D major, we could find those pitches by 
                  starting on a D and playing a major scale.
                Following the series of intervals W W H W W W H (where W is a whole step and H is half step),
                  we get the notes D E F# G A B and C#.
              </p>
              <p>
                When reading sheet music, musicians look at the staff for accidentals 
                  to determine what key the music is in.
                Since F and C are sharp in the D major scale, we write those accidentals at the beginning of the staff.
                This means whenever we see an F or C on the staff, play it sharp, unless otherwise indicated.
              </p>
            </div>
            {/* <img src='/images/diagrams/d-major.png' alt='d major' /> */}
          </div>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Circle of Fifths')} 
          <div className='row'>
            <p>
              One way people visualize the 12 major keys is called the circle of fifths.
              The circle of fifths shows all keys arranged by the interval of a "perfect fifth", the distance between the first and fifth notes of the major scale.
              At first, this might seem like an odd choice.
              However, if you look at the accidentals in each key, you can see that adjacent keys share most of the same pitches.
              Since G major has only one sharp, C and G share 6 of 7 pitches.
            </p>
            <img className="diagram desktop" src="/images/diagrams/circle-of-fifths.png" alt="circle-of-fifths"></img>
          </div>
          <img className="diagram mobile" src="/images/diagrams/circle-of-fifths.png" alt="circle-of-fifths"></img>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Minor Scale')} 
          <p>
            So far, I have only mentioned one scale: the major scale.
            There are, however, other scales that follow different patterns of intervals.
            The minor scale, for instance, follows the sequence W H W W H W W.
            Just like the major scale, I can start on any pitch a derive the minor scale of the same name by following this pattern of intervals.
            That means that the C minor scale would be C D Eb F G Ab Bb.
            At first this pattern might seem copletely different from the major scale.
            However, we will discuss next how these two scales are, in fact, related.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Relative Minor')} 
          <p>
            Instead of starting on a C, what if we played a minor scale starting on an A?
            This would give us the A minor scale: A B C D E F G A.
            Notice how there are no sharps or flats?
            Both C major and A minor use all and only the natural tones.
            In other words, both scales use the same notes, just in a different order.
          </p>
          <p>
            This overlap happens because the major and minor scales use the same underlying pattern of intervals, 
              but start at different points.
            If you start on the sixth pitch of the major scale and play seven ascending pitches, 
              you will play the intervals for the minor scale.
            Similarly, if you start on the third pitch of the minor scale and play seven ascending pitches, 
              you will play the intervals for the major scale.
            This relationship is referred to as the relative major or minor of a scale.
          </p>
          <p>
            As we've discovered, the relative minor of C major is A minor.
            However, every major scale has a relative minor and vice versa.
            Additionally, since a key is just a scale without order, each key also has its own relative major or minor.
          </p>
          {/* <p>
            The key of C minor includes all the pitches in this scale and is represented by flats on the B, E, and A ledger lines.
            If you look at the circle of fifths, this group of flats matches those in Eb major.
            This is because the pitches in C minor are the same as those in Eb major.
            For example, since C is the sixth note in Eb major, C minor and Eb major both use the same notes.
          </p> */}
          <img src='/images/diagrams/relative-minor.png' alt='relative-minor' />
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Pentatonic Scale')} 
          <p>
            When people refer to a major or minor scale, they usually mean a major or minor diatonic scale.
            A diatonic scale is a seven note scale based on the pattern of half and whole steps we have discussed.
            However, there are also non-diatonic scales.
            The only non-diatonic scale we will discuss is the pentatonic scale.
          </p>
          <p>
            As you might have guessed from "penta", the pentatonic scale has only 5 notes.
            You can think of the pentatonic scale as a subset of notes from the diatonic scale.
            Specifically, the major diatonic scale includes the 1st, 2nd, 3rd, 5th, and 6th notes 
              from the major diatonic scale.
            There is also a minor pentatonic scale, which includes the 1st, 3rd, 4th, 5th, and 7th notes
              from the minor diatonic scale.
            Just like relative major and minor diatonic scales, relative pentatonic scales also share the 
              same set of notes.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Chords')} 
          <p>
            A chord is any group of pitches played together.
            However, we usually think of chords as following a simple pattern.
            Let's explore that pattern!
          </p>
          <p>
            We often contruct chords using the first, third, and fifth notes in a scale.
            For example, let's make a chord using the C major scale.
            The first, third, and fifth notes of this scale are C, E and G, respectively.
            These 3 notes played together are called a C major chord.
            {/* Any 3 notes played together is called a triad. */}
          </p>
          {/* <p>
            Chords share a name with .
            It might be confusing at times whether someone is referring to to a scale or chord.
            Chord names have two parts, the root and the quality.
            Root, is just the term for the first pitch we picked to make the chord.
            Quality refers to the intervals between the pitches in the chord.
          </p> */}
          <p>
            Just like how every major scale follows the same pattern of intervals,
              every major chord uses the same intervals as every other major chord. 
            {/* Since scales follow a pattern of intervals, chords can also be described by the intervals between notes. */}
            In every major chord, the first and third notes are a major third (4 half steps) apart.
            The first and fifth notes of every major chord are a perfect fifth (7 half steps) apart.
          </p>
          <p>
            Let's confirm this by making a major chord using a scale other than C major!
            If I want to make a D major chord, I just need to find the 1st, 3rd, and 5th notes from the D major scale.
            Using either the whole-half step pattern or the circle of fifths,
              we can determine that the D major scale is D, E, F#, G, A, B, C#, D.
            This means that a D major chord is D, F# and A played together.
            Again, this major chord uses the intervals major third and perfect fifth.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Arpeggios')} 
          <p>
            Arpeggios and chords are very similar; 
            the difference being that notes in a chord are played at the same time, 
              and arpeggios one after the other like a scale.
            For example, a D major arpeggio is just the notes of a D major chord played, either ascending or descending.
            Since a D major chord is D, F# and A played together,
              we could play a D major arpeggio by playing D, F#, then A.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Minor Chords')} 
          <p>
            The same way we make major chords using the major scale, we can make minor chords using the minor scale.
            Let's start by making an A minor chord using the A minor scale.
            We know that A minor scale, like the C major scale, is all natural tones,
              so the scale is A, B, C, D, E, F, G, A.
            Using the pattern of 1st, 3rd, 5th, we get A, C, and E.
          </p>
          <p>
            Since the intervals to make a minor scale are different from the major scale, 
              minor chords have different intervals than major chords.
            In every minor chord, the first and third notes are a minor third (3 half steps) apart.
            The first and fifth notes of every minor chord are a perfect fifth (7 half steps) apart.
            Notice that both major and minor chords use the interval of a perfect fifth.
            It is the distance between the root and the third of the chord that determines whether the chord is major or minor.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Diatonic Chords')} 
          <p>
            What if we followed the pattern of playing the 1st, 3rd, and 5th, notes of a scale
              but didn't start on the first note of the scale?
            For example, let's use notes in the C major scale but start on a note other than C, for instance E.
            That scale would be E, F, G, A, B, C, D, E and the chord would be E, G, B.
            I can determine based off of the intervals between the notes that this chord is an E minor. 
          </p>
          <p>
            The important thing to notice here, is that regardless of what note I use as the first note or "root"
              of my chord, all of the notes come from the same scale, so they are all in the same key.
            Since there are 7 notes in in every major scale, 
              we now have a way to make 7 different chords that are all in the same key.
            The term for chords that only use notes from the same key is "diatonic".
          </p>
          <p>
            Below is a diagram showing 7 diatonic chords for the key of C major.
          </p>
          <img src='/images/diagrams/diatonic-triads.png' alt='diatonic triads' />
          <p>
            We see above that the diatonic chords in the key of C major include 
              C major, D minor, E minor, F major, G major, A minor, and B diminished.
            We are familiar with major and minor chords, but this our the first diminished chord.
          </p>
          <p>
            The diminished chord gets it's name because it shares intervals with the diminished scale.
            Unlike the minor and major scale, the diminished scale has 8 unique notes.
            It is defined by a pattern of alternating whole and half steps: W H W H W H W H.
          </p>
          <p>
            Just like minor chords, the interval between the 1st and 3rd is a minor third.
            However, unlike major and minor, the interval between the 1st and 5th is a tritone.
            The tritone gets it's name because it's the same as 3 whole tones.
          </p>
          <p>
            Remember, each major key shares the same notes with it's relative minor.
            Therefore, the diatonic chords of a major key are the same diatonic chords in the relative minor.
          </p>
        </div>
        <div className='item left'>
          {getMusicTheoryHeader('Seventh Chords')} 
          <p>
            Not all chords are made of only 3 notes. 
            If instead we take the 1st, 3rd, 5th, and 7th notes of a scale, we have a "seventh chord".
            Just as we can make 7 different 3 note diatonic chords in any key, we can also make 7 more chords using 4 notes.
          </p>
          <p>
            Below is another diagram showing 7 diatonic 7th chords in the key of C major.
          </p>
          <img src='/images/diagrams/diatonic-sevenths.png' alt='diatonic seventh chords' />
          <p>
            As you can see above, we have 4 different types of diatonic seventh chords.
            Where do we get the names for these chords?
            First let's remind ourselves how we defined major and minor chords.
            A major chord uses the same intervals as the 1st, 3rd, and 5th notes of the major scale.
            Similarly, a minor chord uses the same intervals as the 1st, 3rd, and 5th notes of the minor scale.
          </p>
          <p>
            If we extend this logic, we can say that a major seventh chord uses the intervals as the 
              1st, 3rd, 5th, and 7th notes of the major scale.
            This chord has the same intervals as a major chord with the addition of a major seventh.
            Can you guess how we define a minor seventh? You guessed it!
            We use the intervals from the 1st, 3rd, 5th, and 7th notes of the minor scale to define the minor seventh chord.
            A minor seventh has the same intervals of a minor chord with the addition of a minor seventh. 
          </p>
          <p>
            The dominant seventh chord gets its name from the fact that the fifth note of the major scale can be 
              referred to as the "dominant".
            By starting on the dominant note of the major scale, we get a seventh chord that is very similar to a 
              major seventh chord.
            Both have the intervals of a majar third and a perfect fifth.
            The difference is that the dominant seventh has a minor seventh interval insttead of a major seventh.
          </p>
          <p>
            The final diatonic seventh chord to discuss is the half diminished seventh.
            Before we define this chord, let's revisit the diminished scale.
            You might remember that a diminished scale has intervals that alternate between whole and half steps.
            For instance, the C diminished scale is C, D, Eb, F, Gb, Ab, A, and B.
            Taking the 1st, 3rd, 5th, and 7th notes from this scale would give us a C diminished seventh chord.
            A diminished seventh chord has intervals of a minor 3rd, tritone, and a major sixth 
              (in this context referred to as a diminished seventh).
          </p>
          <p>
            The diminished seventh chord is very similar to the chord we get by starting our pattern on the 
              seventh note of a major scale, the only difference that our chord has a minor seventh instead of 
              a diminished seventh.
            Since this is almost a diminished seventh, we call it a half diminished seventh chord.
            That doesn't quite roll off the tounge, so people also call it a half diminished or minor 7 flat 5.
          </p>
        </div>
        {/* <div className='item left'>
          <h3 id='roman-numerals'>
            Roman Numeral System
          </h3>
          <p>
            One key aspect of diatonic chords is that follow the same pattern regardless of what key you choose.
            This 
          </p>
          <img src='/images/diagrams/roman-numeral.png' alt='diatonic agnostic of key' />
        </div> */}
        {/* <div className='item left'>
          <h3 id='chord-progressions'>
            Chord Progressions
          </h3>
          <p>
          </p>
        </div> */}
        <div className='item left'>
          {getMusicTheoryHeader('More to come...')} 
          <p>
            Thank you for reading!
            If you got this far, please reach out to me and let me know your thoughts.
            I will continue adding more sections and would be happy to hear what you found useful or confusing.
            My contact information is on the about page.
          </p>
        </div>
        {/* <div className='item left'>
          <h3 id='guitar-lessons'>
            Continue Learning
          </h3>
          <p>
            <Link className="center" to={`/guitar-lessons`}>
              Click here to learn about playing guitar!
            </Link>
          </p>
        </div> */}
      </div>
    </div>
  );
}

export default MusicTheory;
