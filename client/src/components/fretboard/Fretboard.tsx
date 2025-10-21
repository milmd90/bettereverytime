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

function getFretHTML(props: {
  fretNumber: number, 
  string: ChordString,
  frets: number[], 
  ghostNotes?: number[], 
  fingers?: number[], 
  root: string
}) {
  const {fretNumber, string, frets, ghostNotes, fingers, root} = props;

  const stringPitch = getStringPitch(string);
  if (!stringPitch) return null;

  const fretMatch = frets.includes(fretNumber);
  const ghostMatch = ghostNotes.includes(fretNumber);
  const noteMatch = fretMatch || ghostMatch;

  const toneClass = `tone-${fretMatch ? getTone(root, fretNumber, stringPitch) : 'x'}`;

  const index = frets.indexOf(fretNumber);
  let fingerNumber = fingers && index >= 0 ? fingers[index] : undefined;
  if (fretNumber === 0 && fingerNumber) {
    fingerNumber = 0;
  }

  return <span key={`${string}-${fretNumber}`} className={`fret-box fret-${fretNumber}`}>
    {noteMatch && <div className={`finger-value ${toneClass}`}>
      {fingerNumber}
    </div>}
  </span>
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
  const {string, frets, ghostNotes, fingers, root} = props;
  const stringPitch = getStringPitch(props.string);
  if (!stringPitch) return [];

  const fretsHTML = range(props.start, props.end)
    .map((i) => getFretHTML({fretNumber: i, string, frets, ghostNotes, fingers, root}))

  return (
    <div className="fretboard-string">
      {fretsHTML}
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
  frets: IScale
  ghostNotes?: IScale
  fingers?: IScale
  root: string,
}) {
  const {frets, ghostNotes, fingers, root} = props;

  return (
    <div className="open-frets">
      {strings.map((string) => {
        const stringFrets = frets[string];
        const stringGhostNotes = ghostNotes ? ghostNotes[string] : [];
        const stringFingers = fingers ? fingers[string] : [];

        return getFretHTML({
          fretNumber: 0, 
          string, 
          frets: stringFrets, 
          ghostNotes: stringGhostNotes, 
          fingers: stringFingers, 
          root
        });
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
          frets={frets}
          ghostNotes={ghostNotes}
          fingers={fingers}
          root={root}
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
                string={string}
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
