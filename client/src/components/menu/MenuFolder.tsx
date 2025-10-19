import './menu.css';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faCaretRight } from '@fortawesome/free-solid-svg-icons';
import CustomLink from '../CustomLink';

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

  return (
    <div className='menu-folder'>
      <div className='menu-folder-name'>
        <CustomLink
          title={props.title}
          to={props.to}
          onClick={props.onClick}
        />
        {folderOpen ?
          <FontAwesomeIcon className='icon' icon={faCaretDown} onClick={toggleOpen} /> :
          <FontAwesomeIcon className='icon' icon={faCaretRight} onClick={toggleOpen} />}
      </div>
      <div className='menu-folder-content'>
        {!folderOpen ? null : props.children}
      </div>
    </div>
  );
}