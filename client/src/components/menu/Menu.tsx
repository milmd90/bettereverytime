import './menu.css';
import { Link } from 'react-router-dom';
import MenuFolder from './MenuFolder';

function Menu(props: {
  open: boolean,
  onClick: () => void,
}) {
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
        title={'Music Theory'}
        onClick={props.onClick}
      ></MenuFolder>
    </div>
  );
}

export default Menu;
