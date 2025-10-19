import '../../components/lesson/lesson.css';
import { Link } from 'react-router-dom';
import { getGuitarLessonHeader } from '../../components/lesson/lesson';
import CustomLink from '../../components/CustomLink';

function GuitarLessons(): React.ReactElement {
  return (
    <div id='guitar-lessons' className="lesson page center">
      <h2>Guitar Lessons</h2>
      <div className='column narrow'>
        <div className='item left'>
          <h3 id='table-of-contents'>
            Table of Contents
          </h3>
          <ul>
            <li>
              <CustomLink
                title='Introduction'
                to='/guitar-lessons#introduction'
              />
            </li>
            <li>
              <CustomLink
                title='Guitar Anatomy'
                to='/guitar-lessons#guitar-anatomy'
              />
            </li>
            <li>
              <CustomLink
                title='Reading Tabs'
                to='/guitar-lessons#reading-tabs'
              />
            </li>
            <li>
              <CustomLink
                title='Major Scale'
                to='/guitar-lessons#major-scale'
              />
            </li>
            <li>
              <CustomLink
                title='Minor Scale'
                to='/guitar-lessons#minor-scale'
              />
            </li>
            <li>
              <CustomLink
                title='Pentatonic Scale'
                to='/guitar-lessons#pentatonic-scale'
              />
            </li>
            <li>
              <CustomLink
                title='Open Chords'
                to='/guitar-lessons#open-chords'
              />
            </li>
            <li>
              <CustomLink
                title='Barre Chords'
                to='/guitar-lessons#barre-chords'
              />
            </li>
            <li>
              <CustomLink
                title='CAGED System'
                to='/guitar-lessons#caged-system'
              />
            </li>
          </ul>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Introduction')}
          <p>
            Welcome to Better Every Time guitar lessons!
            These lessons assume no prior guitar experience, but progress quickly.
            They also require some understanding of music theory.
            If any of the music theory concepts here are unfamiliar to you, please reference the music theory lessons linked below.
          </p>
          <div className='lesson-links'>
            <Link className="center" to={`/music-theory`}>
              Click here to learn about music theory
            </Link>
          </div>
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
            Tabs are just one of many ways to write music. 
            When reading tabs, each line represents a string on the guitar. 
            Each number on these lines represent a note to play where the number is the fret to hold.
            While tabs don't have all the information sheet music does, they are easy to read and write. 
            Due to their ease of use, tabs are often the prefered way to write guitar music.
            For this reason, I will primarily use tabs throughout these lessons.
          </p>
          <p className='monospace'>
            e|----------------------| <br/>
            B|----------------------| <br/>
            G|-----------0----------| <br/>
            D|-------0-2---2-0------| <br/>
            A|---0-2-----------2-0--| <br/>
            E|-3-------------------3| <br/>
          </p>
          <p>
            Above is an example of a simple guitar tab.
            Start by playing the 3rd fret on the low E string (6th string).
            Next, play the open A string (5th string), followed by the 2nd fret on the A string.
            Continue following the tab in this manner until all notes are played.
          </p>
          <p>
            While this might take some time to get used to, with practice you'll be able to read tabs quickly and easily!
            Once you are ready, I recommend you visit one of the many sites where musicians share tabs.
            A great place to start is <a href='https://www.ultimate-guitar.com/' target='_blank' rel='noreferrer'> Ultimate Guitar</a>.
            Search for a few of your favorite songs and try playing along!
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Major Scale')}
          <p>
            Practicings songs and riffs is a great way to improve your guitar skills...
          </p>
          <div className='lesson-links'>
            <CustomLink 
              className="center" 
              to={`/scales?page=major-scale`}
              title={'Practice major scale patterns'}
            />
            <CustomLink 
              className="center" 
              to={`/music-theory#major-scale`}
              title={'Click here to learn about the major scale'}
            />
          </div>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Minor Scale')}
          <p>
            Here is the text
          </p>
          <div className='lesson-links'>
            <CustomLink 
              className="center" 
              to={`/scales?page=minor-scale`}
              title='Practice minor scale patterns'
            />
            <CustomLink 
              className="center" 
              to={`/music-theory#minor-scale`}
              title='Click here to learn about the minor scale'
            />
          </div>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Pentatonic Scale')}
          <p>
            Here is the text
          </p>
          <div className='lesson-links'>
            <CustomLink 
              className="center" 
              to={`/scales?page=minor-pentatonic`}
              title='Practice pentatonic scale patterns'
            />
            <CustomLink 
              className="center" 
              to={`/music-theory#pentatonic`}
              title='Click here to learn about the pentatonic scale'
            />
          </div>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Open Chords')}
          <p>
            Here is the text
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Barre Chords')}
          <p>
            Here is the text
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('CAGED System')}
          <p>
            Here is the text
          </p>
        </div>
      </div>
    </div>
  );
}

export default GuitarLessons;
