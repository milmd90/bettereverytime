import './abbrev-modal.css';
import Modal from '../modal/Modal';

interface AbbrevModalProps {
  modalOpen: boolean;
  closeModal: () => void;
}

export default function AbbrevModal(props: AbbrevModalProps) {

  if (props.modalOpen) {
    return (
      <Modal 
        title="Chord Types and Abreviations"
        closeModal={props.closeModal}
      >
        Testing
      </Modal>
    );
  }
  return null;
}