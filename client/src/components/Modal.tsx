import OutsideClickHandler from "./OutsideClickHandler";

interface ModalProps {
  title?: string
  messages?: string[];
  closeModal: () => void;
}

export default function Modal(props: ModalProps) {
  const title = props.title || "Upgrade Required";
  const messages = props.messages || ["To download tabs, you need to upgrade your account.", "Please visit the Profile page to upgrade."];
  return (
    <div id="modal">
      <OutsideClickHandler onOutsideClick={props.closeModal}>
        <div id="modal-content">
          <h2>{title}</h2>
          {messages.map((message) => {
              return <p>{message}</p>
            }) }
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
