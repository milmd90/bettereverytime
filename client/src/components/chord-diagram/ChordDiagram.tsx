import './chord-diagram.css';
import { getChordFromTab, getScaleFromChord } from '../../helpers/chords';
import { getChordDiagramFretRange, ITab } from '../../helpers/common';
import { getFingersFromChord } from '../../helpers/fingers/fingers';
import Fretboard from '../fretboard/Fretboard';

function ChordDiagram(props: {
  tab: ITab
  hide?: boolean
  root: string
  quality: string
}) {
  const chord = getChordFromTab(props.tab);
  const scale = getScaleFromChord(chord);
  const fingers = getFingersFromChord(chord);
  const { min, max } = getChordDiagramFretRange(props.tab);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <div className='labelled-fretboard'>
        <div className="fretboard-label">
          {props.root} {props.quality}
        </div>
        <Fretboard
          frets={scale}
          fingers={fingers}
          root={props.root}
          startFret={min}
          endFret={max}
          referenceFret={true}
        />
      </div >
    </div>
  )
}

export default ChordDiagram;