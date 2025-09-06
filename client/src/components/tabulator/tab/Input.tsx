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

  const onChangeRoot = (e: any) => {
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
  const onChangeQuality = (e: any) => {
    onChange({
      root,
      quality: e.target.value,
      shape,
      position,
      option,
      voicing,
    }, false);
  }
  const onChangeShape = (e: any) => {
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
  const onChangePosition = (e: any) => {
    onChange({
      root,
      quality,
      shape,
      position: e.target.value,
      option,
      voicing,
    });
  }
  const onChangeOption = (_e: any) => {
    onChange({
      root,
      quality,
      shape,
      position,
      option: option + 1,
      voicing: voicing > 0 ? 0 : voicing,
    });
  }
  const onChangeVoicing = (_e: any) => {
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
