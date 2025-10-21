import './fretboard.css';
import { getTone } from "../../helpers/pitchTones";
import { strings, IScale, ChordString, getStringPitch, IFingers } from "../../helpers/common";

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
  frets: number[],
  ghostNotes: number[],
  fingers: number[],
  root: string,
  string: ChordString,
}) {
  const frets = range(props.start, props.end).map((i) => {
    const stringPitch = getStringPitch(props.string);
    if (!stringPitch) return [];

    const fretMatch = props.frets.includes(i);
    const ghostMatch = props.ghostNotes.includes(i);
    const noteMatch = fretMatch || ghostMatch;

    const index = props.frets.indexOf(i);
    const finger = props.fingers[index];
    const toneClass = `tone-${fretMatch ? getTone(props.root, i, stringPitch) : 'x'}`;

    return <span key={i} className={`fret-box fret-${i}`}>
      {noteMatch && <div className={`finger-value ${toneClass}`}>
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
      {fretMatch && <div className='cell'>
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

function OpenFrets(props: {
  scale: IScale
  root: string,
  showFingers?: boolean
}) {

  return (
    <div className="open-frets">
      {strings.map((string) => {
        const frets = props.scale[string];
        const hasOpenString = frets.includes(0);
        const stringPitch = getStringPitch(string);
        const tone = getTone(props.root, 0, stringPitch);

        return <span key={string} className={`fret-box fret-0`}>
          {hasOpenString && <div className={`finger-value tone-${tone}`}>
            {props.showFingers ? '0' : ''}
          </div>}
        </span>
      })}
    </div>
  );
}

export default function Fretboard(props: {
  frets: IScale
  ghostNotes?: IScale
  fingers?: IFingers
  root: string,
  startFret?: number,
  endFret?: number
  referenceFret?: boolean
}) {
  const {
    frets,
    ghostNotes,
    fingers,
    root,
    startFret = 0,
    endFret = 17,
  } = props;
  
  const fretMarkers = [3, 5, 7, 9, 12, 15, 17];
  const startFretAdjusted = startFret < 1 ? 1 : startFret;
  const referenceFret = props.referenceFret ? startFretAdjusted : null;
  const fretNumbers = [...fretMarkers, referenceFret];

  return (
    <div className={`fretboard`}>
      <div className="fretboard-content">
        {startFret < 1 && <OpenFrets
          scale={frets}
          root={root}
          showFingers={!!fingers}
        />}
        <div className="neck">
          <Frets
            start={startFretAdjusted}
            end={endFret}
            fretMarkers={fretMarkers}
            fretDoubleMarkers={[12]}
          />
          <div className="fretboard-strings">
            {strings.map((string) =>
              <FretboardString
                key={string}
                start={startFretAdjusted}
                end={endFret}
                root={root}
                string={string}s
                frets={frets[string]}
                ghostNotes={ghostNotes ? ghostNotes[string] : []}
                fingers={fingers ? fingers[string] : []}
              />
            )}
          </div>
        </div>
      </div>
      <FretboardNumbers
        start={startFret}
        end={endFret}
        frets={fretNumbers}
      />
    </div >
  );
}
