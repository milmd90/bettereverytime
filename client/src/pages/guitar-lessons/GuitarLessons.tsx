import './guitar-lessons.css';
import { Link } from 'react-router-dom';
import { getGuitarLessonHeader } from '../../helpers/page';

function GuitarLessons(): React.ReactElement {
  return (
    <div id='guitar-lessons' className="page center">
      <h2>Guitar Lessons</h2>
      <div className='column narrow'>
        <div className='item left'>
          <h4 id='introduction'>
            Introduction
          </h4>
          <p>
            Welcome to Better Every Time guitar lessons!
            While these lessons assume no prior guitar experience, they do require some understanding of music theory.
            If any of the music theory concepts here are unfamiliar to you, please refer to the music theory lessons for learn more.
          </p>
          <p>
            <Link className="center" to={`/music-theory`}>
              Click here to learn more about music theory!
            </Link>
          </p>
        </div>
        <div className='item left'>
          <h4 id='table-of-contents'>
            Table of Contents
          </h4>
          <ul>
            <li><a href='#guitar-anatomy'>Guitar Anatomy</a></li>
            <li><a href='#reading-tabs'>Reading Tabs</a></li>
            <li><a href='#playing-notes'>Playing Notes</a></li>
            <li><a href='#major-scale'>Major Scale</a></li>
            <li><a href='#minor-scale'>Minor Scale</a></li>
            <li><a href='#penta-scale'>Pentatonic Scale</a></li>
            <li><a href='#open-chords'>Open Chords</a></li>
            <li><a href='#barre-chords'>Barre Chords</a></li>
            <li><a href='#caged'>CAGED System</a></li>
          </ul>
        </div>
        <div className='item left'>
        {getGuitarLessonHeader('Guitar Anatomy')}
          <div className='row'> 
            <div className='column'>
              <p>
                Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
                ds gs dsfg dsfg
                sdf sdf gdsf g sdfgs dfg
                s dfgs dfgsdf
                gsd sdgfdsgdsf
              </p>
            </div>
            <img src='/images/diagrams/guitar-anatomy.png' alt='labelled guitar diagram' />
          </div>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Reading Tabs')}
          <p>
            Tabs are just another way of writing music. 
            With tabs, each line represents a string. 
            Each number represents a note played on that fret. 
            While tabs don't have all the information sheet music does, they are easy to read and write. 
            There are tons of sites where people post tabs to popular music.  
            Frankly, this is about as much music theory as you need to jam! If all you can do is read tabs, you are in pretty good shape.
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Playing Notes')}
          <p>
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Major Scale')}
          <p>
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Minor Scale')}
          <p>
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Pentatonic Scale')}
          <p>
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Open Chords')}
          <p>
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Barre Chords')}
          <p>
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('CAGED System')}
          <p>
          </p>
        </div>
      </div>
    </div>
  );
}

export default GuitarLessons;
