import './menu.css';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import MenuFolder from './MenuFolder';

function Menu(props: {
  open: boolean,
  onClick: () => void,
}) {

  // Scroll to adjust for fixed header
  const customScroll = (el) => {
    const offset = 65; // Adjust this value for desired offset in pixels
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = el.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth" // For smooth scrolling
    });
  };

  return (
    <div id="menu" className={`${props.open ? 'show' : 'hide'}`}>
      <Link to='/' id='menu-home' className='menu-item' onClick={props.onClick}>
        Home
      </Link>
      <Link to='/about' id='menu-about' className='menu-item' onClick={props.onClick}>
        About
      </Link>
      <Link to='/tabulator' id='menu-tabulator' className='menu-item' onClick={props.onClick}>
        Tabulator
      </Link>
      <Link to='/scales' id='menu-scales' className='menu-item' onClick={props.onClick}>
        Guitar Scale Patterns
      </Link>
      <MenuFolder
        title='Music Theory'
        to='/music-theory#sound'
        onClick={props.onClick}
      >
        <MenuFolder
          title='Pitch & Intervals'
          to='/music-theory#sound'
          onClick={props.onClick}
        >
          <HashLink to='/music-theory#sound' className='menu-item' scroll={customScroll} onClick={props.onClick}>
            Sound
          </HashLink>
          <HashLink to='/music-theory#pitch' className='menu-item' onClick={props.onClick}>
            Pitch
          </HashLink>
          <HashLink to='/music-theory#notes' className='menu-item' onClick={props.onClick}>
            Notes
          </HashLink>
          <HashLink to='/music-theory#octaves' className='menu-item' onClick={props.onClick}>
            Octaves
          </HashLink>
          <HashLink to='/music-theory#intervals' className='menu-item' onClick={props.onClick}>
            Intervals
          </HashLink>
          <HashLink to='/music-theory#harmonic-equivalence' className='menu-item' onClick={props.onClick}>
            Harmonic Equivalence
          </HashLink>
        </MenuFolder>
        <MenuFolder
          title='Scales & Key'
          to='/music-theory#chromatic-scale'
          onClick={props.onClick}
        >
          <HashLink to='/music-theory#chromatic-scale' className='menu-item' onClick={props.onClick}>
            Chromatic Sale
          </HashLink>
          <HashLink to='/music-theory#major-scale' className='menu-item' onClick={props.onClick}>
            Major Scale
          </HashLink>
          <HashLink to='/music-theory#key' className='menu-item' onClick={props.onClick}>
            Key
          </HashLink>
          <HashLink to='/music-theory#sheet-music' className='menu-item' onClick={props.onClick}>
            Sheet Music
          </HashLink>
          <HashLink to='/music-theory#circle-of-fifths' className='menu-item' onClick={props.onClick}>
            Circle of Fifths
          </HashLink>
          <HashLink to='/music-theory#minor-scale' className='menu-item' onClick={props.onClick}>
            Minor Scale
          </HashLink>
        </MenuFolder>
        <MenuFolder
          title='Chords'
          to='/music-theory#chords'
          onClick={props.onClick}
        >
          <HashLink to='/music-theory#chords' className='menu-item' onClick={props.onClick}>
            Chords
          </HashLink>
        </MenuFolder>
      </MenuFolder>
    </div>
  );
}

export default Menu;
