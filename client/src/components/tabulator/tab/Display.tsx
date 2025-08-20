import { useState, MouseEvent } from 'react';
import { useQuery } from '@apollo/client';
import { QUERY_CHORDS } from '../../../utils/queries';
import {
  IChord,
  ITab,
  // getTabFromChord,
  emptyChord,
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
}): React.ReactElement {
  const { tone, fret } = props.data;
  const className = tone === null || !props.showColors ? '' : `tone-${tone}`;
  const cellValue = fret === null ? '-' : fret;

  return (
    <div className={`fret-value ${className}`}>
      {cellValue}
    </div>
  )
}

function Display(props: {
  data: IChordParams,
  showColors: boolean,
  onChange: (data: ITab) => void
}) {
  const {
    root,
    quality: abbrev,
    shape,
    position,
    option,
    voicing
  } = props.data;

  const [showDetail, setShowDetail] = useState(false);

  const tone = convertPitchToTone(root);
  const quality = getQualityFromAbbrev(abbrev);

  const { loading, data } = useQuery(QUERY_CHORDS, {
    variables: {
      shape,
      quality,
    },
  });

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
              data={emptyTab[string]}
            />
          )}
        </div>
      </div>
    )
  }

  let tabArray: ITab[] = convertChordsToTabs(data.chords, root);
  tabArray = updateChordsWithPosition(tabArray, position);
  tabArray = sortChordsByLowest(tabArray);
  const optionIndex: number = option % tabArray.length;
  const baseTab = tabArray[optionIndex];

  const variationArray = createChordVariations([baseTab], quality);
  const voicingIndex: number = voicing % variationArray.length;
  const renderTab = variationArray[voicingIndex];
  
  props.onChange(renderTab);

  const setDetailPosition = (e: MouseEvent): void => {
    const diagrams = Array.from(document.getElementsByClassName('chord-diagram') as HTMLCollectionOf<HTMLElement>)
    diagrams.forEach((diagram) => {
      diagram.style.left = e.pageX + -115 + 'px';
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
            data={renderTab[string]}
          />
        )}
      </div>
      <ChordDiagram
        chord={renderTab}
        hide={!showDetail}
        root={root}
        quality={quality}
      />
    </div>
  );
}

export default Display;
