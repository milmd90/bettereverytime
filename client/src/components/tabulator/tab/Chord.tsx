import { useState } from 'react';
import Display from './Display';
import Input from './Input';
import { 
  ITab,
  convertChordsToTabs,
  createChordVariations,
  updateChordsWithPosition,
  sortChordsByLowest
} from '../../../helpers/common';
import { useQuery } from '@apollo/client';
import { QUERY_CHORDS } from '../../../utils/queries';
import {
  getQualityFromAbbrev
} from '../../../helpers/abbreviations';

export interface IChordParams {
  root: string,
  abbrev: string,
  shape: string,
  position: string,
}

function Chord(props: {
  showColors: boolean,
  onChange: (data: ITab) => void
  isEditing: boolean,
}) {
  const [params, setParams] = useState<IChordParams>({
    root: '',
    abbrev: '',
    shape: '',
    position: '',
  });
  const [option, setOption] = useState(0);
  const [voicing, setVoicing] = useState(0);
  const [didEditVoicing, setDidEditVoicing] = useState(false);
  const [hiddenStrings, setHiddenStrings] = useState([]);
  const [allowIncomplete, setAllowIncomplete] = useState<boolean>(false);

  // function removeHiddenStrings(chord: IChord, hiddenStrings: string[]) {
  //   strings.forEach(string => {
  //     if (hiddenStrings.includes(string)) {
  //       chord[string] = null 
  //     }
  //   })

  //   return chord;
  // }

  function handleCellClick(string) {
    function removeItemOnce(arr, value) {
      const index = arr.indexOf(value);
      if (index > -1) {
        arr.splice(index, 1);
      }
      return arr;
    }

    return () => {
      setDidEditVoicing(true);
      const newHiddenStrings = [...hiddenStrings];
      if (newHiddenStrings.includes(string)) {
        setHiddenStrings(removeItemOnce(newHiddenStrings, string))
      } else {
        setHiddenStrings([...newHiddenStrings, string])
      }
    }
  }

  function handleInputChange(updates) {
    setParams(prevData => ({...prevData, ...updates}));
  }

  function handleChangeOption() {
    const newOption = option + 1;
    setOption(newOption);
  }

  function handleChangeVoicing() {
    const newVoicing = didEditVoicing ? 0 : voicing + 1;
    setVoicing(newVoicing);
  }

  const quality = getQualityFromAbbrev(params.abbrev);
  const { loading, data } = useQuery(QUERY_CHORDS, {
    variables: {
      shape:params.shape,
      quality,
    },
  });

  // Filter chords missing tones
  const chords = data.chords.filter(chord => {
    return allowIncomplete || chord.missing.length === 0
  });

  // Select tab option
  let tabArray: ITab[] = convertChordsToTabs(chords, params.root);
  tabArray = updateChordsWithPosition(tabArray, params.position);
  tabArray = sortChordsByLowest(tabArray);
  const optionIndex: number = option % tabArray.length;
  const baseTab = tabArray[optionIndex];

  // Create variations
  const variationArray = createChordVariations(baseTab, allowIncomplete);
  const voicingIndex: number = voicing % variationArray.length;
  const tab = variationArray[voicingIndex];

  return (
    <div className="chord">
      <Display
        params={params}
        tab={tab}
        quality={quality}
        onChange={props.onChange}
        handleCellClick={handleCellClick}
        showColors={props.showColors}
      />
      <Input
        params={params}
        onChange={handleInputChange}
        option={option}
        onChangeOption={handleChangeOption}
        voicing={voicing}
        onChangeVoicing={handleChangeVoicing}
        allowIncomplete={allowIncomplete}
        toggleAllowIncomplete={() => setAllowIncomplete(!allowIncomplete)}
        isEditing={props.isEditing}
      />
    </div>
  );
}

export default Chord;
