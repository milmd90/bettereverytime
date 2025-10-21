import '../../components/lesson/lesson.css';
import { getGuitarLessonHeader } from '../../helpers/lessons';

function CAGEDLesson(): React.ReactElement {
  return (
    <div id='caged-lesson' className="lesson page center">
      <h2>CAGED System</h2>
      <div className='column narrow'>
        <div className='item left'>
          {getGuitarLessonHeader('CAGED System')}
        </div>
      </div>
    </div>
  );
}

export default CAGEDLesson;
