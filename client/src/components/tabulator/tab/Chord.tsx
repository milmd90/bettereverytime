import { useEffect, useState } from 'react';
import Display from './Display';
import Input from './Input';
import { ITab } from '../../../helpers/common';

export interface IChordParams {
  root: string,
  quality: string,
  shape: string,
  position: string,
  option: number,
  voicing: number,
}

function Chord(props: {
  showColors: boolean,
  isEditing: boolean,
  onChange: (data: ITab) => void
}) {
  const [allowIncomplete, setallowIncomplete] = useState<boolean>(false);
  const [hiddenStrings, setHiddenStrings] = useState([]);
  const [data, setData] = useState<IChordParams>({
    root: '',
    quality: '',
    shape: '',
    position: '',
    option: 0,
    voicing: 0,
  });

  useEffect(() => {
    setData({
      root: data.root,
      quality: data.quality,
      shape: data.shape,
      position: data.position,
      option: 0,
      voicing: 0,
    });
  }, [data.root, data.quality, data.shape, data.position, allowIncomplete])

  function handleCellClick(string) {
    function removeItemOnce(arr, value) {
      const index = arr.indexOf(value);
      if (index > -1) {
        arr.splice(index, 1);
      }
      return arr;
    }

    return () => {
      const newHiddenStrings = [...hiddenStrings];
      if (newHiddenStrings.includes(string)) {
        setHiddenStrings(removeItemOnce(newHiddenStrings, string))
      } else {
        setHiddenStrings([...newHiddenStrings, string])
      }
    }
  }

  return (
    <div className="chord">
      <Display
        data={data}
        allowIncomplete={allowIncomplete}
        showColors={props.showColors}
        hiddenStrings={hiddenStrings}
        handleCellClick={handleCellClick}
        onChange={props.onChange}
      />
      <Input
        data={data}
        isEditing={props.isEditing}
        onChange={(data) => setData(data)}
        allowIncomplete={allowIncomplete}
        toggleAllowIncomplete={() => setallowIncomplete(!allowIncomplete)}
      />
    </div>
  );
}

export default Chord;
