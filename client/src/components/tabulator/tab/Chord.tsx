import { useState } from 'react';
import Display from './Display';
import Input from './Input';
import { IChord, ITab } from '../../../helpers/common';

export interface IChordParams {
  root: string,
  quality: string,
  shape: string,
  position: string,
  option: number,
  voicing: number,
}

function Chord(props: {
  allowMissing: boolean,
  showColors: boolean,
  isEditing: boolean,
  onChange: (data: ITab) => void
}) {
  const [data, setData] = useState<IChordParams>({
    root: '',
    quality: '',
    shape: '',
    position: '',
    option: 0,
    voicing: 0,
  });

  return (
    <div className="chord">
      <Display
        data={data}
        allowMissing={props.allowMissing}
        showColors={props.showColors}
        onChange={props.onChange}
      />
      <Input
        data={data}
        isEditing={props.isEditing}
        onChange={(data) => setData(data)}
      />
    </div>
  );
}

export default Chord;
