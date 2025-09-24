import './video.css'
import Modal from '../modal/Modal';
import Video from './Video';

interface ModalProps {
  title: string
  videoUrl: string
  closeModal: () => void;
  ignoreClickSelectors?: string[];
}

export default function VideoModal(props: ModalProps) {
  const title = props.title;
  
  return (
    <Modal 
      title={title}
      closeModal={props.closeModal}
      ignoreClickSelectors={props.ignoreClickSelectors}
    >
      <Video 
        videoUrl={props.videoUrl}
      />
    </Modal>
  );
}
