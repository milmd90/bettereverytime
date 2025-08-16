import './fretboard.css';
import { getTone } from "../../helpers/pitchTones";
import { tabStrings, IScale, TabString, getStringPitch } from "../../helpers/common";
import { useEffect, useState } from "react";
import { getShapeName } from '../../helpers/scales';

function range(min: number, max: number) {
  const len = max - min + 1;
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr[i] = min + i;
  }
  return arr;
}

function FretboardString(props: {
  start: number,
  end: number,
  string: TabString,
  frets: number[],
  fingers: number[]
  root: string
}) {
  const frets = range(props.start, props.end).map((i) => {
    const stringPitch = getStringPitch(props.string);
    if (!stringPitch) return [];
    const tone = getTone(props.root, i, stringPitch)
    const index = props.frets.indexOf(i);
    const fretMatch = props.frets.includes(i);
    const finger = props.fingers[index];
    return <span key={i} className={`fret-box fret-${i}`}>
      {fretMatch && <div className={`finger-value tone-${tone}`}>
        {i === 0 ? 0 : finger}
      </div>}
    </span>
  })

  return (
    <div className="fretboard-string">
      {frets}
    </div>
  );
}

function FretboardNumbers(props: {
  start: number,
  end: number,
  frets: number[]
}) {
  const frets = range(props.start, props.end).map((i) => {
    const fretMatch = props.frets.includes(i);
    return <span key={i} className={`fret-box fret-${i}`} >
      {fretMatch && <div className='fret-value'>
        {i}
      </div>}
    </span >
  })

  return (
    <div className="fret-numbers">
      {frets}
    </div>
  );
}

function Frets(props: {
  start: number,
  end: number,
  fretMarkers: number[],
  fretDoubleMarkers: number[],
}) {
  const frets = range(props.start, props.end).map((i) => {
    const fretMarkers = [];
    if (props.fretDoubleMarkers.includes(i)) {
      fretMarkers.push(<div key={1} className='fret-marker'>{'\u2022'}</div>);
      fretMarkers.push(<div key={2} className='fret-marker'>{'\u2022'}</div>);
    } else if (props.fretMarkers.includes(i)) {
      fretMarkers.push(<div key={1} className='fret-marker'>{'\u2022'}</div>);
    }
    return <span key={i} className={`fret fret-${i}`}>
      {fretMarkers}
    </span>
  })

  return (
    <div className="frets">
      {frets}
    </div>
  );
}

export default function Fretboard(props: {
  start: number,
  end: number,
  frets: IScale
  fingers?: IScale
  root: string
  scale: string
  pattern: string
  shape?: string
}) {
  const {
    fingers,
    root,
    scale,
    pattern,
    shape,
  } = props;
  const fretMarkers = [3, 5, 7, 9, 12, 15, 17];
  const [offset, setOffset] = useState(0);

  const adjustedShapeName = getShapeName(shape, scale);
  const fretboardId = adjustedShapeName.replace('/', ' ').split(' ').join('-')

  // Adjusts the fretboard position so the notes are visible in mobile
  useEffect(() => {
    // Find fretboard center
    const frame = document.getElementById(fretboardId);
    if (!frame) return;
    const frameRect = frame.getBoundingClientRect();
    const center = (frameRect.left + frameRect.right) / 2;

    // Find center position of visible tones
    const allTones = document.querySelectorAll(`#${fretboardId} .fretboard-strings .finger-value`);
    let leftTonePos;
    let rightTonePos;
    Array
      .from(allTones)
      .filter(tone => tone.checkVisibility())
      .forEach((elem) => {
        const elemRect = elem.getBoundingClientRect();
        const tonePos = elemRect.left + elemRect.width / 2;
        if (!leftTonePos || leftTonePos > tonePos) leftTonePos = tonePos;
        if (!rightTonePos || rightTonePos < tonePos) rightTonePos = tonePos;
      });
    const toneCenter = (leftTonePos + rightTonePos) / 2;
    if (!toneCenter) return;

    // This calculation is magic
    // Document later
    setOffset(offset + center - toneCenter);
  }, [props.root, props.scale, props.pattern, props.id])

  const scaleClasses = `${props.scale}`.toLowerCase();
  const patternClasses = `${props.pattern}`.toLowerCase();
  const scalePatternClasses = `${scaleClasses} ${patternClasses}`;

  return (
    <div id={`${fretboardId}`} className={`fretboard ${scalePatternClasses}`}>
      <div style={{ left: offset }}>
        <div className="fretboard-content">
          <Frets
            start={props.start}
            end={props.end}
            fretMarkers={fretMarkers}
            fretDoubleMarkers={[12]}
          />
          <div className="fretboard-strings">
            {tabStrings.map((tabString) =>
              <FretboardString
                key={tabString}
                start={props.start}
                end={props.end}
                string={tabString}
                frets={props.frets[tabString]}
                fingers={fingers ? fingers[tabString] : []}
                root={props.root}
              />
            )}
          </div>
        </div>
        <FretboardNumbers
          start={props.start}
          end={props.end}
          frets={fretMarkers}
        />
      </div >
    </div >
  );
}
