import Fretboard from '../../components/fretboard/Fretboard';
import '../../components/lessons/lessons.css';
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
            The CAGED system is a way of thinking of the whole fretboard in terms of open the chord shapes C, A, G, E and D.
          </p>
        </div>
        <div className='item center'>
          <Fretboard
            frets={{
              'first': [0, 3, 8, 12, 15],
              'second': [1, 5, 8, 13],
              'third': [0, 5, 9, 12],
              'fourth': [2, 5, 10, 14],
              'fifth': [3, 7, 10, 15],
              'sixth': [0, 3, 8, 12, 15],
            }}
            root={'C'}
          />
        </div>
      </div>
    </div>
  );
}

export default CAGEDLesson;
