import './video.css'
import Modal from '../modal/Modal';
import Video from './Video';

interface VideoModalProps {
  title: string
  videoUrl: string
  width?: number;
  height?: number;
  closeModal: () => void;
  ignoreClickSelectors?: string[];
}

export default function VideoModal(props: VideoModalProps) {
  const title = props.title;
  
  return (
    <Modal 
      title={title}
      closeModal={props.closeModal}
      ignoreClickSelectors={props.ignoreClickSelectors}
    >
      <Video 
        videoUrl={props.videoUrl}
        width={props.width}
        height={props.height}
      />
    </Modal>
  );
}
