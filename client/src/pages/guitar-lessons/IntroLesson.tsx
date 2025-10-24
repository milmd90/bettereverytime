import '../../components/lessons/lessons.css';
import { getSectionHeader } from '../../helpers/lessons';
import CustomLink from '../../components/CustomLink';

function IntroLesson(): React.ReactElement {
  const getIntroLessonHeader = (title: string, section?: string) => {
    return getSectionHeader(title, 'intro-to-guitar', (section || title));
  }

  return (
    <div id='intro-guitar-lesson' className="lesson page center">
      <h2>Introduction to Guitar</h2>
      <div className='column narrow'>
        <div className='item left'>
          {getIntroLessonHeader('Introduction')}
          <p>
            Welcome to Better Every Time guitar lessons!
            These free lessons start from the very beginning 
              and cover all the fundamentals you need to become a proficient guitarist.
            These lessons do assume a basic understanding of music theory.
            If any of the music theory concepts here are unfamiliar to you, 
              please reference these music theory lessons.
          </p>
          <div className='lesson-links'>
            <CustomLink 
              className="center" 
              to={`/lessons/music-theory`}
              title='Click here to learn about music theory'
            />
          </div>
        </div>
        <div className='item left'>
        {getIntroLessonHeader('Guitar Anatomy')}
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
            <img className="diagram desktop" src='/images/diagrams/guitar-anatomy-labelled.png' alt='labelled guitar diagram' />
          </div>
          <img className="diagram mobile" src='/images/diagrams/guitar-anatomy-labelled.png' alt='labelled guitar diagram' />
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
          {getIntroLessonHeader('Reading Tabs')}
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
      </div>
    </div>
  );
}

export default IntroLesson;
