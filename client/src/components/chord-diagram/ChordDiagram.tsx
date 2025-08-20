import './chord-diagram.css';
import { getScaleFromChord } from '../../helpers/chords';
import { getChordDiagramFretRange, ITab } from '../../helpers/common';
import LabelledFretboard from '../fretboard/LabelledFretboard';
import { getScaleFingers } from '../../helpers/fingers/fingers';


function ChordDiagram(props: {
  tab: ITab;
  hide?: boolean;
  root?: string,
  quality?: string,
}) {
  const scale = getScaleFromChord(props.tab);
  const { min, max } = getChordDiagramFretRange(props.tab);
  const fingers = getScaleFingers(scale);

  return (
    <div className={`chord-diagram ${props.hide ? 'hide' : ''}`}>
      <LabelledFretboard
        frets={scale}
        fingers={fingers}
        root={props.root}
        quality={props.quality}
        startFret={min}
        endFret={max}
      />
    </div>
  )
}

export default ChordDiagram;