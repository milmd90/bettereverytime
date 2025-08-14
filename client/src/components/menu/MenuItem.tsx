import './menu.css';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { customScroll } from '../../helpers/page';

function MenuItem(props: {
  title: string,
  to: string,
  onClick: () => void,
}) {
  if (props.to.includes('#')) {
    return (
      <HashLink to={props.to} className='menu-item' onClick={props.onClick} scroll={customScroll} >
        {props.title}
      </HashLink>
    );
  } else {
    // If no hash, use Link
    return (
      <Link to={props.to} className='menu-item' onClick={props.onClick}>
        {props.title}
      </Link>
    );
  }
}

export default MenuItem;