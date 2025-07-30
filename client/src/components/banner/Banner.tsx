import './banner.css';

interface BannerProps {
  handleClick: () => void;
}

export default function Banner(props: BannerProps){
  return (
    <div className="banner">
      <p>THIS SITE IS IN DEVELOPMENT</p>
      <p>If you are interest in any of these tools, please let me know!</p>
      <button 
        className='button'
        onClick={() => {
          props.handleClick();
          window.location.href = "/about";
        }}
      >
        Contact Me
      </button>
      <button 
        className='close-button'
        onClick={props.handleClick}>
        X
      </button>
    </div>
  );
}
