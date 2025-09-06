import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowsSpin } from '@fortawesome/free-solid-svg-icons';
import { IChordParams } from './Chord';

function Input(props: {
  data: IChordParams,
  isEditing: boolean,
  onChange: (chord: IChordParams, clearHiddenStrings?: boolean) => void,
  didEditOption: boolean,
  allowIncomplete: boolean,
  toggleAllowIncomplete: () => void,
}) {
  const { data, isEditing, onChange, didEditOption, allowIncomplete, toggleAllowIncomplete } = props;
  const {
    root,
    quality,
    shape,
    position,
    option,
    voicing,
  } = data;

  const onChangeRoot = (e: React.ChangeEvent<HTMLInputElement>) => {
    let root: string = e.target.value as string;
    root = root.charAt(0).toUpperCase() + root.slice(1)
    onChange({
      root: root,
      quality,
      shape,
      position,
      option,
      voicing,
    }, false);
  }
  const onChangeQuality = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      root,
      quality: e.target.value,
      shape,
      position,
      option,
      voicing,
    }, false);
  }
  const onChangeShape = (e: React.ChangeEvent<HTMLInputElement>) => {
    const shape: string = e.target.value as string;
    onChange({
      root,
      quality,
      shape: shape.toUpperCase(),
      position,
      option,
      voicing,
    }, false);
  }
  const onChangePosition = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      root,
      quality,
      shape,
      position: e.target.value,
      option,
      voicing,
    });
  }
  const onChangeOption = (e: React.MouseEvent<HTMLButtonElement>) => {
    onChange({
      root,
      quality,
      shape,
      position,
      option: option + 1,
      voicing: voicing > 0 ? 0 : voicing,
    });
  }
  const onChangeVoicing = (e: React.MouseEvent<HTMLButtonElement>) => {
    const newVoicing = didEditOption ? 0 : voicing + 1;
    onChange({
      root,
      quality,
      shape,
      position,
      option,
      voicing: newVoicing,
    }, true);
  }

  if (!isEditing) return null;

  return (
    <div className="input-row">
      <input
        value={root}
        onChange={onChangeRoot}
      />
      <input
        value={quality}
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
        onClick={onChangeOption}
      >
        <FontAwesomeIcon className='icon' icon={faArrowsSpin} size='lg' />
      </button>
      <button
        onClick={onChangeVoicing}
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
