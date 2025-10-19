import './menu.css';
import MenuFolder from './MenuFolder';
import CustomLink from '../CustomLink';

function Menu(props: {
  open: boolean,
  onClick: () => void,
}) {

  return (
    <div id="menu" className={`${props.open ? 'show' : 'hide'}`}>
      <CustomLink
        title='Home'
        to='/'
        onClick={props.onClick}
      />
      <CustomLink
        title='Tabulator'
        to='/tabulator'
        onClick={props.onClick}
      />
      <CustomLink
        title='Guitar Scale Patterns'
        to='/scales'
        onClick={props.onClick}
      />
      <MenuFolder
        title='Guitar Lessons'
        to='/guitar-lessons'
        onClick={props.onClick}
      >
        <CustomLink
          title='Introduction'
          to='/guitar-lessons#introduction'
          onClick={props.onClick}
        />
        <CustomLink
          title='Guitar Anatomy'
          to='/guitar-lessons#guitar-anatomy'
          onClick={props.onClick}
        />
        <CustomLink
          title='Reading Tabs'
          to='/guitar-lessons#reading-tabs'
          onClick={props.onClick}
        />
        <CustomLink
          title='Major Scale'
          to='/guitar-lessons#major-scale'
          onClick={props.onClick}
        />
        <CustomLink
          title='Minor Scale'
          to='/guitar-lessons#minor-scale'
          onClick={props.onClick}
        />
        <CustomLink
          title='Pentatonic Scale'
          to='/guitar-lessons#pentatonic-scale'
          onClick={props.onClick}
        />
        <CustomLink
          title='Open Chords'
          to='/guitar-lessons#open-chords'
          onClick={props.onClick}
        />
        <CustomLink
          title='Barre Chords'
          to='/guitar-lessons#barre-chords'
          onClick={props.onClick}
        />
        <CustomLink
          title='CAGED System'
          to='/guitar-lessons#caged-system'
          onClick={props.onClick}
        />
      </MenuFolder>
      <MenuFolder
        title='Music Theory'
        to='/music-theory#'
        onClick={props.onClick}
      >
        <MenuFolder
          title='Pitch & Intervals'
          to='/music-theory#sound'
          onClick={props.onClick}
        >
          <CustomLink
            title='Sound'
            to='/music-theory#sound'
            onClick={props.onClick}
          />
          <CustomLink
            title='Pitch'
            to='/music-theory#pitch'
            onClick={props.onClick}
          />
          <CustomLink
            title='Notes'
            to='/music-theory#notes'
            onClick={props.onClick}
          />
          <CustomLink
            title='Octaves'
            to='/music-theory#octaves'
            onClick={props.onClick}
          />
          <CustomLink
            title='Intervals'
            to='/music-theory#intervals'
            onClick={props.onClick}
          />
          <CustomLink
            title='Harmonic Equivalence'
            to='/music-theory#harmonic-equivalence'
            onClick={props.onClick}
          />
        </MenuFolder>
        <MenuFolder
          title='Scales & Key'
          to='/music-theory#chromatic-scale'
          onClick={props.onClick}
        >
          <CustomLink
            title='Chromatic Scale'
            to='/music-theory#chromatic-scale'
            onClick={props.onClick}
          />
          <CustomLink
            title='Major Scale'
            to='/music-theory#major-scale'
            onClick={props.onClick}
          />
          <CustomLink
            title='More Intervals'
            to='/music-theory#more-intervals'
            onClick={props.onClick}
          />
          <CustomLink
            title='Sheet Music'
            to='/music-theory#sheet-music'
            onClick={props.onClick}
          />
          <CustomLink
            title='Key'
            to='/music-theory#key'
            onClick={props.onClick}
          />
          <CustomLink
            title='Why C major?'
            to='/music-theory#why-c-major'
            onClick={props.onClick}
          />
          <CustomLink
            title='Exploring of Keys'
            to='/music-theory#exploring-other-keys'
            onClick={props.onClick}
          />
          <CustomLink
            title='Circle of Fifths'
            to='/music-theory#circle-of-fifths'
            onClick={props.onClick}
          />
          <CustomLink
            title='Minor Scale'
            to='/music-theory#minor-scale'
            onClick={props.onClick}
          />
          <CustomLink
            title='Relative Minor'
            to='/music-theory#relative-minor'
            onClick={props.onClick}
          />
        </MenuFolder>
        <MenuFolder
          title='Chords'
          to='/music-theory#chords'
          onClick={props.onClick}
        >
          <CustomLink
            title='Chords'
            to='/music-theory#chords'
            onClick={props.onClick}
          />
          <CustomLink
            title='Minor Chords'
            to='/music-theory#minor-chords'
            onClick={props.onClick}
          />
          <CustomLink
            title='Diatonic Chords'
            to='/music-theory#diatonic-chords'
            onClick={props.onClick}
          />
          <CustomLink
            title='Seventh Chords'
            to='/music-theory#seventh-chords'
            onClick={props.onClick}
          />
          {/* <CustomLink
            title='Roman Numeral System'
            to='/music-theory#roman-numerals'
            onClick={props.onClick}
          /> */}
          {/* <CustomLink
            title='Chord Progressions'
            to='/music-theory#chord-progressions'
            onClick={props.onClick}
          /> */}
        </MenuFolder>
      </MenuFolder>
      <CustomLink
        title='About'
        to='/about'
        onClick={props.onClick}
      />
    </div>
  );
}

export default Menu;
