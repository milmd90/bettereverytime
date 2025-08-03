import './menu.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faCaretRight } from '@fortawesome/free-solid-svg-icons';

export default function MenuFolder(props: {
  title: string,
  children?: React.ReactNode,
  onClick: () => void,
}) {

  const [folderOpen, setFolderOpen] = useState(false);

  const toggleOpen = () => {
    setFolderOpen(!folderOpen);
  } 

  const getSubItems = () => {
    if (!folderOpen) return null;
    return <>
      <HashLink to='/music-theory#sound' className='menu-item category-item' onClick={props.onClick}>
        Sound
      </HashLink>
      <HashLink to='/music-theory#pitch' className='menu-item category-item' onClick={props.onClick}>
        Pitch
      </HashLink>
      <HashLink to='/music-theory#notes' className='menu-item category-item' onClick={props.onClick}>
        Notes
      </HashLink>
      <HashLink to='/music-theory#octaves' className='menu-item category-item' onClick={props.onClick}>
        Octaves
      </HashLink>
      <HashLink to='/music-theory#intervals' className='menu-item category-item' onClick={props.onClick}>
        Intervals
      </HashLink>
      <HashLink to='/music-theory#harmonic-equivalence' className='menu-item category-item' onClick={props.onClick}>
        Harmonic Equivalence
      </HashLink>
      <HashLink to='/music-theory#chromatic-scale' className='menu-item category-item' onClick={props.onClick}>
        Chromatic Sale
      </HashLink>
      <HashLink to='/music-theory#major-scale' className='menu-item category-item' onClick={props.onClick}>
        Major Scale
      </HashLink>
      <HashLink to='/music-theory#key' className='menu-item category-item' onClick={props.onClick}>
        Key
      </HashLink>
      <HashLink to='/music-theory#sheet-music' className='menu-item category-item' onClick={props.onClick}>
        Sheet Music
      </HashLink>
      <HashLink to='/music-theory#circle-of-fifths' className='menu-item category-item' onClick={props.onClick}>
        Circle of Fifths
      </HashLink>
      <HashLink to='/music-theory#minor-scale' className='menu-item category-item' onClick={props.onClick}>
        Minor Scale
      </HashLink>
      <HashLink to='/music-theory#chords' className='menu-item category-item' onClick={props.onClick}>
        Chords
      </HashLink>
      {props.children}
    </>
  }

  return (
    <div id='music-theory' className='menu-group'>
      <div className='menu-item menu-category'>
        <Link to='/music-theory' onClick={props.onClick}>
          {props.title}
        </Link>
        {folderOpen ?
          <FontAwesomeIcon id='menu-dropdown' className='icon' icon={faCaretDown} onClick={toggleOpen} /> :
          <FontAwesomeIcon id='menu-dropdown' className='icon' icon={faCaretRight} onClick={toggleOpen} />}
      </div>
      {getSubItems()}
    </div>
  );
}