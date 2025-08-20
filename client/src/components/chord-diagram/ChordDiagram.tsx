import './chord-diagram.css';
import { getChordFromTab, getScaleFromChord } from '../../helpers/chords';
import { getChordDiagramFretRange, ITab } from '../../helpers/common';
import LabelledFretboard from '../fretboard/LabelledFretboard';
import { getFingersFromChord } from '../../helpers/fingers/fingers';


function ChordDiagram(props: {
  tab: ITab
  hide?: boolean
  root?: string
  quality?: string
}) {
  const chord = getChordFromTab(props.tab);
  const scale = getScaleFromChord(chord);
  const fingers = getFingersFromChord(chord);
  const { min, max } = getChordDiagramFretRange(props.tab);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <LabelledFretboard
        frets={scale}
        fingers={fingers}
        root={props.root}
        quality={props.quality}
        startFret={min}
        endFret={max}
        referenceFret={true}
      />
    </div>
  )
}

export default ChordDiagram;