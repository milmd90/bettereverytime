import { IChord, IFingers, IScale } from "../../helpers/common";
import Fretboard from './Fretboard';


export default function LabelledFretboard(props: {
  frets: IScale,
  fingers?: IFingers
  root: string,
  quality: string,
  startFret?: number,
  endFret?: number
}) {
  const {
    frets,
    fingers,
    root,
    quality,
    startFret,
    endFret
  } = props;
  

  return (
    <div className='labelled-fretboard'>
      <div className="fretboard-label">
        {root} {quality}
      </div>
      <Fretboard
        frets={frets}
        fingers={fingers}
        root={root}
        startFret={startFret}
        endFret={endFret}
      />
    </div >
  );
}
