import './tab.css';
import { useState } from 'react';
import { ITab, strings, getStringName } from '../../../helpers/common';
import Chord from './Chord';
import { Tooltip } from 'react-tooltip';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faCircleQuestion } from '@fortawesome/free-regular-svg-icons';

function StartColumn(props: {
  isEditing: boolean,
  handleClick: (modalName: string) => void
}) {

  return (
    <div className='start-column'>
      <div className='tab-row'>
        {strings.map((string) =>
          <div key={string}>
            {getStringName(string)} |
          </div>
        )}
      </div>
      {
        props.isEditing &&
        <div className='input-row'>
          <div className='input-row-label'>
            root
            <FontAwesomeIcon
              data-tooltip-id="root-tooltip"
              icon={faCircleQuestion}
              size='xs'
            />
            <Tooltip
              id="root-tooltip"
              place="top-start"
              content="Type the root note of your chord."
            />
          </div>
          <div className='input-row-label'>
            quality
            <FontAwesomeIcon
              className='quality-icon'
              data-tooltip-id="quality-tooltip"
              icon={faCircleQuestion}
              size='xs'
              onClick={() => props.handleClick('qualities')}
            />
            <Tooltip
              id="quality-tooltip"
              place="top-start"
              content="Type the quality of your chord (ex: minor, maj 7, half dim, etc).
              Default value is major. (Click to learn more)"
            />
          </div>
          <div className='input-row-label'>
            shape
            <FontAwesomeIcon
              data-tooltip-id="shape-tooltip"
              icon={faCircleQuestion}
              size='xs'
            />
            <Tooltip
              id="shape-tooltip"
              place="top-start"
              content="Optional. Type the base shape of the chord (eg: C, A, G, E, D)."
            />
          </div>
          <div className='input-row-label'>
            position
            <FontAwesomeIcon
              data-tooltip-id="position-tooltip"
              icon={faCircleQuestion}
              size='xs'
            />
            <Tooltip
              id="position-tooltip"
              place="top-start"
              content="Optional. Type the minimum allowable fret position."
            />
          </div>
          <div className='input-row-label'>
            option
            <FontAwesomeIcon
              data-tooltip-id="option-tooltip"
              icon={faCircleQuestion}
              size='xs'
            />
            <Tooltip
              id="option-tooltip"
              place="top-start"
              content="Clicking this button cycles through all matching chords."
            />
          </div>
          <div className='input-row-label'>
            voicing
            <FontAwesomeIcon
              data-tooltip-id="voicing-tooltip"
              icon={faCircleQuestion}
              size='xs'
            />
            <Tooltip
              id="voicing-tooltip"
              place="top-start"
              content="Clicking this button cycles through all valid voicings."
            />
          </div>
          <div className='input-row-label'>
            partial
            <FontAwesomeIcon
              data-tooltip-id="missing-tooltip"
              icon={faCircleQuestion}
              size='xs'
            />
            <Tooltip
              id="missing-tooltip"
              place="top-start"
              content="Clicking this checkbox toggles including chords that are missing some notes in the chord."
            />
          </div>
        </div>
      }
    </div>
  );
}

function EndColumn(props: {
  isEditing: boolean,
  handleEditClick: () => void,
}) {
  return (
    <div className='end-column'>
      <div className="tab-row">
        {strings.map((string) =>
          <div className="end-bar" key={string}> | </div>
        )}
        <div className='edit' onClick={props.handleEditClick}>
          <FontAwesomeIcon className='icon' icon={faEdit} />
        </div>
      </div>
    </div>
  );
}

function TabView(props: {
  showColors: boolean,
  numColumns: number,
  isEditing: boolean,
  handleEditClick: () => void,
  onChange: (columnNum: number) => (data: ITab) => void
  handleClick: (modalName) => void
}) {
  function renderChords(numColumns: number) {
    const chords = [];
    for (let i = 0; i < numColumns; i++) {
      chords.push(
        <Chord
          key={i}
          isEditing={props.isEditing}
          showColors={props.showColors}
          onChange={props.onChange(i)}
        />
      )
    }
    return chords;
  }

  return (
    <div className='tab-view'>
      <StartColumn
        isEditing={props.isEditing}
        handleClick={props.handleClick}
      />
      {renderChords(props.numColumns)}
      <EndColumn
        isEditing={props.isEditing}
        handleEditClick={props.handleEditClick}
      />
    </div>
  )
}

export default function Tab(props: {
  showColors: boolean,
  numRows: number,
  numColumns: number,
  onChange: (rowNum: number) => (columnNum: number) => (data: ITab) => void,
  handleClick: (modalName) => void
}) {
  const [editingRow, setEditingRow] = useState<number | undefined>(0);

  const views = [];
  for (let rowNum = 0; rowNum < props.numRows; rowNum++) {
    views.push(
      <TabView
        key={rowNum}
        showColors={props.showColors}
        numColumns={props.numColumns}
        isEditing={editingRow === rowNum}
        handleEditClick={() => setEditingRow(editingRow === rowNum ? undefined : rowNum)}
        onChange={props.onChange(rowNum)}
        handleClick={props.handleClick}
      />
    )
  }
  return <> {views} </>;
}

