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
          </p>
          <p>
            If you understand barre chords,
              you already understand the underlying concept of CAGED.
            Let's consider, for instance, an F major chord.
            The most common way to play a F major is with a barre chord on the first fret.
            Played this way, every string is fretted one half step higher than an open E major.
            The result is that this F major chord has the same "shape" as an open E major.
          </p>
          <p>
            However, this is just one of many ways to play an F major chord.
            Instead of memorizing each of these voicings individually, 
              we can think of them as other open chord shapes transposed up the fretboard.
            CAGED is simply an acronym for the chords shapes we use to form other chords.
          </p>
        </div>
        <div className='item left'>
          {getCAGEDLessonHeader('CAGED Shapes')}
          <p>
            Let's take a look at the ways we can play an F major using the CAGED system.
            Below is a fretboard showing notes that can be used to play a F major chord.
          </p>
          <div className='center'>
            <CAGEDFretboard />
          </div>
          <p>
            We have already discussed the first shape we can use to play an F major: E.
            An F barre on the first fret is equivalent to playing an open E major moved up one half step.
          </p>
          <div className='center'>
            <CAGEDFretboard
              label={'E Shape'}
              frets={{
                'first': [1],
                'second': [1],
                'third': [2],
                'fourth': [3],
                'fifth': [3],
                'sixth': [1],
              }}
            />
          </div>
          <p>
            Moving up the neck, the next shape we can use is D.
            An F barre on the third fret is equivalent to playing an open D major moved up three half steps.
          </p>
          <div className='center'>
            <CAGEDFretboard
              label={'D Shape'}
              frets={{
                'first': [5],
                'second': [6],
                'third': [5],
                'fourth': [3],
                'fifth': [3],
                'sixth': [],
              }}
            />
          </div>
          <p>
            An open C major shape moved up 5 frets creates an F major barre chord.
          </p>
          <div className='center'>
            <CAGEDFretboard
              label={'C Shape'}
              frets={{
                'first': [5],
                'second': [6],
                'third': [5],
                'fourth': [7],
                'fifth': [8],
                'sixth': [5],
              }}
            />
          </div>
          <p>
            The F major chord below uses an A major shape on the 7th fret.
          </p>
          <div className='center'>
            <CAGEDFretboard
              label={'A Shape'}
              frets={{
                'first': [8],
                'second': [10],
                'third': [10],
                'fourth': [10],
                'fifth': [8],
                'sixth': [8],
              }}
            />
          </div>
          <p>
            Finally, the F major chord below uses an G major shape on the 9th fret.
          </p>
          <div className='center'>
            <CAGEDFretboard
              label={'G Shape'}
              frets={{
                'first': [13],
                'second': [10],
                'third': [10],
                'fourth': [10],
                'fifth': [12],
                'sixth': [13],
              }}
            />
          </div>
        </div>
        <div className='item left'>
          {getCAGEDLessonHeader('Connecting Shapes')}
        </div>
        <div className='item left'>
          {getCAGEDLessonHeader('CAGED Scales')}
        </div>
      </div>
    </div>
  );
}

function CAGEDFretboard(props: {
  label?: string
  frets?: IScale
}): React.ReactElement {
  const label = props.label;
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
        label={label ? `F Major: ${label}` : ''}
        root={'F'}
        quality='major'
        pattern='scale'
        frets={props.frets || notes}
        ghostNotes={notes}
      />
    </div>
  )        
}

export default CAGEDLesson;
