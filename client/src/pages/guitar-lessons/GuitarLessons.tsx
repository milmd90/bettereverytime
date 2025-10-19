import './guitar-lessons.css';
import { Link } from 'react-router-dom';
import { getGuitarLessonHeader } from '../../helpers/page';

function GuitarLessons(): React.ReactElement {
  return (
    <div id='guitar-lessons' className="page center">
      <h2>Guitar Lessons</h2>
      <div className='column narrow'>
        <div className='item left'>
          <h4 id='table-of-contents'>
            Table of Contents
          </h4>
          <ul>
            <li><a href='#introduction'>Introduction</a></li>
            <li><a href='#guitar-anatomy'>Guitar Anatomy</a></li>
            <li><a href='#reading-tabs'>Reading Tabs</a></li>
            <li><a href='#playing-notes'>Playing Notes</a></li>
            <li><a href='#major-scale'>Major Scale</a></li>
            <li><a href='#minor-scale'>Minor Scale</a></li>
            <li><a href='#penta-scale'>Pentatonic Scale</a></li>
            <li><a href='#open-chords'>Open Chords</a></li>
            <li><a href='#barre-chords'>Barre Chords</a></li>
            <li><a href='#caged-system'>CAGED System</a></li>
          </ul>
        </div>
        <div className='item left'>
          <h4 id='introduction'>
            Introduction
          </h4>
          <p>
            Welcome to Better Every Time guitar lessons!
            These lessons assume no prior guitar experience, but progress quickly.
            Additionally, they do require some understanding of music theory.
            If any of the music theory concepts here are unfamiliar to you, please refer to the music theory lessons for learn more.
          </p>
          <p>
            <Link className="center" to={`/music-theory`}>
              Click here to learn more about music theory!
            </Link>
          </p>
        </div>
        <div className='item left'>
        {getGuitarLessonHeader('Guitar Anatomy')}
          <div className='row'> 
            <div className='column'>
              <p>
                TODO: replace ai generated text with real content

                Here is a basic diagram of a guitar and its parts.

                Body - the large, hollow part of the guitar that amplifies the sound produced by the strings.
                Neck - the long, thin part of the guitar that extends from the body to the headstock.

                Strings - typically six in number, these are stretched over the guitar and produce sound when plucked or strummed.

                Frets - metal strips embedded along the neck that divide it into fixed segments.
                Fretboard - the front surface of the neck where the strings are pressed down to create different notes.

                Headstock - the top part of the guitar where the tuning pegs are located.
                Tuning pegs - used to tune the guitar by tightening or loosening the strings.
                Saddle - a small piece on the bridge that supports the strings at the body end of the guitar.

                Nut - a small piece that supports the strings at the headstock end of the guitar.
                Bridge - a piece on the body that anchors the strings and transmits their vibrations to the body.

                Sound Hole - an opening in acoustic guitars that helps project the sound.
              </p>
            </div>
            <img className="diagram desktop" src='/images/diagrams/guitar-anatomy.png' alt='labelled guitar diagram' />
          </div>
          <img className="diagram mobile" src='/images/diagrams/guitar-anatomy.png' alt='labelled guitar diagram' />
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
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Major Scale')}
          <p>
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Minor Scale')}
          <p>
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Pentatonic Scale')}
          <p>
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Open Chords')}
          <p>
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Barre Chords')}
          <p>
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('CAGED System')}
          <p>
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
            Here is the tes\xt. sdgs fg sdfg dfg sdfg ds
            ds gs dsfg dsfg
            sdf sdf gdsf g sdfgs dfg
            s dfgs dfgsdf
            gsd sdgfdsgdsf
          </p>
        </div>
      </div>
    </div>
  );
}

export default GuitarLessons;
