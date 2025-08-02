import './qualities-modal.css';
import Modal from '../modal/Modal';
import { getAllQualities, getAbbrevFromQuality } from '../../helpers/abbreviations';

interface QualitiesModalProps {
  closeModal: () => void;
  ignoreClickSelectors?: string[];
}

export default function QualitiesModal(props: QualitiesModalProps) {

  const qualities = getAllQualities();

  return (
    <Modal 
      title="Chord Qualities and Abreviations"
      closeModal={props.closeModal}
      ignoreClickSelectors={props.ignoreClickSelectors}
    >
      <div className="abbrev-modal-body">
        <div className="abbrev-modal-intro">
          <p>
            The following is a list of some of the supported chords and abbreviations.
          </p>
        </div>
        <table className="abbrev-modal-table">
          <tbody>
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
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
