import { useState, MouseEvent } from 'react';
import {
  ITab,
  strings,
  IStringValue,
  emptyTab,
} from '../../../helpers/common';
import {
  convertPitchToTone
} from '../../../helpers/pitchTones';
import ChordDiagram from '../../chord-diagram/ChordDiagram';

function Cell(props: {
  data: IStringValue
  tone?: number
  hide: boolean
  showColors?: boolean
  onClick: () => void
}): React.ReactElement {
  const { hide, showColors, onClick } = props;
  const { tone, fret } = props.data;

  let classNames = 'cell';
  classNames = hide ? `${classNames} hide` : classNames;
  classNames = hide || tone === null || !showColors ? classNames : `${classNames} tone-${tone}`;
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
  tab: ITab,
  root: string,
  quality: string,
  onChange: (data: ITab) => void,
  showColors: boolean,
  handleCellClick: (string: string) => () => void,
}) {
  const [showDetail, setShowDetail] = useState(false);

  function isEmptyTab (tab: ITab): boolean {
    return strings.every((string) => tab[string].fret === null);
  }

  const setDetailPosition = (e: MouseEvent): void => {
    const diagrams = Array.from(document.getElementsByClassName('chord-diagram') as HTMLCollectionOf<HTMLElement>)
    diagrams.forEach((diagram) => {
      diagram.style.left = e.pageX + -125 + 'px';
      diagram.style.top = e.pageY + 20 + 'px';
    });
  }

  const renderTab = props.tab || emptyTab;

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
            data={renderTab[string]}
            tone={convertPitchToTone(props.root)}
            hide={false}
            showColors={props.showColors}
            onClick={props.handleCellClick(string)}
          />
        )}
      </div>
      {!isEmptyTab(renderTab) && <ChordDiagram
        tab={renderTab}
        hide={!showDetail}
        root={props.root}
        quality={props.quality}
      />}
    </div>
  );
}

export default Display;
