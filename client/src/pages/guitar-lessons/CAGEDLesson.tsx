import Fretboard from '../../components/fretboard/Fretboard';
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
          {getCAGEDLessonHeader('Introduction')}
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
          {getCAGEDLessonHeader('CAGED Example')}
          <p>
            Below is a fretboard showing notes that can be used to play a F major chord.
          </p>
          <div className='center'>
            <CAGEDFretboard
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
            Below is a fretboard showing notes that can be used to play a F major chord.
          </p>
          <div className='center'>
            <CAGEDFretboard
              frets={{
                'first': [1, 5, 8, 13],
                'second': [1, 6, 10, 13],
                'third': [2, 5, 10, 14],
                'fourth': [3, 7, 10, 15],
                'fifth': [0, 3, 8, 12, 15],
                'sixth': [1, 5, 8, 13],
              }}
            />
          </div>
          <p>
            Below is a fretboard showing notes that can be used to play a F major chord.
          </p>
          <div className='center'>
            <CAGEDFretboard
              frets={{
                'first': [1, 5, 8, 13],
                'second': [1, 6, 10, 13],
                'third': [2, 5, 10, 14],
                'fourth': [3, 7, 10, 15],
                'fifth': [0, 3, 8, 12, 15],
                'sixth': [1, 5, 8, 13],
              }}
            />
          </div>
          <p>
            Below is a fretboard showing notes that can be used to play a F major chord.
          </p>
          <div className='center'>
            <CAGEDFretboard
              frets={{
                'first': [1, 5, 8, 13],
                'second': [1, 6, 10, 13],
                'third': [2, 5, 10, 14],
                'fourth': [3, 7, 10, 15],
                'fifth': [0, 3, 8, 12, 15],
                'sixth': [1, 5, 8, 13],
              }}
            />
          </div>
          <p>
            Below is a fretboard showing notes that can be used to play a F major chord.
          </p>
          <div className='center'>
            <CAGEDFretboard
              frets={{
                'first': [1, 5, 8, 13],
                'second': [1, 6, 10, 13],
                'third': [2, 5, 10, 14],
                'fourth': [3, 7, 10, 15],
                'fifth': [0, 3, 8, 12, 15],
                'sixth': [1, 5, 8, 13],
              }}
            />
          </div>
          <p>
            Below is a fretboard showing notes that can be used to play a F major chord.
          </p>
          <div className='center'>
            <CAGEDFretboard
              frets={{
                'first': [1, 5, 8, 13],
                'second': [1, 6, 10, 13],
                'third': [2, 5, 10, 14],
                'fourth': [3, 7, 10, 15],
                'fifth': [0, 3, 8, 12, 15],
                'sixth': [1, 5, 8, 13],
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
  frets: IScale
}): React.ReactElement {
  return (
    <div className='center'>
      <Fretboard
        frets={props.frets}
        ghostNotes={{
          'first': [1, 5, 8, 13],
          'second': [1, 6, 10, 13],
          'third': [2, 5, 10, 14],
          'fourth': [3, 7, 10, 15],
          'fifth': [0, 3, 8, 12, 15],
          'sixth': [1, 5, 8, 13],
        }}
        root={'F'}
      />
    </div>
  )        
}

export default CAGEDLesson;
