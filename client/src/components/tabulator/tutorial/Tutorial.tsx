import './tutorial.css';

function Tutorial(props: {
  onClick: () => void,
}) {
  return (
      <button
        id='tutorial-button'
        className='button'
        onClick={props.onClick}
      >
        Tutorial
      </button>
  );
}

export default Tutorial;
