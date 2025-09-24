import { hasLocalFlag, TESTING_FLAG } from '../../../utils/localHostHelper';
import Modal from '../../modal/Modal';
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
      {hasLocalFlag(TESTING_FLAG) 
      ? <Video 
        videoUrl={props.videoUrl}
        width={props.width}
        height={props.height}
      /> 
      : "Tutorial in development"}
    </Modal>
  );
}
