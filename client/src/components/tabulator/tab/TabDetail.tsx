import {
  IChordTab,
  tabStrings,
  TabString,
  getStringName,
  getChordDiagramFretRange
} from '../../../helpers/common';

function TabDetailRow(props: {
  tabString: TabString
  tab: IChordTab
  min: number
  max: number
}) {
  const { tabString, tab, min, max } = props;
  const fretValue = tab[tabString].fret;
  const stringTone = getStringName(tabString);

  const cells = [];
  cells.push(
    <span
      key='first'
      className='tab-detail-cell'
    >
      {stringTone}
    </span>
  );
  for (let i = min; i <= max; i++) {
    cells.push(
      <span
        key={i}
        className='tab-detail-cell'
      >
        {fretValue === i ? 'X' : ''}
      </span>
    );
  }
  return (
    <div className={'tab-detail-row'}>
      {cells}
    </div>
  )
}

function FretRow(props: {
  min: number
  max: number
}) {
  const { min, max } = props;
  const cells = [];
  cells.push(
    <span
      key={'first'}
      className='tab-detail-cell'>
    </span>
  );
  for (let i = min; i <= max; i++) {
    cells.push(
      <span
        key={i}
        className='tab-detail-cell'
      >
        {i}
      </span>
    );
  }
  return (
    <div className={'tab-detail-row'}>
      {cells}
    </div>
  )
}

function TabDetail(props: {
  tab: IChordTab;
  hide?: boolean
}) {
  const { tab, hide } = props;
  const { min, max } = getChordDiagramFretRange(tab);

  return (
    <div className={`tab-detail ${hide ? 'hide' : ''}`}>
      {tabStrings.map((tabString: TabString) =>
        <TabDetailRow
          key={tabString}
          tabString={tabString}
          tab={tab}
          min={min}
          max={max}
        />
      )}
      <FretRow
        min={min}
        max={max}
      />
    </div>
  )
}

export default TabDetail;