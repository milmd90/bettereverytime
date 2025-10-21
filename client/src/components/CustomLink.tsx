import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

function CustomLink(props: {
  className?: string,
  title: string,
  to: string,
  onClick?: () => void,
}) {

// Scroll to adjust for fixed header
const customScroll = (el) => {
  const offset = 65; // Adjust this value for desired offset in pixels
  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = el.getBoundingClientRect().top;
  const elementPosition = elementRect - bodyRect;
  const offsetPosition = elementPosition - offset;

  setTimeout(() => {
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth" // For smooth scrolling
    });
  }, 50);
  //Delay to allow time for the page to render images before scrolling
};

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
        className={`custom-link ${props.className || ''}`} 
        to={props.to} 
        onClick={props.onClick}
      >
        {props.title}
      </Link>
    );
  }
}

export default CustomLink;