import './menu.css';
import MenuFolder from './MenuFolder';
import MenuItem from './MenuItem';

function Menu(props: {
  open: boolean,
  onClick: () => void,
}) {

  return (
    <div id="menu" className={`${props.open ? 'show' : 'hide'}`}>
      <MenuItem
        title='Home'
        to='/'
        onClick={props.onClick}
      />
      <MenuItem
        title='Tabulator'
        to='/tabulator'
        onClick={props.onClick}
      />
      <MenuItem
        title='Guitar Scale Patterns'
        to='/scales'
        onClick={props.onClick}
      />
      <MenuFolder
        title='Guitar Lessons'
        to='/guitar-lessons'
        onClick={props.onClick}
      >
        <MenuItem
          title='Introduction'
          to='/guitar-lessons#introduction'
          onClick={props.onClick}
        />
        <MenuItem
          title='Guitar Anatomy'
          to='/guitar-lessons#guitar-anatomy'
          onClick={props.onClick}
        />
        <MenuItem
          title='Reading Tabs'
          to='/guitar-lessons#reading-tabs'
          onClick={props.onClick}
        />
        <MenuItem
          title='Playing Notes'
          to='/guitar-lessons#playing-notes'
          onClick={props.onClick}
        />
        <MenuItem
          title='Major Scale'
          to='/guitar-lessons#major-scale'
          onClick={props.onClick}
        />
        <MenuItem
          title='Minor Scale'
          to='/guitar-lessons#minor-scale'
          onClick={props.onClick}
        />
        <MenuItem
          title='Pentatonic Scale'
          to='/guitar-lessons#pentatonic-scale'
          onClick={props.onClick}
        />
        <MenuItem
          title='Open Chords'
          to='/guitar-lessons#open-chords'
          onClick={props.onClick}
        />
        <MenuItem
          title='Barre Chords'
          to='/guitar-lessons#barre-chords'
          onClick={props.onClick}
        />
        <MenuItem
          title='CAGED System'
          to='/guitar-lessons#caged'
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
          <MenuItem
            title='Sound'
            to='/music-theory#sound'
            onClick={props.onClick}
          />
          <MenuItem
            title='Pitch'
            to='/music-theory#pitch'
            onClick={props.onClick}
          />
          <MenuItem
            title='Notes'
            to='/music-theory#notes'
            onClick={props.onClick}
          />
          <MenuItem
            title='Octaves'
            to='/music-theory#octaves'
            onClick={props.onClick}
          />
          <MenuItem
            title='Intervals'
            to='/music-theory#intervals'
            onClick={props.onClick}
          />
          <MenuItem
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
          <MenuItem
            title='Chromatic Scale'
            to='/music-theory#chromatic-scale'
            onClick={props.onClick}
          />
          <MenuItem
            title='Major Scale'
            to='/music-theory#major-scale'
            onClick={props.onClick}
          />
          <MenuItem
            title='More Intervals'
            to='/music-theory#more-intervals'
            onClick={props.onClick}
          />
          <MenuItem
            title='Sheet Music'
            to='/music-theory#sheet-music'
            onClick={props.onClick}
          />
          <MenuItem
            title='Key'
            to='/music-theory#key'
            onClick={props.onClick}
          />
          <MenuItem
            title='Why C major?'
            to='/music-theory#why-c-major'
            onClick={props.onClick}
          />
          <MenuItem
            title='Exploring of Keys'
            to='/music-theory#exploring-other-keys'
            onClick={props.onClick}
          />
          <MenuItem
            title='Circle of Fifths'
            to='/music-theory#circle-of-fifths'
            onClick={props.onClick}
          />
          <MenuItem
            title='Minor Scale'
            to='/music-theory#minor-scale'
            onClick={props.onClick}
          />
          <MenuItem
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
          <MenuItem
            title='Chords'
            to='/music-theory#chords'
            onClick={props.onClick}
          />
          <MenuItem
            title='Minor Chords'
            to='/music-theory#minor-chords'
            onClick={props.onClick}
          />
          <MenuItem
            title='Diatonic Chords'
            to='/music-theory#diatonic-chords'
            onClick={props.onClick}
          />
          <MenuItem
            title='Seventh Chords'
            to='/music-theory#seventh-chords'
            onClick={props.onClick}
          />
          {/* <MenuItem
            title='Roman Numeral System'
            to='/music-theory#roman-numerals'
            onClick={props.onClick}
          /> */}
          {/* <MenuItem
            title='Chord Progressions'
            to='/music-theory#chord-progressions'
            onClick={props.onClick}
          /> */}
        </MenuFolder>
        {/* <MenuFolder
          title='Timbre'
          to='/music-theory#timbre'
          onClick={props.onClick}
        >
          <MenuItem
            title='Timbre'
            to='/music-theory#timbre'
            onClick={props.onClick}
          />
        </MenuFolder> */}
      </MenuFolder>
      <MenuItem
        title='About'
        to='/about'
        onClick={props.onClick}
      />
    </div>
  );
}

export default Menu;
