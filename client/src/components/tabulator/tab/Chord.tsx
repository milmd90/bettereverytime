import { useEffect, useState } from 'react';
import { useQuery } from '@apollo/client';
import { QUERY_CHORDS } from '../../../utils/queries';
import Display from './Display';
import Input from './Input';
import { 
  ITab,
  convertChordsToTabs,
  isComplete,
  updateChordsWithPosition,
  removeHiddenStrings,
  sortChordsByLowest,
  strings,
  stringsReversed,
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
  const [currentTab, setCurrentTab] = useState(emptyTab);
  const [voicing, setVoicing] = useState(0);
  const [hiddenStrings, setHiddenStrings] = useState([]);
  const [requireComplete, setRequireComplete] = useState(true);

  function generateTab(event: string) {
    // return the closest matching tab
    function getClostestTab(tabArray: ITab[]): ITab {
      if (tabArray.length === 0) return emptyTab;

      const displayTab = removeHiddenStrings(currentTab, hiddenStrings);

      // start by looking for the next tab that is different from the current one
      return tabArray.reduce((closestFull, currentFull) => {
        // if current tab not valid, skip
        const currentTab = removeHiddenStrings(currentFull, hiddenStrings);
        if (requireComplete && !isComplete(currentTab)) return closestFull;

        // if no closest yet and valid tab, set it
        if (closestFull === undefined) return currentFull;

        // otherwise, find closest
        let closestMissValue = 0;
        let currentMissValue = 0;
        const closestTab = removeHiddenStrings(closestFull, hiddenStrings);
        stringsReversed.forEach((string) => {
          if (hiddenStrings.includes(string)) return;
          const displayTabFret = displayTab[string].fret;
          const closestTabFret = closestTab[string].fret;
          closestMissValue += Math.abs(closestTabFret - displayTabFret);
          const currentTabFret = currentTab[string].fret;
          currentMissValue += Math.abs(currentTabFret - displayTabFret);
        });

         return closestMissValue > currentMissValue ? currentFull : closestFull;
      }, undefined);
    }

    // return the next ascending tab
    function getNextTab(tabArray: ITab[]): ITab {
      if (tabArray.length === 0) return emptyTab;

      const displayTab = removeHiddenStrings(currentTab, hiddenStrings);

      // start by looking for the next tab that is different from the current one
      let nextTab = tabArray.find((fullTab) => {
        const tab = removeHiddenStrings(fullTab, hiddenStrings);
        if (requireComplete && !isComplete(tab)) return false;


        let tabKey = '';
        let lastTabKey = '';
        // start from low E string
        stringsReversed.forEach((string) => {
          const tabFret = tab[string].fret;
          const lastTabFret = displayTab[string].fret;
          if (tabFret !== null && lastTabFret !== null) {
            tabKey += String(tabFret).padStart(2, '0');
            lastTabKey += String(lastTabFret).padStart(2, '0');
          }
        });

        if (lastTabKey === '') return true;

        const compare = tabKey.localeCompare(lastTabKey);
        // cant be 0
        return compare > 0;
      });
      if (nextTab) return nextTab;

      // if no match, start from the beginning and take the first valid tab
      nextTab = tabArray.find((fullTab) => {
        const tab = removeHiddenStrings(fullTab, hiddenStrings);
        return !requireComplete || isComplete(tab);
      });
      if (nextTab) return nextTab;
    }

    if (loading) return;

    let tabArray: ITab[] = [];
    tabArray = convertChordsToTabs(data.chords, params.root);
    tabArray = updateChordsWithPosition(tabArray, params.position);
    tabArray = sortChordsByLowest(tabArray);
    const tab = event === 'OPTION_EVENT' ? getNextTab(tabArray) : getClostestTab(tabArray);
    if (tab === undefined) return;

    props.onChange(tab);
    setCurrentTab(tab);
  }

  function handleInputChange(updates) {
    setParams(prevData => ({...prevData, ...updates}));
  }

  function handleChangeOption() {
    generateTab('OPTION_EVENT');
  }

  function handleChangeVoicing() {
    let newVoicing = voicing;
    let newHiddenStrings;

    let isValid = false;
    while (!isValid) {
      newVoicing = (newVoicing + 1) % filterArray.length;
      newHiddenStrings = [];
      strings.map((string, index) => {
        if (!filterArray[newVoicing][index]) {
          newHiddenStrings.push(string);
        }
      });
      const newTab = removeHiddenStrings(currentTab, newHiddenStrings);
      isValid = !requireComplete || isComplete(newTab);
    }

    setVoicing(newVoicing); 
    setHiddenStrings(newHiddenStrings);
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

      setHiddenStrings(newHiddenStrings);
      setVoicing(newHiddenStrings.length === 0 ? 0 : -1);
    }
  }




  // use full quality name to fetch chord data
  const quality = getQualityFromAbbrev(params.abbrev);
  const { loading, data } = useQuery(QUERY_CHORDS, {
    variables: {
      shape: params.shape,
      quality,
    },
  });

  useEffect(() => {
    generateTab('EFFECT_EVENT');
  }, [params, loading, data]);

  return (
    <div className='tab-chord'>
      <Display
        tab={loading ? emptyTab : removeHiddenStrings(currentTab, hiddenStrings)}
        root={params.root}
        quality={quality}
        showColors={props.showColors}
        handleCellClick={handleCellClick}
      />
      <Input
        params={params}
        onChange={handleInputChange}
        onChangeOption={handleChangeOption}
        onChangeVoicing={handleChangeVoicing}
        requireComplete={requireComplete}
        toggleRequireComplete={() => setRequireComplete(!requireComplete)}
        isEditing={props.isEditing}
      />
    </div>
  );
}

export default Chord;
