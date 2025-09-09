import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowsSpin } from '@fortawesome/free-solid-svg-icons';
import { IChordParams } from './Chord';

function Input(props: {
  params: IChordParams,
  onChange: (chordUpdates: unknown) => void,
  option: number,
  onChangeOption: () => void,
  voicing: number,
  onChangeVoicing: () => void,
  allowIncomplete: boolean,
  toggleAllowIncomplete: () => void,
  isEditing: boolean,
}) {
  const { params, isEditing, onChange, allowIncomplete, toggleAllowIncomplete } = props;
  const {
    root,
    abbrev,
    shape,
    position
  } = params;

  const onChangeRoot = (e: React.ChangeEvent<HTMLInputElement>) => {
    let root: string = e.target.value as string;
    root = root.charAt(0).toUpperCase() + root.slice(1)
    onChange({
      root: root
    });
  }
  const onChangeQuality = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      quality: e.target.value,
    });
  }
  const onChangeShape = (e: React.ChangeEvent<HTMLInputElement>) => {
    const shape: string = e.target.value as string;
    onChange({
      shape: shape.toUpperCase(),
    });
  }
  const onChangePosition = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      position: e.target.value,
    });
  }

  if (!isEditing) return null;

  return (
    <div className="input-row">
      <input
        value={root}
        onChange={onChangeRoot}
      />
      <input
        value={abbrev}
        onChange={onChangeQuality}
      />
      <input
        value={shape}
        onChange={onChangeShape}
      />
      <input
        value={position}
        onChange={onChangePosition}
      />
      <button
        onClick={props.onChangeOption}
      >
        <FontAwesomeIcon className='icon' icon={faArrowsSpin} size='lg' />
      </button>
      <button
        onClick={props.onChangeVoicing}
      >
        <FontAwesomeIcon className='icon' icon={faArrowsSpin} size='lg' />
      </button>
      <div className='allow-incomplete-checkbox'>
        <input 
          type="checkbox"
          checked={allowIncomplete}
          onChange={toggleAllowIncomplete}
        />
      </div>
    </div>
  )
}

export default Input;
