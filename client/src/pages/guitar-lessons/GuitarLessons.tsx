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
          <h3>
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
                title='Scales and Arpeggios'
                to='/guitar-lessons#scales-and-arpeggios'
              />
            </li>
            <li>
              <CustomLink
                title='Chords'
                to='/guitar-lessons#chords'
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
            These free lessons start from the very beginning 
              and cover all the fundamentals you need to become a proficient guitarist.
            These lessons do assume a basic understanding of music theory.
            If any of the music theory concepts here are unfamiliar to you, 
              you may reference the music theory lessons.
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
                Here is a rough diagram of the anatomy of a guitar.
                There are two main sections of the guitar: the body and the neck.
                The body is the large, hollow part of the guitar which amplifies the sound produced by the strings.
                The neck is the long, thin part of the guitar, where we can control the pitch of the strings.
              </p>
              <p>
                Stretched across the front of the guitar are six strings, each producing a different pitch when plucked.
                Each string is connected to the guitar at two points: the bridge and the tuning pegs (or tuners).
                The bridge anchors the strings and transmits their vibrations to the body.
                The tuning pegs, located at the top of the neck is the headstock,
                  are used to tune the guitar by tightening or loosening the strings.
              </p>
            </div>
            <img className="diagram desktop" src='/images/diagrams/guitar-anatomy.png' alt='labelled guitar diagram' />
          </div>
          <img className="diagram mobile" src='/images/diagrams/guitar-anatomy.png' alt='labelled guitar diagram' />
              <p>
                While the bridge and tuners connect the strings to the guitar, 
                  there are two other components that allow the strings vibrate freely: the saddle and the nut.
                The saddle is a small straight piece on the bridge that supports the strings at the body end of the guitar.
                The nut is a similar piece on the neck with shallow slits for the strings to sit.
                When we pluck an open string, it vibrates freely between the nut and the saddle.
              </p>
              <p>
                Under the strings along the neck of the guitar is the fretboard.
                The fretboard consists of metal strips embedded along the neck called frets.
                By pressing a string down behind a fret, that string will now vibrate between that fret and the saddle.
                Changing the length of the vibrating portion of the string changes its pitch. 
                The higher up the neck we press, the higher the pitch when the string is plucked.
              </p>
              <p>
                There are two main types of guitars: acoustic and electric.
                Acoustic guitars have a hollow body that amplifies the sound of the strings naturally.
                The hole in the body used to amplify the sound is called (not surpisingly) the soundhole.
                Electric guitars on the other hand, have a solid body and use electronic pickups to capture the string vibrations 
                  and amplify them through an external amplifier.
              </p>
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
          <div className='row'>
            <p className='tab-excerpt monospace'>
              e|----------------------| <br/>
              B|----------------------| <br/>
              G|-----------0----------| <br/>
              D|-------0-2---2-0------| <br/>
              A|---0-2-----------2-0--| <br/>
              E|-3-------------------3| <br/>
            </p>
            <p>
              To the left is an example of a simple guitar tab.
              Start by playing the 3rd fret on the low E string (6th string).
              Next, play the open A string (5th string), followed by the 2nd fret on the A string.
              Continue following the tab in this manner until all notes are played.
            </p>
          </div>
          <p>
            While this might take some time to get used to, with practice you'll be able to read tabs quickly and easily!
            Once you are ready, I recommend you visit one of the many sites where musicians share tabs.
            A great place to start is <a href='https://www.ultimate-guitar.com/' target='_blank' rel='noreferrer'> Ultimate Guitar</a>.
            Search for a few of your favorite songs and try playing along!
          </p>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Scales and Arpeggios')}
          <p>
            Practicing songs and riffs is a great place to start learning guitar.
            As you learning more songs, you will start to notice certain patterns.
            By practicing these underlying patterns, we can build the skills that 
              will help us to move beyond learning songs note by note.
          </p>
          <p>
            The table below lists many of these common patterns: scales and arpeggios.
            Each scale and arpeggio has links to both a practice page and a theory page.
            On each practice page, you will find 6 different shapes for playing that scale or arpeggio.
            Practice each shape in all 12 keys using the dropdowns at the top of the practice page.
          </p>
          <div id='scales-and-arpeggios-table' className='center'>
            <table>
              <tbody>
                <tr>
                  <td className='pattern-column'>
                    Major Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-scale`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#major-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Major Pentatonic Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-pentatonic`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#pentatonic-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Major Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#major-arpeggio`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Major 7th Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=major-7-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#major-7-arpeggio`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-scale`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#minor-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor Pentatonic Scale
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-pentatonic`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#pentatonic-scale`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#minor-arpeggio`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
                <tr>
                  <td className='pattern-column'>
                    Minor 7th Arpeggio
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/scales?page=minor-7-arpeggio`}
                      title='Practice'
                    />
                  </td>
                  <td>
                    <CustomLink 
                      className="center" 
                      to={`/music-theory#minor-7-arpeggio`}
                      title={'Theory'}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('Chords')}
        </div>
        <div className='item left'>
          {getGuitarLessonHeader('CAGED System')}
        </div>
      </div>
    </div>
  );
}

export default GuitarLessons;
