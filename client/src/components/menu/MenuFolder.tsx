import './menu.css';
import { useState } from 'react';
import { HashLink } from 'react-router-hash-link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faCaretRight } from '@fortawesome/free-solid-svg-icons';

export default function MenuFolder(props: {
  title: string,
  to: string,
  onClick: () => void,
  children?: React.ReactNode,
}) {

  const [folderOpen, setFolderOpen] = useState(false);

  const toggleOpen = () => {
    setFolderOpen(!folderOpen);
  } 

  const getSubItems = () => {
    if (!folderOpen) return null;
    return props.children;
  }

  return (
    <div className='menu-group'>
      <div className='menu-item menu-category'>
        <HashLink to={props.to} onClick={props.onClick}>
          {props.title}
        </HashLink>
        {folderOpen ?
          <FontAwesomeIcon className='menu-dropdown icon' icon={faCaretDown} onClick={toggleOpen} /> :
          <FontAwesomeIcon className='menu-dropdown icon' icon={faCaretRight} onClick={toggleOpen} />}
      </div>
      {getSubItems()}
    </div>
  );
}