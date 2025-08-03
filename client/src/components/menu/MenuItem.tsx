import './menu.css';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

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