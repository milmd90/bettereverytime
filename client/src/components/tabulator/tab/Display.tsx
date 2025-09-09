import { useState, MouseEvent } from 'react';
import { useQuery } from '@apollo/client';
import { QUERY_CHORDS } from '../../../utils/queries';
import {
  ITab,
  emptyTab,
  strings,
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
  tone?: number
  hide: boolean
  onClick: () => void
}): React.ReactElement {
  const { hide, onClick } = props;
  const { tone, fret } = props.data;

  let classNames = 'cell';
  classNames = hide ? `${classNames} hide` : classNames;
  classNames = hide || tone === null ? classNames : `${classNames} tone-${tone}`;
  const cellValue = hide || fret === null ? '-' : fret;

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
  params: IChordParams,
  tab: ITab,
  quality: string,
  onChange: (data: ITab) => void,
  showColors: boolean,
  handleCellClick: (string: string) => () => void,
}) {
  const {
    root
  } = props.params;
  
  const [showDetail, setShowDetail] = useState(false);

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
            data={props.tab[string]}
            hide={false}
            tone={convertPitchToTone(root)}
            onClick={props.handleCellClick(string)}
          />
        )}
      </div>
      <ChordDiagram
        tab={props.tab}
        hide={!showDetail}
        root={root}
        quality={props.quality}
      />
    </div>
  );
}

export default Display;
