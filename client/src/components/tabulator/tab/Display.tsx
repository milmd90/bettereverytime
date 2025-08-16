import { useState, MouseEvent } from 'react';
import { useQuery } from '@apollo/client';
import { QUERY_CHORDS } from '../../../utils/queries';
import {
  IStringData,
  IChordTab,
  emptyTab,
  tabStrings,
  convertChordsToTabs,
  createChordVariations,
  updateChordsWithPosition,
  sortChordsByLowest,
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
  data: IStringData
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
  onChange: (data: IChordTab) => void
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
          {tabStrings.map((tabString) =>
            <Cell
              key={tabString}
              showColors={props.showColors}
              data={emptyTab[tabString]}
            />
          )}
        </div>
      </div>
    )
  }

  let tabArray: IChordTab[] = convertChordsToTabs(data.chords, root);
  tabArray = updateChordsWithPosition(tabArray, position);
  tabArray = sortChordsByLowest(tabArray);
  const optionIndex: number = option % tabArray.length;
  const baseTab = tabArray[optionIndex];

  const variationArray = createChordVariations([baseTab], quality);
  const voicingIndex: number = voicing % variationArray.length;
  const renderTab = variationArray[voicingIndex];
  props.onChange(renderTab);

  const setDetailPosition = (e: MouseEvent): void => {
    const details = Array.from(document.getElementsByClassName('tab-detail') as HTMLCollectionOf<HTMLElement>)
    details.forEach((detail) => {
      detail.style.left = e.pageX + 20 + 'px';
      detail.style.top = e.pageY + 20 + 'px';
    });
  }
  // document.addEventListener('mousemove', setDetailPosition);

  return (
    <div className="display">
      <div
        className="tab-row"
        onMouseOver={(e) => {
          setShowDetail(true);
          setDetailPosition(e);
        }}
        onMouseOut={() => setShowDetail(false)}
      >
        {tabStrings.map((tabString) =>
          <Cell
            key={tabString}
            showColors={props.showColors}
            data={renderTab[tabString]}
          />
        )}
      </div>
      <ChordDiagram
        tab={renderTab}
        hide={!showDetail}
        root={root}
        scale={quality}
        pattern={shape}
      />
    </div>
  );
}

export default Display;
