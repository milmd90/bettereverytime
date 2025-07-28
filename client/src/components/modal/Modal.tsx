import './modal.css'
import OutsideClickHandler from "../OutsideClickHandler";

interface ModalProps {
  title?: string
  messages?: string[];
  closeModal: () => void;
}

export default function Modal(props: ModalProps) {
  const title = props.title || "Login Required";
  const messages = props.messages || ["To download tabs, you need to be logged in."];
  
  return (
    <div id="modal">
      <OutsideClickHandler onOutsideClick={props.closeModal}>
        <div id="modal-content">
          <h2>{title}</h2>
          {messages.map((message, i) => {
            return <p key={i}>{message}</p>
          })}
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
