import { Link } from 'react-router-dom';
import './guitar-lessons.css';

function GuitarLessons(): React.ReactElement {
  return (
    <div id='guitar=lessons' className="page center">
      <h2>Guitar Lessons</h2>
      <div className='column narrow'>
        <div className='item left'>
          <h4 id='introduction'>
            Introduction
          </h4>
          <p>
            Before we jump into discussing how to play guitar, you should be somewhat familiar with basic music theory.
            If you are unfamiliar with the concepts of of pitch, scales, or chords, please refer to my lessons on music theory.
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
          </ul>
        </div>
        <div className='item left'>
          <h4 id='guitar-anatomy'>
            Guitar Anatomy
          </h4>
          <p>
          </p>
        </div>
        <div className='item left'>
          <h4 id='reading-tabs'>
            Reading Tabs
          </h4>
          <p>
            Tabs are just another way of writing music. 
            With tabs, each line represents a string. 
            Each number represents a note played on that fret. 
            While tabs don't have all the information sheet music does, they are easy to read and write. 
            There are tons of sites where people post tabs to popular music.  
            Frankly, this is about as much music theory as you need to jam! If all you can do is read tabs, you are in pretty good shape.
          </p>
        </div>
      </div>
    </div>
  );
}

export default GuitarLessons;
