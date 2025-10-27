import LabelledFretboard from '../../components/fretboard/LabelledFretboard';
import '../../components/lessons/lessons.css';
import { IScale } from '../../helpers/common';
import { getSectionHeader } from '../../helpers/lessons';

function CAGEDLesson(): React.ReactElement {
  const getCAGEDLessonHeader = (title: string, section?: string) => {
    return getSectionHeader(title, 'caged-system', (section || title));
  }

  return (
    <div id='caged-lesson' className="lesson page center">
      <h2>CAGED System</h2>
      <div className='column narrow'>
        <div className='item left'>
          {getCAGEDLessonHeader('Overview')}
          <p>
            The CAGED system is a way of thinking of all chords 
              in terms of the open chord shapes C, A, G, E and D.
            If you understand barre chords,
              you already understand the underlying concept of CAGED.
          </p>
          <p>
            Let's consider, for instance, an F major chord.
            The most common way to play a F major is with a barre chord on the first fret.
            Played this way, every string is fretted one half step higher than an open E major.
            The result is that this F major chord has the same "shape" as an open E major.
          </p>
          <p>
            However, this is just one of many ways to play an F major chord.
            Instead of memorizing each of these voicings individually, 
              we can simply remember the C, A, G, E and E open chord shapes
              and transpose them up the fretboard to play any chord we want!
          </p>
        </div>
        <div className='left'>
          {getCAGEDLessonHeader('Example: F Major')}
          <div className='item'>
            <p>
              Let's take a look at the ways we can play an F major using the CAGED system.
            </p>
          </div>
          <div className='item'>
            <CAGEDFretboard
              shape={'E'}
              frets={{
                'first': [1],
                'second': [1],
                'third': [2],
                'fourth': [3],
                'fifth': [3],
                'sixth': [1],
              }}
            />
            <p>
              We have already discussed the first shape we can use to play an F major: E.
              An F barre on the first fret is equivalent to playing an open E major moved up one half step.
            </p>
          </div>
          <div className='item'>
            <CAGEDFretboard
              shape={'D'}
              frets={{
                'first': [5],
                'second': [6],
                'third': [5],
                'fourth': [3],
                'fifth': [3],
                'sixth': [],
              }}
            />
            <p>
              Moving up the neck, the next shape we can use is D.
              An F barre on the third fret is equivalent to playing an open D major moved up three half steps.
            </p>
          </div>
          <div className='item'>
            <CAGEDFretboard
              shape={'C'}
              frets={{
                'first': [5],
                'second': [6],
                'third': [5],
                'fourth': [7],
                'fifth': [8],
                'sixth': [5],
              }}
            />
            <p>
              An open C major shape moved up 5 frets creates an F major barre chord.
            </p>
          </div>
          <div className='item'>
            <CAGEDFretboard
              shape={'A'}
              frets={{
                'first': [8],
                'second': [10],
                'third': [10],
                'fourth': [10],
                'fifth': [8],
                'sixth': [8],
              }}
            />
            <p>
              The F major chord below uses an A major shape on the 7th fret.
            </p>
          </div>
          <div className='item'>
            <CAGEDFretboard
              shape={'G'}
              frets={{
                'first': [13],
                'second': [10],
                'third': [10],
                'fourth': [10],
                'fifth': [12],
                'sixth': [13],
              }}
            />
            <p>
              Finally, the F major chord below uses an G major shape on the 9th fret.
            </p>
          </div>
        </div>
        <div className='item left'>
          {getCAGEDLessonHeader('Connecting Shapes')}
          <div className='item'>
            <p>
              Put it all together and whadya got?
            </p>
          </div>
          <div className=''>
            <CAGEDFretboard />
          </div>
        </div>
        <div className='item left'>
          {getCAGEDLessonHeader('Beyond Major Chords')}
          <div className=''>
            <p>
              Throughout this lesson, we have only discussed F major chords.
              However, this technique can be applied to any chord of any quality.
              For example, if we want to find ways to play minor chords, 
                simply start with minor open chord shapes before transposing.
              Futhermore, the CAGED system works for scales as well as chords.
              Open position scale patterns can be moved up the fretboard to play in other keys.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CAGEDFretboard(props: {
  frets?: IScale
  shape?: string
}): React.ReactElement {
  const notes = {
    'first': [1, 5, 8, 13],
    'second': [1, 6, 10, 13],
    'third': [2, 5, 10, 14],
    'fourth': [3, 7, 10, 15],
    'fifth': [3, 8, 12, 15],
    'sixth': [1, 5, 8, 13],
  };

  return (
    <div className='center'>
      <LabelledFretboard
        root={'F'}
        quality='Major'
        pattern='Chord'
        shape={props.shape}
        frets={props.frets || notes}
        ghostNotes={notes}
      />
    </div>
  )        
}

export default CAGEDLesson;
