import './tutorial.css';
// import Suggestion from '../../suggestion/Suggestion';

function Tutorial(props: {
  onClick: () => void,
}) {
  return (
    <button
      id='tutorial-button'
      className='button'
      onClick={props.onClick}
    >
      {/* <Suggestion
        message='Watch Tutorial'
        onClick={props.onClick}
        onDismiss={props.onDismiss}
      /> */}
      Tutorial
    </button>
  );
}

export default Tutorial;
