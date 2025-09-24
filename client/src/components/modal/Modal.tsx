import './modal.css'
import OutsideClickHandler from "../OutsideClickHandler";

interface ModalProps {
  title: string
  messages?: string[];
  children?: React.ReactNode;
  closeModal: () => void;
  showCloseButton?: boolean;
  ignoreClickSelectors?: string[];
}

export default function Modal(props: ModalProps) {
  const title = props.title;
  const messages = props.messages || [];
  
  return (
    <div id="modal">
      <OutsideClickHandler 
        onOutsideClick={props.closeModal}
        ignoreClickSelectors={props.ignoreClickSelectors}
      >
        <div id="modal-content">
          <h3>{title}</h3>
          {messages.map((message, i) => {
            return <p key={i}>{message}</p>
          })}
          {props.children}
          {props.showCloseButton && <button
            className='button'
            onClick={props.closeModal}
          >
            Close
          </button>}
        </div>
      </OutsideClickHandler>
    </div>
  );
}
