import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { QUERY_CHORDS } from '../../../utils/queries';
import Display from './Display';
import Input from './Input';
import { 
  ITab,
  convertChordsToTabs,
  filterIncomplete,
  updateChordsWithPosition,
  removeHiddenStrings,
  sortChordsByLowest,
  strings
} from '../../../helpers/common';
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
    const filterArray: boolean[][] = [
      // X     X     X     X     X     X 
      [true, true, true, true, true, true],
      // X     X     X     X     X       
      [true, true, true, true, true, false],
      // X     X     X     X           X       
      [true, true, true, true, false, true],
      //       X     X     X     X     X       
      [false, true, true, true, true, true],
      // X     X     X     X     
      [true, true, true, true, false, false],
      // X     X     X           X       
      [true, true, true, false, true, false],
      //       X     X     X     X    
      [false, true, true, true, true, false],
      //       X     X      X            X
      [false, true, true, true, false, true],
      // X     X     X       
      [true, true, true, false, false, false],
      //       X     X     X       
      [false, true, true, true, false, false],
      //              X     X     X       
      [false, false, true, true, true, false],
      //                      X     X     X       
      [false, false, false, true, true, true],
    ];

    const newVoicing = didEditVoicing ? 0 : (voicing + 1) % filterArray.length;
    const hiddenStrings = [];
    strings.map((string, index) => {
      if (!filterArray[newVoicing][index]) {
        hiddenStrings.push(string);
      }
    })
    // console.log('handleChangeVoicing', {
    //   setDidEditVoicing: false,
    //   setVoicing: newVoicing,
    //   setHiddenStrings: hiddenStrings
    // })

    setDidEditVoicing(false);
    setVoicing(newVoicing);
    setHiddenStrings(hiddenStrings);
  }

  const quality = getQualityFromAbbrev(params.abbrev);
  const { loading, data } = useQuery(QUERY_CHORDS, {
    variables: {
      shape: params.shape,
      quality,
    },
  });

  if (loading) return null;

  // Select tab option
  let tabArray: ITab[] = convertChordsToTabs(data.chords, params.root);
  tabArray = removeHiddenStrings(tabArray, hiddenStrings);
  // tabArray = allowIncomplete ? tabArray : filterIncomplete(tabArray);
  // tabArray = updateChordsWithPosition(tabArray, params.position);
  // tabArray = sortChordsByLowest(tabArray);

  //
  const tab = tabArray[option % tabArray.length];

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
