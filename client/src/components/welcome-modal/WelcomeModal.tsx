// import './qualities-modal.css';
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
      closeModal={props.closeModal}
      ignoreClickSelectors={props.ignoreClickSelectors}
    >
      <button
        className='button'
        onClick={props.onClick}
      >Get Started</button>
      
    </Modal>
  );
}
