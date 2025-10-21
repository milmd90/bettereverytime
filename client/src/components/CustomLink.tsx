import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { customScroll } from '../helpers/lessons';

function CustomLink(props: {
  className?: string,
  title: string,
  to: string,
  onClick?: () => void,
}) {
  if (props.to.includes('#')) {
    return (
      <HashLink 
        className={`custom-link ${props.className || ''}`} 
        to={props.to} 
        onClick={props.onClick} 
        scroll={customScroll} 
      >
        {props.title}
      </HashLink>
    );
  } else {
    // If no hash, use Link
    return (
      <Link 
        className={`custom-link ${props.className}`} 
        to={props.to} 
        onClick={props.onClick}
      >
        {props.title}
      </Link>
    );
  }
}

export default CustomLink;