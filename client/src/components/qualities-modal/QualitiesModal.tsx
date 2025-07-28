import './qualities-modal.css';
import Modal from '../modal/Modal';
import { getAllQualities, getAbbrevFromQuality } from '../../helpers/abbreviations';

interface QualitiesModalProps {
  modalOpen: boolean;
  closeModal: () => void;
}

export default function QualitiesModal(props: QualitiesModalProps) {

  const qualities = getAllQualities();

  if (props.modalOpen) {
    return (
      <Modal 
        title="Chord Types and Abreviations"
        closeModal={props.closeModal}
      >
        <div className="abbrev-modal-body">
          <div className="abbrev-modal-intro">
            <p>
              The following is a list of all the supported chord types and abbreviations.
            </p>
          </div>
          <table className="abbrev-modal-table">
            {qualities.map((quality, index) => (
              <tr key={index} className="abbrev-modal-quality">
                <td className="quality">
                  {quality}:&nbsp;
                </td>
                <td className="abbreviations">
                  {getAbbrevFromQuality(quality).join(', ')}
                </td>
              </tr>
            ))}
          </table>
        </div>
      </Modal>
    );
  }
  return null;
}
