import { useState, MouseEvent } from 'react';
import { useQuery } from '@apollo/client';
import { QUERY_CHORDS } from '../../../utils/queries';
import {
  ITab,
  emptyTab,
  strings,
  convertChordsToTabs,
  createChordVariations,
  updateChordsWithPosition,
  sortChordsByLowest,
  IStringValue,
} from '../../../helpers/common';
import {
  getQualityFromAbbrev
} from '../../../helpers/abbreviations';
import {
  convertPitchToTone
} from '../../../helpers/pitchTones';
import { IChordParams } from './Chord';
import ChordDiagram from '../../chord-diagram/ChordDiagram';


function Cell(props: {
  data: IStringValue
  showColors: boolean
  showCell: boolean
  onClick: () => void
}): React.ReactElement {
  const { showColors, showCell, onClick } = props;
  const { tone, fret } = props.data;

  let classNames = 'cell';
  classNames = !showCell ? `${classNames} hide` : classNames;
  classNames = tone === null || !showColors || !showCell ? classNames : `${classNames} tone-${tone}`;
  const cellValue = fret === null || !showCell ? '-' : fret;

  return (
    <div 
      className={classNames}
      onClick={onClick}
    >
      {cellValue}
    </div>
  )
}

function Display(props: {
  data: IChordParams,
  allowIncomplete: boolean,
  showColors: boolean,
  hiddenStrings: string[],
  handleCellClick: (string: string) => () => void,
  onChange: (data: ITab) => void,
}) {
  const {
    root,
    quality: abbrev,
    shape,
    position,
    option,
    voicing
  } = props.data;
  const {allowIncomplete} = props;
  
  const [showDetail, setShowDetail] = useState(false);

  const tone = convertPitchToTone(root);
  const quality = getQualityFromAbbrev(abbrev);

  const { loading, data } = useQuery(QUERY_CHORDS, {
    variables: {
      shape,
      quality,
    },
  });

  //
  if (loading || !data || !data.chords || data.chords.length === 0 || tone === null) {
    props.onChange(emptyTab);
    return (
      <div className="display">
        <div
          className="tab-row"
        >
          {strings.map((string) =>
            <Cell
              key={string}
              showColors={props.showColors}
              showCell={!props.hiddenStrings.includes(string)}
              onClick={props.handleCellClick(string)}
              data={emptyTab[string]}
            />
          )}
        </div>
      </div>
    )
  }

  // Filter chords missing tones
  const chords = data.chords.filter(chord => {
    return allowIncomplete || chord.missing.length === 0
  });

  // Select tab option
  let tabArray: ITab[] = convertChordsToTabs(chords, root);
  tabArray = updateChordsWithPosition(tabArray, position);
  tabArray = sortChordsByLowest(tabArray);
  const optionIndex: number = option % tabArray.length;
  const baseTab = tabArray[optionIndex];

  // Create variations
  const variationArray = createChordVariations(baseTab, allowIncomplete);
  const voicingIndex: number = voicing % variationArray.length;
  const renderTab = variationArray[voicingIndex];
  
  props.onChange(renderTab);

  const setDetailPosition = (e: MouseEvent): void => {
    const diagrams = Array.from(document.getElementsByClassName('chord-diagram') as HTMLCollectionOf<HTMLElement>)
    diagrams.forEach((diagram) => {
      diagram.style.left = e.pageX + -125 + 'px';
      diagram.style.top = e.pageY + 20 + 'px';
    });
  }

  return (
    <div 
      className="display"
      onMouseMove={setDetailPosition}
    >
      <div
        className="tab-row"
        onMouseOver={(e) => {
          setShowDetail(true);
          setDetailPosition(e);
        }}
        onMouseOut={() => setShowDetail(false)}
      >
        {strings.map((string) =>
          <Cell
            key={string}
            showColors={props.showColors}
            showCell={!props.hiddenStrings.includes(string)}
            onClick={props.handleCellClick(string)}
            data={renderTab[string]}
          />
        )}
      </div>
      <ChordDiagram
        tab={renderTab}
        hiddenStrings={props.hiddenStrings}
        hide={!showDetail}
        root={root}
        quality={quality}
      />
    </div>
  );
}

export default Display;
