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
        to='/lessons'
        onClick={props.onClick}
      >
        <CustomLink
          title='Introduction'
          to='/lessons/intro-to-guitar'
          onClick={props.onClick}
        />
        <CustomLink
          title='Scales and Arpeggios'
          to='/lessons/scales-and-arpeggios'
          onClick={props.onClick}
        />
        <CustomLink
          title='CAGED System'
          to='/lessons/caged-system'
          onClick={props.onClick}
        />
      </MenuFolder>
      <MenuFolder
        title='Music Theory'
        to='/lessons/music-theory#'
        onClick={props.onClick}
      >
        <MenuFolder
          title='Pitch & Intervals'
          to='/lessons/music-theory#sound'
          onClick={props.onClick}
        >
          <CustomLink
            title='Sound'
            to='/lessons/music-theory#sound'
            onClick={props.onClick}
          />
          <CustomLink
            title='Pitch'
            to='/lessons/music-theory#pitch'
            onClick={props.onClick}
          />
          <CustomLink
            title='Notes'
            to='/lessons/music-theory#notes'
            onClick={props.onClick}
          />
          <CustomLink
            title='Octaves'
            to='/lessons/music-theory#octaves'
            onClick={props.onClick}
          />
          <CustomLink
            title='Intervals'
            to='/lessons/music-theory#intervals'
            onClick={props.onClick}
          />
          <CustomLink
            title='Harmonic Equivalence'
            to='/lessons/music-theory#harmonic-equivalence'
            onClick={props.onClick}
          />
        </MenuFolder>
        <MenuFolder
          title='Scales & Key'
          to='/lessons/music-theory#chromatic-scale'
          onClick={props.onClick}
        >
          <CustomLink
            title='Chromatic Scale'
            to='/lessons/music-theory#chromatic-scale'
            onClick={props.onClick}
          />
          <CustomLink
            title='Major Scale'
            to='/lessons/music-theory#major-scale'
            onClick={props.onClick}
          />
          <CustomLink
            title='More Intervals'
            to='/lessons/music-theory#more-intervals'
            onClick={props.onClick}
          />
          <CustomLink
            title='Sheet Music'
            to='/lessons/music-theory#sheet-music'
            onClick={props.onClick}
          />
          <CustomLink
            title='Key'
            to='/lessons/music-theory#key'
            onClick={props.onClick}
          />
          <CustomLink
            title='Why C major?'
            to='/lessons/music-theory#why-c-major'
            onClick={props.onClick}
          />
          <CustomLink
            title='Exploring of Keys'
            to='/lessons/music-theory#exploring-other-keys'
            onClick={props.onClick}
          />
          <CustomLink
            title='Circle of Fifths'
            to='/lessons/music-theory#circle-of-fifths'
            onClick={props.onClick}
          />
          <CustomLink
            title='Minor Scale'
            to='/lessons/music-theory#minor-scale'
            onClick={props.onClick}
          />
          <CustomLink
            title='Relative Minor'
            to='/lessons/music-theory#relative-minor'
            onClick={props.onClick}
          />
          <CustomLink
            title='Pentatonic Scale'
            to='/lessons/music-theory#pentatonic-scale'
            onClick={props.onClick}
          />
        </MenuFolder>
        <MenuFolder
          title='Chords'
          to='/lessons/music-theory#chords'
          onClick={props.onClick}
        >
          <CustomLink
            title='Chords'
            to='/lessons/music-theory#chords'
            onClick={props.onClick}
          />
          <CustomLink
            title='Arpeggios'
            to='/lessons/music-theory#arpeggios'
            onClick={props.onClick}
          />
          <CustomLink
            title='Minor Chords'
            to='/lessons/music-theory#minor-chords'
            onClick={props.onClick}
          />
          <CustomLink
            title='Diatonic Chords'
            to='/lessons/music-theory#diatonic-chords'
            onClick={props.onClick}
          />
          <CustomLink
            title='Seventh Chords'
            to='/lessons/music-theory#seventh-chords'
            onClick={props.onClick}
          />
          {/* <CustomLink
            title='Roman Numeral System'
            to='/lessons/music-theory#roman-numerals'
            onClick={props.onClick}
          /> */}
          {/* <CustomLink
            title='Chord Progressions'
            to='/lessons/music-theory#chord-progressions'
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
