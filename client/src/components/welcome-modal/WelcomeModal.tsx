import './welcome-modal.css';
import Modal from '../modal/Modal';

interface WelcomeModalProps {
  onClick?: () => void;
  closeModal: () => void;
  ignoreClickSelectors?: string[];
}

export default function WelcomeModal(props: WelcomeModalProps) {

  return (
    <Modal 
      title="Welcome to Tabulator!"
      messages={[
        "If this is your first time here, I recommend watching the tutorial.",
        "Access it any time by clicking the 'Tutorial' button at the bottom right of the page.",
      ]}
      closeModal={props.closeModal}
      ignoreClickSelectors={props.ignoreClickSelectors}
    >
      <div id='welcome-modal-content'>
        <button
          className='button'
          onClick={props.closeModal}
        >
          Dismiss
        </button>
        <button
          className='button'
          onClick={props.onClick}
        >
          Tutorial
        </button>
      </div>
    </Modal>
  );
}
