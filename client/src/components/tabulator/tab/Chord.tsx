import { useEffect, useState } from 'react';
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
  strings,
  stringsReversed,
  deduplicateTabArray,
  emptyTab,
  // getTabsFormatted
} from '../../../helpers/common';
import {
  getQualityFromAbbrev
} from '../../../helpers/abbreviations';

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

export interface IChordParams {
  root: string,
  abbrev: string,
  shape: string,
  position: string,
}

function Chord(props: {
  showColors: boolean,
  onChange: (tab: ITab) => void
  isEditing: boolean,
}) {
  const [params, setParams] = useState<IChordParams>({
    root: '',
    abbrev: '',
    shape: '',
    position: '',
  });
  // const [baseTab, setBaseTab] = useState(emptyTab);
  const [currentTab, setCurrentTab] = useState(emptyTab);
  const [voicing, setVoicing] = useState(0);
  const [hiddenStrings, setHiddenStrings] = useState([]);
  const [requireComplete, setRequireComplete] = useState<boolean>(true);

  function getNextTab(tabArray: ITab[], allowRematch): ITab {
    if (tabArray.length === 0) return emptyTab;

    const nextTab = tabArray.find((tab) => {
      let tabKey = '';
      let lastTabKey = '';
      // start from low E string
      stringsReversed.forEach((string) => {
        const tabFret = tab[string].fret;
        const lastTabFret = currentTab[string].fret;
        if (tabFret !== null && lastTabFret !== null) {
          tabKey += String(tabFret).padStart(2, '0');
          lastTabKey += String(lastTabFret).padStart(2, '0');
        } else if (
          (tabFret === null && lastTabFret !== null) || 
          (tabFret !== null && lastTabFret === null)
        ) {
          // tabs use difference strings
          // dont use the fret value
        }
      });

      if (lastTabKey === '') return true;

      const compare = tabKey.localeCompare(lastTabKey);
      return allowRematch ? compare === 0 : compare > 0;
    });

    if (nextTab === undefined) {
      return tabArray[0];
    }
    return nextTab;
  }

  function generateTab(allowRematch: boolean) {
    if (loading) return;

    let tabArray: ITab[] = [];
    tabArray = convertChordsToTabs(data.chords, params.root);
    tabArray = removeHiddenStrings(tabArray, hiddenStrings);
    tabArray = requireComplete ? filterIncomplete(tabArray) : tabArray;

    // if no valid tabs in this voicing, try next voicing
    if (hiddenStrings.length > 0 && tabArray.length === 0) {
      // console.log('hit')
      handleChangeVoicing();
      return;
    }

    tabArray = deduplicateTabArray(tabArray);
    tabArray = updateChordsWithPosition(tabArray, params.position);
    tabArray = sortChordsByLowest(tabArray);
    const tab = getNextTab(tabArray, allowRematch);

    setCurrentTab(tab);
    props.onChange(tab)
  }

  function handleInputChange(updates) {
    setParams(prevData => ({...prevData, ...updates}));
  }

  function handleChangeOption() {
    generateTab(false);
  }

  function handleChangeVoicing() {
    const newVoicing = (voicing + 1) % filterArray.length;
    const newHiddenStrings = [];
    strings.map((string, index) => {
      if (!filterArray[newVoicing][index]) {
        newHiddenStrings.push(string);
      }
    })

    setHiddenStrings(newHiddenStrings);
    setVoicing(newVoicing);
  }

  function handleCellClick(string) {
    function removeItemOnce(arr, value) {
      const index = arr.indexOf(value);
      if (index > -1) {
        arr.splice(index, 1);
      }
      return arr;
    }

    return () => {
      let newHiddenStrings = [...hiddenStrings];
      if (newHiddenStrings.includes(string)) {
        newHiddenStrings = removeItemOnce(newHiddenStrings, string)
      } else {
        newHiddenStrings = [...newHiddenStrings, string]
      }

      setHiddenStrings(newHiddenStrings)
      setVoicing(newHiddenStrings.length === 0 ? 0 : -1);
    }
  }

  //
  const quality = getQualityFromAbbrev(params.abbrev);
  const { loading, data } = useQuery(QUERY_CHORDS, {
    variables: {
      shape: params.shape,
      quality,
    },
  });

  // 
  useEffect(() => {
    generateTab(true);
  }, [loading, params, data, hiddenStrings, requireComplete]);


  return (
    <div className="chord">
      <Display
        tab={loading ? emptyTab : currentTab}
        root={params.root}
        quality={quality}
        onChange={props.onChange}
        handleCellClick={handleCellClick}
        showColors={props.showColors}
      />
      <Input
        params={params}
        onChange={handleInputChange}
        onChangeOption={handleChangeOption}
        voicing={voicing}
        onChangeVoicing={handleChangeVoicing}
        requireComplete={requireComplete}
        toggleRequireComplete={() => setRequireComplete(!requireComplete)}
        isEditing={props.isEditing}
      />
    </div>
  );
}

export default Chord;
