import './video.css'
import OutsideClickHandler from "../OutsideClickHandler";
import Video from './Video';

interface ModalProps {
  title: string
  videoUrl: string
  closeModal: () => void;
  ignoreClickSelectors?: string[];
}

export default function Modal(props: ModalProps) {
  const title = props.title;
  
  return (
    <div id="modal">
      <OutsideClickHandler 
        onOutsideClick={props.closeModal}
        ignoreClickSelectors={props.ignoreClickSelectors}
      >
        <div id="modal-content">
          <h3>{title}</h3>
          <Video 
            videoUrl={props.videoUrl}
          />
          <button
            className='button'
            onClick={props.closeModal}
          >
            Close
          </button>
        </div>
      </OutsideClickHandler>
    </div>
  );
}
